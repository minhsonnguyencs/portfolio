"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, CheckCircle, Loader2, Save } from "lucide-react";
import { saveSkillsData } from "@/actions/skills/skillsActions";
import type { AllSkillsData } from "@/types/skills";

type Section = keyof AllSkillsData;

const TABS: { key: Section; label: string }[] = [
  { key: "generalSkills", label: "General Skills" },
  { key: "skillsWeb",     label: "Web Development" },
  { key: "skillsData",    label: "Data Science" },
];

export default function SkillsEditor({ initialData }: { initialData: AllSkillsData }) {
  const [activeTab, setActiveTab] = useState<Section>("generalSkills");
  const [jsonMap, setJsonMap] = useState<Record<Section, string>>({
    generalSkills: JSON.stringify(initialData.generalSkills, null, 2),
    skillsWeb:     JSON.stringify(initialData.skillsWeb,     null, 2),
    skillsData:    JSON.stringify(initialData.skillsData,    null, 2),
  });
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [saving, startSave] = useTransition();

  const jsonError = (() => {
    try {
      JSON.parse(jsonMap[activeTab]);
      return null;
    } catch (e) {
      return (e as Error).message;
    }
  })();

  const skillCount = (() => {
    try {
      const parsed = JSON.parse(jsonMap[activeTab]) as Array<{ skills: unknown[] }>;
      return parsed.reduce((sum, cat) => sum + (cat.skills?.length ?? 0), 0);
    } catch {
      return null;
    }
  })();

  const handleSave = () => {
    let allData: AllSkillsData;
    try {
      allData = {
        generalSkills: JSON.parse(jsonMap.generalSkills),
        skillsWeb:     JSON.parse(jsonMap.skillsWeb),
        skillsData:    JSON.parse(jsonMap.skillsData),
      };
    } catch (e) {
      setStatus({ type: "error", message: `Invalid JSON: ${(e as Error).message}` });
      return;
    }

    setStatus(null);
    startSave(async () => {
      const result = await saveSkillsData(allData);
      if ("error" in result) {
        setStatus({ type: "error", message: result.error });
      } else {
        setStatus({ type: "success", message: "Skills saved! Pages will reflect changes shortly." });
      }
    });
  };

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white border border-neutral-200 dark:border-neutral-700 hover:border-neutral-400 dark:hover:border-neutral-500 px-3 py-1.5 rounded-lg transition-all duration-150"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Dashboard
            </Link>
            <div>
              <h1 className="text-lg font-bold text-black dark:text-white">Skills Editor</h1>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Edit technology badges shown on the portfolio</p>
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving || !!jsonError}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[var(--brand-blue)] hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            {saving ? "Saving…" : "Save All"}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-neutral-200 dark:bg-neutral-800 rounded-xl w-fit">
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                activeTab === key
                  ? "bg-white dark:bg-neutral-900 text-black dark:text-white shadow-sm"
                  : "text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Editor card */}
        <div className="bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                {TABS.find(t => t.key === activeTab)?.label}
              </span>
              {skillCount !== null && (
                <span className="text-xs bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 px-2 py-0.5 rounded-full">
                  {skillCount} skills
                </span>
              )}
            </div>
            {jsonError ? (
              <span className="text-xs text-red-500 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Invalid JSON
              </span>
            ) : (
              <span className="text-xs text-emerald-500 flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" /> Valid JSON
              </span>
            )}
          </div>

          <textarea
            value={jsonMap[activeTab]}
            onChange={(e) => setJsonMap((prev) => ({ ...prev, [activeTab]: e.target.value }))}
            spellCheck={false}
            className={`w-full h-[540px] bg-neutral-950 text-neutral-100 font-mono text-xs leading-relaxed resize-none focus:outline-none p-6 transition-all duration-150 ${
              jsonError ? "border-l-2 border-red-500" : "border-l-2 border-transparent"
            }`}
          />

          {jsonError && (
            <div className="px-6 py-3 border-t border-neutral-800 bg-red-950/30 text-xs text-red-400 font-mono">
              {jsonError}
            </div>
          )}
        </div>

        {/* Status */}
        {status && (
          <div className={`flex items-center gap-2 p-4 rounded-2xl text-sm ${
            status.type === "success"
              ? "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400"
              : "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
          }`}>
            {status.type === "success"
              ? <CheckCircle className="w-4 h-4 flex-shrink-0" />
              : <AlertCircle className="w-4 h-4 flex-shrink-0" />
            }
            {status.message}
          </div>
        )}

        {/* Schema hint */}
        <div className="p-5 bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800">
          <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
            JSON Schema
          </p>
          <pre className="text-xs text-neutral-400 dark:text-neutral-500 font-mono leading-relaxed overflow-x-auto">{`[
  {
    "label": "Category Name",
    "headerIcon": "RiReactjsFill",     // icon component name
    "colors": {
      "headerColor": "#38bdf8",         // hex or rgba
      "bg": "#1e3a5f",
      "border": "#1d4ed8",
      "textColor": "#38bdf8",
      "glow": "rgba(56,189,248,0.45)"
    },
    "skills": [
      { "name": "ReactJS", "icon": "RiReactjsFill", "iconColor": "#61DBFB" }
    ]
  }
]`}</pre>
          <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-3">
            Available icons:{" "}
            <span className="font-mono text-neutral-500 dark:text-neutral-400">
              RiReactjsFill, RiNextjsFill, RiJavascriptFill, RiSupabaseFill, BiLogoPostgresql,
              BiLogoTypescript, FaCss3Alt, FaHtml5, FaPython, SiAmazon, SiDocker, SiGraphql,
              SiKubernetes, SiMongodb, SiMysql, SiNestjs, SiNumpy, SiPandas, SiR, SiScikitlearn,
              SiTailwindcss, SiTensorflow, VscAzureDevops, DiNodejs, AiOutlineGithub
            </span>
          </p>
        </div>

      </div>
    </div>
  );
}
