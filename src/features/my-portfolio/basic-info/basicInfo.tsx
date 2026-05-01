"use client";
import React, {useState} from "react";
import Image from "next/image";
import {BiDownload} from "react-icons/bi";

import {LampContainer} from "@/components/ui/lamp";
import {BackgroundGradient} from "@/components/ui/background-gradient";

const languages = [
    { code: "EN", level: "C1", color: "#38bdf8", glow: "rgba(56,189,248,0.4)" },
    { code: "RU", level: "B2", color: "#34d399", glow: "rgba(52,211,153,0.4)" },
    { code: "DE", level: "A2", color: "#fb923c", glow: "rgba(251,146,60,0.4)" },
];

function LangBadge({ code, level, color, glow }: { code: string; level: string; color: string; glow: string }) {
    const [hovered, setHovered] = useState(false);
    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                border: "1px solid #334155",
                background: "#1e293b",
                boxShadow: hovered ? `0 0 10px 2px ${glow}` : "none",
                transform: hovered ? "translateY(-2px) scale(1.06)" : "none",
                transition: "transform 0.2s cubic-bezier(.34,1.56,.64,1), box-shadow 0.2s ease",
            }}
            className="px-2 py-1 rounded-lg flex items-center gap-1 cursor-default select-none"
        >
            <span style={{ color }} className="text-[clamp(10px,2cqw,13px)] font-bold">{code}</span>
            <span style={{ color: "#475569" }} className="text-[clamp(10px,2cqw,13px)]">·</span>
            <span style={{ color }} className="text-[clamp(10px,2cqw,13px)] font-bold">{level}</span>
        </div>
    );
}

const BasicInfo = () => {
    return (
        <div className="@container">
            <div id="basic-info" className="h-[9rem]"/>
            <BackgroundGradient className="rounded-[22px] @sm:h-[500px] bg-white dark:bg-zinc-800">
                {/* @sm:h-full fills BackgroundGradient when an explicit height is set */}
                <div className="flex flex-col @sm:flex-row gap-3 p-3 @sm:p-4 @sm:h-full">
                    {/* Image: full width on mobile (4/3 ratio), fills flex row height on @sm+ */}
                    <div className="w-full @sm:w-[45%] @sm:max-w-[45%] aspect-[4/3] @sm:aspect-auto @sm:self-stretch rounded-2xl overflow-hidden flex-shrink-0">
                        <Image
                            src="/images/ITdev.png"
                            alt="Picture of the author"
                            className="w-full h-full object-contain"
                            width={500}
                            height={500}
                            priority
                        />
                    </div>

                    {/* flex flex-col lets LampContainer fill remaining height via flex-1 */}
                    <div className="@container text-left @sm:text-justify w-full @sm:w-1/2 flex-1 min-w-0 flex flex-col">
                        <LampContainer className="flex-1">
                            <p className="text-[clamp(0.75rem,2.5cqw,1.0625rem)] leading-relaxed text-slate-500 dark:text-slate-300 mb-1">
                                I&apos;m Son, a{" "}
                                <span className="text-[#38bdf8] font-semibold">Full-Stack Developer</span> and{" "}
                                <span className="text-[#f472b6] font-semibold">Data Scientist</span> currently
                                pursuing a Master&apos;s in Data Science at{" "}
                                <span className="text-[#38bdf8] font-semibold">Universität Trier</span>.
                                I completed my Bachelor&apos;s in CS at Kazan National Research Technological University, Russia on a government
                                scholarship. I used to work as a Full-Stack Developer at{" "}
                                <span className="text-[#34d399] font-semibold">IMT Solutions</span>.
                                Let&apos;s build something amazing together.
                            </p>
                        </LampContainer>

                        {/* Language badges + CV download — flex-shrink-0 prevents compression */}
                        <div className="px-2 pb-3 mt-2 flex-shrink-0">
                            <div className="h-px bg-slate-700 mb-3"/>
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[clamp(9px,2cqw,11px)] font-bold uppercase tracking-widest text-slate-500">
                                    Languages
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    {languages.map((lang) => (
                                        <LangBadge key={lang.code} {...lang}/>
                                    ))}
                                </div>
                            </div>

                            <div className="h-px bg-slate-700 my-3"/>

                            <a
                                href="/cv/Minh_Son_Nguyen_CV.pdf"
                                download
                                className="inline-flex items-center gap-2 bg-[#38bdf8] text-[#0f172a] px-4 py-2 rounded-lg text-[clamp(10px,2.2cqw,13px)] font-bold hover:bg-sky-300 transition-colors duration-150"
                            >
                                <BiDownload className="w-4 h-4"/>
                                Download CV
                            </a>
                        </div>
                    </div>
                </div>
            </BackgroundGradient>
        </div>
    );
};

export default BasicInfo;
