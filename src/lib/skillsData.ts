import { list } from "@vercel/blob";
import type { AllSkillsData } from "@/types/skills";
import defaultData from "../data/skills.json";

const BLOB_PATH = "skills/skills.json";

export async function getSkillsData(): Promise<AllSkillsData> {
  if (process.env.NODE_ENV === "development" || !process.env.BLOB_READ_WRITE_TOKEN) {
    return defaultData as AllSkillsData;
  }

  try {
    const { blobs } = await list({ prefix: "skills/" });
    const blob = blobs.find((b) => b.pathname === BLOB_PATH);
    if (blob) {
      const headers: Record<string, string> = {};
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        headers["Authorization"] = `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`;
      }
      const res = await fetch(blob.url, { headers, next: { revalidate: 3600 } });
      if (res.ok) return res.json() as Promise<AllSkillsData>;
    }
  } catch {
    // fall through to default
  }

  return defaultData as AllSkillsData;
}
