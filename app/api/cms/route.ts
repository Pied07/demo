import { getCmsStore, saveCmsStore, type DemoCmsOverride } from "@/lib/cms-store";
import { demos } from "@/lib/demos";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const demoId = searchParams.get("demo");
  const store = await getCmsStore();
  if (demoId) {
    return Response.json({ demo: demoId, data: store[demoId] ?? null });
  }
  return Response.json(store);
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    demo?: string;
    data?: DemoCmsOverride;
  };
  if (!body.demo || !demos[body.demo] || !body.data) {
    return Response.json({ error: "Invalid demo ID or payload." }, { status: 400 });
  }
  const store = await getCmsStore();
  store[body.demo] = {
    ...store[body.demo],
    ...body.data,
    updatedAt: new Date().toISOString(),
  };
  await saveCmsStore(store);
  return Response.json({ ok: true, demo: body.demo, data: store[body.demo] });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const demoId = searchParams.get("demo");
  if (!demoId || !demos[demoId]) {
    return Response.json({ error: "Invalid demo ID." }, { status: 400 });
  }
  const store = await getCmsStore();
  delete store[demoId];
  await saveCmsStore(store);
  return Response.json({ ok: true, demo: demoId });
}
