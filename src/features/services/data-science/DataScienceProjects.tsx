import React from "react";
import { FaGithub } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";
import { getDataScienceProjectsData } from "@/lib/projectsData";
import type { Project } from "@/types/projects";

function ProjectCard({ title, description, tech, github, live }: Project) {
    const isLiveAvailable = live !== "#";

    return (
        <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-700/60 flex flex-col hover:-translate-y-1.5 hover:shadow-2xl hover:border-slate-600 transition-all duration-200">
            {/* Terminal header */}
            <div className="bg-slate-800 px-4 py-3 flex gap-2 items-center">
                <span className="w-3 h-3 rounded-full bg-red-500" />
                <span className="w-3 h-3 rounded-full bg-yellow-500" />
                <span className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs text-slate-500 font-mono">{title.toLowerCase().replace(/\s+/g, "-")}.py</span>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1">
                <h3 className="text-pink-400 font-bold text-base mb-3">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{description}</p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {tech.map((t) => (
                        <span
                            key={t}
                            className="bg-pink-950/60 text-pink-400 border border-pink-900/60 px-3 py-1 rounded-full text-xs font-medium"
                        >
                            {t}
                        </span>
                    ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-3">
                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 border border-slate-600 text-slate-400 hover:text-slate-200 hover:border-slate-400 px-4 py-2 rounded-lg text-xs font-medium transition-colors duration-150"
                    >
                        <FaGithub className="w-3.5 h-3.5" /> GitHub
                    </a>

                    {isLiveAvailable ? (
                        <a
                            href={live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-pink-500 hover:bg-pink-400 text-slate-900 px-4 py-2 rounded-lg text-xs font-bold transition-colors duration-150"
                        >
                            <BiLinkExternal className="w-3.5 h-3.5" /> Live Demo
                        </a>
                    ) : (
                        <span className="flex items-center gap-2 bg-slate-700 text-slate-500 px-4 py-2 rounded-lg text-xs font-bold cursor-not-allowed select-none">
                            <BiLinkExternal className="w-3.5 h-3.5" /> Live Demo
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}

export default async function DataScienceProjects() {
    const projects = await getDataScienceProjectsData();

    return (
        <div
            id="projects"
            className="mt-8 py-10 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl"
        >
            <h2 className="text-center mb-12 text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-black dark:text-white relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 px-4 sm:px-8 md:px-10 pb-4">
                {projects.map((project) => (
                    <ProjectCard key={project.id} {...project} />
                ))}
            </div>
        </div>
    );
}
