"use client";
import { useMemo, useState } from "react";
import type { RecordItem, Store } from "@/lib/store";

type Props = {
  customers: RecordItem[];
  inventory: RecordItem[];
  submit: (event: React.FormEvent<HTMLFormElement>, section: keyof Store) => void;
};

export function SaleRecordForm({ customers, inventory, submit }: Props) {
  const [selectedId, setSelectedId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const selectedItem = inventory.find((item) => String(item.id) === selectedId);
  const maxQuantity = Math.max(0, Number(selectedItem?.stock ?? 0));
  const safeQuantity = Math.min(Math.max(1, quantity), Math.max(1, maxQuantity));
  const amount = useMemo(() => Number(selectedItem?.price ?? 0) * safeQuantity, [selectedItem, safeQuantity]);

  return <form className="panel add-form" onSubmit={(event) => submit(event, "sales")}>
    <div className="panel-head"><div><h2>Add Sale</h2><p>Select a customer, item, and quantity. The total is calculated from the item price.</p></div></div>
    <div className="settings-form">
      <label>Customer<select className="record-select" name="customer" required defaultValue=""><option value="" disabled>Select a customer</option>{customers.map((customer) => <option key={String(customer.id)} value={String(customer.name ?? customer.id)}>{String(customer.name ?? customer.id)}</option>)}</select></label>
      <label>Date<input name="date" required type="date"/></label>
      <label>Items<select className="record-select" value={selectedId} onChange={(event) => {setSelectedId(event.target.value);setQuantity(1);}} required><option value="" disabled>Select an inventory item</option>{inventory.map((item) => <option key={String(item.id)} value={String(item.id)} disabled={Number(item.stock) < 1}>{String(item.name ?? item.id)} - {item.stock} in stock</option>)}</select><input type="hidden" name="items" value={selectedItem ? `${String(selectedItem.name ?? selectedItem.id)} x ${safeQuantity}` : ""}/></label>
      <label>Quantity<input name="quantity" type="number" min="1" max={maxQuantity || 1} value={quantity} onChange={(event) => setQuantity(Math.min(Math.max(1, Number(event.target.value) || 1), Math.max(1, maxQuantity)))} required disabled={!selectedItem || maxQuantity < 1}/>{selectedItem&&<small className="field-help">Unit price: ${Number(selectedItem.price ?? 0).toFixed(2)}</small>}</label>
      <label>Amount<input name="amount" type="number" value={selectedItem ? amount.toFixed(2) : ""} readOnly aria-readonly="true" placeholder="Select an item and quantity"/></label>
      <label>Status<select className="record-select" name="status" defaultValue="Paid"><option>Paid</option><option>Pending</option></select></label>
      <div className="wide save-row"><button className="button dark" disabled={!selectedItem || maxQuantity < 1}>Add Sale +</button></div>
    </div>
  </form>;
}
