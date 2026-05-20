"use server";

import { put } from "@vercel/blob";
import { writeFile } from "fs/promises";
import { join } from "path";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { AllSkillsData } from "@/types/skills";
import { getSkillsData } from "@/lib/skillsData";

const BLOB_PATH = "skills/skills.json";
const LOCAL_JSON = join(process.cwd(), "src", "data", "skills.json");

function isDev() {
  return process.env.NODE_ENV === "development" || !process.env.BLOB_READ_WRITE_TOKEN;
}

export async function getSkillsForEditor(): Promise<AllSkillsData> {
  return getSkillsData();
}

export async function saveSkillsData(
  data: AllSkillsData
): Promise<{ success: true } | { error: string }> {
  const cookieStore = await cookies();
  const session = cookieStore.get("dashboard_session")?.value;
  const expected = process.env.DASHBOARD_SESSION_TOKEN;

  if (!session || !expected || session !== expected) {
    return { error: "Unauthorized" };
  }

  const json = JSON.stringify(data, null, 2);

  try {
    if (isDev()) {
      await writeFile(LOCAL_JSON, json, "utf-8");
    } else {
      await put(BLOB_PATH, json, {
        access: "private",
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: "application/json",
      });
    }

    revalidatePath("/");
    revalidatePath("/services/web-development");
    revalidatePath("/services/data-science");

    return { success: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[saveSkillsData]", msg);
    return { error: `Failed to save skills data: ${msg}` };
  }
}
