import { getStore, saveStore, type RecordItem, type Store } from "@/lib/store";

function syncCustomerSales(store: Store) {
  const processed = new Set(store.processedSales ?? ["NS-1048", "NS-1047", "NS-1046", "NS-1045", "NS-1044"]);
  let updated = false;
  for (const sale of store.sales) {
    const id = String(sale.id ?? "");
    if (!id || processed.has(id)) continue;
    const customer = store.customers.find((item) => item.name === sale.customer);
    if (customer) {
      customer.orders = Number(customer.orders) + 1;
      customer.spent = Number(customer.spent) + (Number(sale.amount) || 0);
    }
    processed.add(id);
    updated = true;
  }
  store.processedSales = [...processed];
  return updated;
}

export async function GET() {
  const store = await getStore();
  if (syncCustomerSales(store)) await saveStore(store);
  return Response.json(store);
}
export async function POST(request: Request) {
  const body = await request.json() as { action?: string; section?: keyof Store; record?: RecordItem; settings?: Partial<Store["settings"]> };
  const store = await getStore();
  syncCustomerSales(store);
  if (body.action === "settings" && body.settings) store.settings = { ...store.settings, ...body.settings };
  else if (body.section && body.record && Array.isArray(store[body.section])) {
    let record: RecordItem = body.record;
    if (body.section === "sales") {
      const quantity = Math.max(1, Number(body.record.quantity) || 1);
      const saleAmount = Number(body.record.amount) || 0;
      const customerName = String(body.record.customer ?? "");
      const customer = store.customers.find((item) => item.name === customerName);
      if (customer) {
        customer.orders = Number(customer.orders) + 1;
        customer.spent = Number(customer.spent) + saleAmount;
      }
      const soldItem = String(body.record.items ?? "").replace(/\s+x\s+\d+$/, "");
      const inventoryItem = store.inventory.find((item) => item.name === soldItem);
      if (inventoryItem) inventoryItem.stock = Math.max(0, Number(inventoryItem.stock) - quantity);
      const id = body.record.id || `${body.section.slice(0, 2).toUpperCase()}-${Date.now().toString().slice(-6)}`;
      store.processedSales = [...new Set([...(store.processedSales ?? []), id])];
      record = { ...body.record, id };
    }
    if (body.section === "customers") record = { ...body.record, orders: 0, spent: 0 };
    (store[body.section] as RecordItem[]).unshift({ ...record, id: record.id || `${body.section.slice(0, 2).toUpperCase()}-${Date.now().toString().slice(-6)}` });
  }
  await saveStore(store);
  return Response.json(store);
}
