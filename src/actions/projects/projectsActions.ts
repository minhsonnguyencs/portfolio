"use server";

import { put } from "@vercel/blob";
import { writeFile } from "fs/promises";
import { join } from "path";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { Project } from "@/types/projects";
import { getProjectsData, getDataScienceProjectsData } from "@/lib/projectsData";

const WEB_BLOB_PATH = "projects/projects.json";
const DS_BLOB_PATH = "projects/data-science-projects.json";
const WEB_LOCAL_JSON = join(process.cwd(), "src", "data", "projects.json");
const DS_LOCAL_JSON = join(process.cwd(), "src", "data", "data-science-projects.json");

function isDev() {
  return process.env.NODE_ENV === "development" || !process.env.BLOB_READ_WRITE_TOKEN;
}

async function requireAuth(): Promise<true | { error: string }> {
  const cookieStore = await cookies();
  const session = cookieStore.get("dashboard_session")?.value;
  const expected = process.env.DASHBOARD_SESSION_TOKEN;
  if (!session || !expected || session !== expected) return { error: "Unauthorized" };
  return true;
}

async function persist(
  data: Project[],
  localPath: string,
  blobPath: string,
  revalidatePaths: string[]
): Promise<{ success: true } | { error: string }> {
  const json = JSON.stringify(data, null, 2);
  try {
    if (isDev()) {
      await writeFile(localPath, json, "utf-8");
    } else {
      await put(blobPath, json, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      });
    }
    revalidatePaths.forEach((p) => revalidatePath(p));
    return { success: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[saveProjectsData]", msg);
    return { error: `Failed to save projects data: ${msg}` };
  }
}

export async function getProjectsForEditor(): Promise<Project[]> {
  return getProjectsData();
}

export async function getDataScienceProjectsForEditor(): Promise<Project[]> {
  return getDataScienceProjectsData();
}

export async function saveProjectsData(
  data: Project[]
): Promise<{ success: true } | { error: string }> {
  const auth = await requireAuth();
  if (auth !== true) return auth;
  return persist(data, WEB_LOCAL_JSON, WEB_BLOB_PATH, ["/services/web-development"]);
}

export async function saveDataScienceProjectsData(
  data: Project[]
): Promise<{ success: true } | { error: string }> {
  const auth = await requireAuth();
  if (auth !== true) return auth;
  return persist(data, DS_LOCAL_JSON, DS_BLOB_PATH, ["/services/data-science"]);
}
