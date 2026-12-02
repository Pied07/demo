import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type RecordItem = { id: string; [key: string]: string | number | boolean | undefined };
export type Store = { settings: { businessName: string; tagline: string; about: string; email: string; phone: string; address: string; currency: string; username: string; password: string }; sales: RecordItem[]; customers: RecordItem[]; suppliers: RecordItem[]; inventory: RecordItem[]; users: RecordItem[]; enquiries: RecordItem[]; processedSales?: string[] };
const file = path.join(process.cwd(), "data", "store.json");
export async function getStore(): Promise<Store> { return JSON.parse(await readFile(file, "utf8")) as Store; }
export async function saveStore(data: Store) { await writeFile(file, JSON.stringify(data, null, 2)); }
