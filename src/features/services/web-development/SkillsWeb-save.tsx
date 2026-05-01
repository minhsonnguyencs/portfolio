"use client";
import React from "react";
import {RiJavascriptFill, RiNextjsFill, RiReactjsFill, RiSupabaseFill} from "react-icons/ri";
import {BiLogoPostgresql, BiLogoTypescript} from "react-icons/bi";
import {FaCss3Alt, FaHtml5, FaPython} from "react-icons/fa";
import {DiNodejs} from "react-icons/di";
import {SiAmazon, SiDocker, SiGraphql, SiKubernetes, SiMongodb, SiMysql} from "react-icons/si";
import {AiOutlineGithub} from "react-icons/ai";

interface Skill {
    name: string;
    icon: React.ReactNode;
}

interface SkillGroup {
    category: string;
    skills: Skill[];
}

const skillGroups: SkillGroup[] = [
    {
        category: "Frontend",
        skills: [
            { name: "JavaScript", icon: <RiJavascriptFill color="#F0DB4F" /> },
            { name: "TypeScript", icon: <BiLogoTypescript color="#3178C6" /> },
            { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
            { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
            { name: "React", icon: <RiReactjsFill color="#61DBFB" /> },
            { name: "Next.js", icon: <RiNextjsFill /> },
        ],
    },
    {
        category: "Backend",
        skills: [
            { name: "Node.js", icon: <DiNodejs color="#68A063" /> },
            { name: "Python", icon: <FaPython color="#3776AB" /> },
            { name: "GraphQL", icon: <SiGraphql color="#E535AB" /> },
        ],
    },
    {
        category: "Database",
        skills: [
            { name: "MySQL", icon: <SiMysql color="#4479A1" /> },
            { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
            { name: "PostgreSQL", icon: <BiLogoPostgresql color="#336791" /> },
            { name: "Supabase", icon: <RiSupabaseFill color="#3ECF8E" /> },
        ],
    },
    {
        category: "DevOps & Cloud",
        skills: [
            { name: "AWS", icon: <SiAmazon color="#FF9900" /> },
            { name: "Docker", icon: <SiDocker color="#2496ED" /> },
            { name: "Kubernetes", icon: <SiKubernetes color="#326CE5" /> },
            { name: "GitHub", icon: <AiOutlineGithub /> },
        ],
    },
];

const SkillsWeb = () => {
    return (
        <div
            id="skills"
            className="mt-16 py-8 px-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl w-fit max-w-full mx-auto"
        >
            <h2 className="text-center mb-12 text-[clamp(1.75rem,3vw,2.5rem)] font-bold relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                Technologies
            </h2>

            <div className="justify-center">
                {skillGroups.map(({ category, skills }) => (
                    <div key={category}>
                        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-3 ml-1">
                            {category}
                        </p>
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                            {skills.map(({ name, icon }) => (
                                <div
                                    key={name}
                                    className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-transparent hover:border-blue-200 dark:hover:border-blue-900 hover:-translate-y-1 transition-all duration-200 cursor-default group"
                                >
                                    <span className="text-[2rem] group-hover:scale-110 transition-transform duration-200">
                                        {icon}
                                    </span>
                                    <span className="text-[0.68rem] font-medium text-neutral-600 dark:text-neutral-400 group-hover:text-[var(--brand-blue)] transition-colors duration-200 text-center leading-tight">
                                        {name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SkillsWeb;
