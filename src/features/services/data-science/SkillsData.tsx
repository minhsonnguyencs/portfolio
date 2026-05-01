"use client";

import React, {useState} from "react";
import {FaPython} from "react-icons/fa";
import {
    SiAmazon,
    SiDocker,
    SiGraphql,
    SiKubernetes,
    SiMongodb,
    SiMysql,
    SiNumpy,
    SiPandas,
    SiR,
    SiScikitlearn,
    SiTensorflow,
} from "react-icons/si";
import {BiLogoPostgresql} from "react-icons/bi";
import {RiSupabaseFill} from "react-icons/ri";
import {AiOutlineGithub} from "react-icons/ai";

type CategoryColors = {
    headerColor: string;
    bg: string;
    border: string;
    textColor: string;
    glow: string;
};

function SkillBadge({icon, name, colors}: {
    icon: React.ReactNode;
    name: string;
    colors: CategoryColors;
}) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: colors.bg,
                border: `1px solid ${colors.border}`,
                color: colors.textColor,
                boxShadow: hovered ? `0 0 14px 3px ${colors.glow}` : "none",
                transform: hovered ? "translateY(-3px) scale(1.08)" : "none",
                filter: hovered ? "brightness(1.25)" : "none",
                transition: "transform 0.2s cubic-bezier(.34,1.56,.64,1), box-shadow 0.2s ease, filter 0.2s ease",
            }}
            className="rounded-lg px-3 py-1.5 flex items-center gap-2 cursor-default select-none"
        >
            <span className="text-base flex items-center">{icon}</span>
            <span className="text-xs font-semibold">{name}</span>
        </div>
    );
}

const categories = [
    {
        label: "Languages",
        headerIcon: <FaPython/>,
        colors: {
            headerColor: "#a78bfa",
            bg: "#2e1065",
            border: "#7c3aed",
            textColor: "#a78bfa",
            glow: "rgba(167,139,250,0.45)",
        },
        skills: [
            {name: "Python", icon: <FaPython color="#4B8BBE"/>},
            {name: "R", icon: <SiR color="#276DC3"/>},
        ],
    },
    {
        label: "Data Analysis & ML",
        headerIcon: <SiScikitlearn/>,
        colors: {
            headerColor: "#f472b6",
            bg: "#4c1d4b",
            border: "#9d174d",
            textColor: "#f472b6",
            glow: "rgba(244,114,182,0.45)",
        },
        skills: [
            {name: "Pandas", icon: <SiPandas color="#2C8DF0"/>},
            {name: "NumPy", icon: <SiNumpy color="#4DABCF"/>},
            {name: "Scikit-learn", icon: <SiScikitlearn color="#F7931E"/>},
            {name: "TensorFlow", icon: <SiTensorflow color="#FF6F00"/>},
        ],
    },
    {
        label: "Databases",
        headerIcon: <BiLogoPostgresql/>,
        colors: {
            headerColor: "#34d399",
            bg: "#064e3b",
            border: "#059669",
            textColor: "#34d399",
            glow: "rgba(52,211,153,0.45)",
        },
        skills: [
            {name: "SQL", icon: <SiMysql color="#4479A1"/>},
            {name: "PostgreSQL", icon: <BiLogoPostgresql color="#336791"/>},
            {name: "MongoDB", icon: <SiMongodb color="#47A248"/>},
            {name: "GraphQL", icon: <SiGraphql color="#E535AB"/>},
            {name: "Supabase", icon: <RiSupabaseFill color="#34B27B"/>},
        ],
    },
    {
        label: "Cloud & MLOps",
        headerIcon: <SiDocker/>,
        colors: {
            headerColor: "#fb923c",
            bg: "#431407",
            border: "#c2410c",
            textColor: "#fb923c",
            glow: "rgba(251,146,60,0.45)",
        },
        skills: [
            {name: "AWS", icon: <SiAmazon color="#FF9900"/>},
            {name: "Docker", icon: <SiDocker color="#2496ED"/>},
            {name: "Kubernetes", icon: <SiKubernetes color="#326CE5"/>},
            {name: "Git", icon: <AiOutlineGithub/>},
        ],
    },
];

export default function SkillsData() {
    return (
        <div
            id="skills"
            className="mt-16 py-8 px-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl w-fit max-w-full mx-auto"
        >
            <h2 className="text-center mb-[50px] text-[clamp(1.75rem,3vw,2.5rem)] font-bold relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                Technologies
            </h2>

            <div className="flex flex-col gap-5">
                {categories.map((cat, i) => (
                    <div key={cat.label}>
                        <div
                            className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest mb-3"
                            style={{color: cat.colors.headerColor}}
                        >
                            <span className="text-sm flex items-center">{cat.headerIcon}</span>
                            {cat.label}
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((skill) => (
                                <SkillBadge
                                    key={skill.name}
                                    icon={skill.icon}
                                    name={skill.name}
                                    colors={cat.colors}
                                />
                            ))}
                        </div>

                        {i < categories.length - 1 && (
                            <div className="mt-5 h-px bg-slate-800"/>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
