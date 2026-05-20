import { list } from "@vercel/blob";
import type { Project } from "@/types/projects";
import defaultWebData from "../data/projects.json";
import defaultDsData from "../data/data-science-projects.json";

const WEB_BLOB_PATH = "projects/projects.json";
const DS_BLOB_PATH = "projects/data-science-projects.json";

function isDev() {
  return process.env.NODE_ENV === "development" || !process.env.BLOB_READ_WRITE_TOKEN;
}

async function fetchFromBlob(blobPath: string, prefix: string): Promise<Project[] | null> {
  try {
    const { blobs } = await list({ prefix });
    const blob = blobs.find((b) => b.pathname === blobPath);
    if (blob) {
      const headers: Record<string, string> = {};
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        headers["Authorization"] = `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`;
      }
      const res = await fetch(blob.url, { headers, next: { revalidate: 3600 } });
      if (res.ok) return res.json() as Promise<Project[]>;
    }
  } catch {
    // fall through
  }
  return null;
}

export async function getProjectsData(): Promise<Project[]> {
  if (isDev()) return defaultWebData as Project[];
  return (await fetchFromBlob(WEB_BLOB_PATH, "projects/")) ?? (defaultWebData as Project[]);
}

export async function getDataScienceProjectsData(): Promise<Project[]> {
  if (isDev()) return defaultDsData as Project[];
  return (await fetchFromBlob(DS_BLOB_PATH, "projects/")) ?? (defaultDsData as Project[]);
}
