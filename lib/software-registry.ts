import { softwareMetaMap, type SoftwareConfig } from "./softwares";
import { softwareDataA } from "./software-data-a";
import { softwareDataB } from "./software-data-b";

const allData = { ...softwareDataA, ...softwareDataB };

export function getSoftwareConfig(slug: string): SoftwareConfig | undefined {
  const meta = softwareMetaMap[slug];
  const data = allData[slug];
  if (!meta || !data) return undefined;
  return { ...meta, ...data };
}

export { softwareMetaList, softwareMetaMap, SOFTWARE_CATEGORIES } from "./softwares";
export type { SoftwareConfig, SoftwareMeta, SoftwareCategory } from "./softwares";
