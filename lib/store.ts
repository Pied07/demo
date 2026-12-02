import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";
import seedData from "@/data/store.json";

export type RecordItem = { id: string; [key: string]: string | number | boolean | undefined };
export type Store = { settings: { businessName: string; tagline: string; about: string; email: string; phone: string; address: string; currency: string; username: string; password: string }; sales: RecordItem[]; customers: RecordItem[]; suppliers: RecordItem[]; inventory: RecordItem[]; users: RecordItem[]; enquiries: RecordItem[]; processedSales?: string[] };
const file = path.join(process.cwd(), "data", "store.json");
const blobPath = "northstar/store.json";

function blobOptions() {
  const storeId = process.env.BLOB_READ_WRITE_TOKEN_STORE_ID ?? process.env.BLOB_STORE_ID;
  if (!storeId) {
    throw new Error("Vercel Blob store ID is missing. Connect the Blob store to this project and redeploy.");
  }
  return { access: "private" as const, storeId };
}

async function getBlobStore(): Promise<Store> {
  const existing = await get(blobPath, { ...blobOptions(), useCache: false });
  if (existing?.statusCode === 200) return JSON.parse(await new Response(existing.stream).text()) as Store;

  const initial = structuredClone(seedData) as Store;
  try {
    await put(blobPath, JSON.stringify(initial, null, 2), { ...blobOptions(), contentType: "application/json" });
    return initial;
  } catch {
    const created = await get(blobPath, { ...blobOptions(), useCache: false });
    if (created?.statusCode === 200) return JSON.parse(await new Response(created.stream).text()) as Store;
    throw new Error("Could not initialize the demo data in Vercel Blob.");
  }
}

export async function getStore(): Promise<Store> {
  if (process.env.VERCEL === "1") return getBlobStore();
  return JSON.parse(await readFile(file, "utf8")) as Store;
}

export async function saveStore(data: Store) {
  if (process.env.VERCEL === "1") {
    await put(blobPath, JSON.stringify(data, null, 2), {
      ...blobOptions(),
      contentType: "application/json",
      allowOverwrite: true,
    });
    return;
  }
  await writeFile(file, JSON.stringify(data, null, 2));
}
