"use client";

import React, { useState, useTransition } from "react";
import {
    AlertCircle,
    CheckCircle,
    Loader2,
    Plus,
    Trash2,
    ChevronDown,
    ChevronUp,
    GripVertical,
    X,
} from "lucide-react";
import type { Project } from "@/types/projects";

interface Props {
    initialProjects: Project[];
    onSave: (projects: Project[]) => Promise<{ success: true } | { error: string }>;
}

function generateId(projects: Project[]): number {
    return projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1;
}

function emptyProject(projects: Project[]): Project {
    return { id: generateId(projects), title: "", description: "", tech: [], github: "", live: "" };
}

interface ProjectFormProps {
    project: Project;
    index: number;
    total: number;
    onChange: (updated: Project) => void;
    onDelete: () => void;
    onMoveUp: () => void;
    onMoveDown: () => void;
}

function ProjectForm({ project, index, total, onChange, onDelete, onMoveUp, onMoveDown }: ProjectFormProps) {
    const [techInput, setTechInput] = useState("");

    const field = (key: keyof Omit<Project, "id" | "tech">) => (
        <input
            type="text"
            value={project[key] as string}
            onChange={(e) => onChange({ ...project, [key]: e.target.value })}
            className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
        />
    );

    const addTech = () => {
        const t = techInput.trim();
        if (t && !project.tech.includes(t)) {
            onChange({ ...project, tech: [...project.tech, t] });
        }
        setTechInput("");
    };

    const removeTech = (tag: string) =>
        onChange({ ...project, tech: project.tech.filter((t) => t !== tag) });

    return (
        <div className="bg-neutral-800/50 border border-neutral-700 rounded-2xl overflow-hidden">
            {/* Card header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-neutral-800 border-b border-neutral-700">
                <GripVertical className="w-4 h-4 text-neutral-500 flex-shrink-0" />
                <span className="text-xs font-mono text-neutral-400 flex-shrink-0">#{index + 1}</span>
                <span className="text-sm font-semibold text-white truncate flex-1 min-w-0">
                    {project.title || <span className="text-neutral-500 italic">Untitled project</span>}
                </span>
                <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                        onClick={onMoveUp}
                        disabled={index === 0}
                        className="p-1 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        title="Move up"
                    >
                        <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onMoveDown}
                        disabled={index === total - 1}
                        className="p-1 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        title="Move down"
                    >
                        <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-1 rounded text-neutral-400 hover:text-red-400 transition-colors"
                        title="Delete project"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Fields */}
            <div className="p-4 space-y-3">
                <div>
                    <label className="block text-xs text-neutral-400 mb-1">Title</label>
                    {field("title")}
                </div>

                <div>
                    <label className="block text-xs text-neutral-400 mb-1">Description</label>
                    <textarea
                        value={project.description}
                        onChange={(e) => onChange({ ...project, description: e.target.value })}
                        rows={3}
                        className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--brand-blue)] transition-colors resize-none"
                    />
                </div>

                <div>
                    <label className="block text-xs text-neutral-400 mb-1">GitHub URL</label>
                    {field("github")}
                </div>

                <div>
                    <label className="block text-xs text-neutral-400 mb-1">
                        Live URL <span className="text-neutral-500">(use # if not available)</span>
                    </label>
                    {field("live")}
                </div>

                <div>
                    <label className="block text-xs text-neutral-400 mb-1">Tech stack</label>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                        {project.tech.map((t) => (
                            <span
                                key={t}
                                className="inline-flex items-center gap-1 bg-sky-950/60 text-sky-400 border border-sky-900/60 px-2 py-0.5 rounded-full text-xs font-medium"
                            >
                                {t}
                                <button onClick={() => removeTech(t)} className="hover:text-red-400 transition-colors">
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={techInput}
                            onChange={(e) => setTechInput(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === ",") {
                                    e.preventDefault();
                                    addTech();
                                }
                            }}
                            placeholder="Add tech (Enter or comma)"
                            className="flex-1 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[var(--brand-blue)] transition-colors"
                        />
                        <button
                            onClick={addTech}
                            className="px-3 py-2 rounded-lg bg-neutral-700 hover:bg-neutral-600 text-white text-xs font-medium transition-colors"
                        >
                            Add
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProjectsEditor({ initialProjects, onSave }: Props) {
    const [projects, setProjects] = useState<Project[]>(initialProjects);
    const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
    const [saving, startSave] = useTransition();

    const updateProject = (index: number, updated: Project) =>
        setProjects((prev) => prev.map((p, i) => (i === index ? updated : p)));

    const deleteProject = (index: number) =>
        setProjects((prev) => prev.filter((_, i) => i !== index));

    const addProject = () =>
        setProjects((prev) => [...prev, emptyProject(prev)]);

    const moveUp = (index: number) => {
        if (index === 0) return;
        setProjects((prev) => {
            const next = [...prev];
            [next[index - 1], next[index]] = [next[index], next[index - 1]];
            return next;
        });
    };

    const moveDown = (index: number) => {
        setProjects((prev) => {
            if (index === prev.length - 1) return prev;
            const next = [...prev];
            [next[index], next[index + 1]] = [next[index + 1], next[index]];
            return next;
        });
    };

    const handleSave = () => {
        setStatus(null);
        startSave(async () => {
            const result = await onSave(projects);
            if ("error" in result) {
                setStatus({ type: "error", message: result.error });
            } else {
                setStatus({ type: "success", message: "Projects saved successfully!" });
            }
        });
    };

    return (
        <div className="space-y-4">
            {projects.map((project, i) => (
                <ProjectForm
                    key={project.id}
                    project={project}
                    index={i}
                    total={projects.length}
                    onChange={(updated) => updateProject(i, updated)}
                    onDelete={() => deleteProject(i)}
                    onMoveUp={() => moveUp(i)}
                    onMoveDown={() => moveDown(i)}
                />
            ))}

            <button
                onClick={addProject}
                className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-neutral-700 hover:border-[var(--brand-blue)] text-neutral-400 hover:text-[var(--brand-blue)] py-3 rounded-2xl text-sm font-medium transition-all duration-200"
            >
                <Plus className="w-4 h-4" /> Add Project
            </button>

            {status && (
                <div
                    className={`flex items-center gap-2 p-3 rounded-xl text-sm ${
                        status.type === "success"
                            ? "bg-green-950/30 text-green-400 border border-green-900/40"
                            : "bg-red-950/30 text-red-400 border border-red-900/40"
                    }`}
                >
                    {status.type === "success" ? (
                        <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    ) : (
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    )}
                    {status.message}
                </div>
            )}

            <button
                onClick={handleSave}
                disabled={saving}
                className="w-full py-2.5 rounded-xl bg-[var(--brand-blue)] hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
                {saving ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</>
                ) : (
                    "Save All Projects"
                )}
            </button>
        </div>
    );
}
