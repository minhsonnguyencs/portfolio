import { getDataScienceProjectsForEditor, saveDataScienceProjectsData } from "@/actions/projects/projectsActions";
import ProjectsEditor from "../projects/ProjectsEditor";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function DataScienceProjectsDashboardPage() {
    const projects = await getDataScienceProjectsForEditor();

    return (
        <div className="min-h-screen bg-neutral-950 px-4 py-12">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="flex items-center gap-3">
                    <Link
                        href="/dashboard"
                        className="p-2 rounded-xl border border-neutral-700 hover:border-neutral-500 text-neutral-400 hover:text-white transition-all duration-150"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <div>
                        <h1 className="text-lg font-bold text-white">Data Science Projects</h1>
                        <p className="text-xs text-neutral-400">
                            {projects.length} project{projects.length !== 1 ? "s" : ""} · shown on Data Science page
                        </p>
                    </div>
                </div>

                <div className="p-6 bg-neutral-900 rounded-3xl border border-neutral-800">
                    <ProjectsEditor initialProjects={projects} onSave={saveDataScienceProjectsData} />
                </div>
            </div>
        </div>
    );
}
