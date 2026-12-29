import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { get, put } from "@vercel/blob";

export type DemoCmsOverride = {
  brand?: string;
  short?: string;
  styleLabel?: string;
  eyebrow?: string;
  headline?: string;
  accentWord?: string;
  summary?: string;
  cta?: string;
  secondaryCta?: string;
  location?: string;
  hours?: string;
  phone?: string;
  email?: string;
  established?: string;
  quote?: string;
  quoteBy?: string;
  about?: string[];
  stats?: [string, string, string][];
  palette?: {
    accent?: string;
    accentAlt?: string;
    ink?: string;
    paper?: string;
    hero?: string;
  };
  updatedAt?: string;
};

export type CmsStore = Record<string, DemoCmsOverride>;

const cmsFile = path.join(process.cwd(), "data", "cms.json");
const blobPath = "northstar/cms.json";

function blobOptions() {
  const storeId = process.env.BLOB_READ_WRITE_TOKEN_STORE_ID ?? process.env.BLOB_STORE_ID;
  if (!storeId) {
    throw new Error("Vercel Blob store ID is missing.");
  }
  return { access: "private" as const, storeId };
}

export async function getCmsStore(): Promise<CmsStore> {
  if (process.env.VERCEL === "1") {
    try {
      const existing = await get(blobPath, { ...blobOptions(), useCache: false });
      if (existing?.statusCode === 200) {
        return JSON.parse(await new Response(existing.stream).text()) as CmsStore;
      }
      return {};
    } catch {
      return {};
    }
  }
  try {
    const raw = await readFile(cmsFile, "utf8");
    return JSON.parse(raw) as CmsStore;
  } catch {
    return {};
  }
}

export async function saveCmsStore(data: CmsStore): Promise<void> {
  if (process.env.VERCEL === "1") {
    await put(blobPath, JSON.stringify(data, null, 2), {
      ...blobOptions(),
      contentType: "application/json",
      allowOverwrite: true,
    });
    return;
  }
  await mkdir(path.dirname(cmsFile), { recursive: true });
  await writeFile(cmsFile, JSON.stringify(data, null, 2), "utf8");
}
