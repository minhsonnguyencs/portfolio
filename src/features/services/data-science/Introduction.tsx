import {ArrowRight, FolderOpen} from "lucide-react";
import Image from "next/image";
import React from "react";

const stats = [
    {value: '3+', label: "Years Experience"},
    {value: "10+", label: "Projects Shipped"},
    // {value: "3+", label: "Happy Clients"},
];

const Introduction = () => {
    return (
        <div
            className="mt-28 py-14 px-8 md:px-14 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
            id="home"
        >
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

                {/* Left: text + CTAs + stats */}
                <div className="flex-1 text-left">
                    {/*<div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/60 text-[var(--brand-blue)] text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-blue-100 dark:border-blue-900/60">*/}
                    {/*    <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-blue)] animate-pulse" />*/}
                    {/*    Available for freelance work*/}
                    {/*</div>*/}
                    <h1 className="text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.1] tracking-tight mb-5 text-black dark:text-white">
                        Transforming Data into Actionable Insights.
                    </h1>
                    <p className="text-[clamp(0.95rem,1.8vw,1.15rem)] text-neutral-500 dark:text-neutral-400 mb-8 leading-relaxed max-w-xl">
                        Specializing in machine learning, statistical analysis, and data visualization to solve complex business problems.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-4 mb-10">
                        <a
                            href="#get-in-touch"
                            className="inline-flex items-center gap-2 bg-[var(--brand-blue)] hover:bg-blue-700 text-white font-semibold px-7 py-3 rounded-full transition-all duration-200 shadow-lg hover:shadow-blue-500/25 hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Get In Touch <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] font-semibold px-7 py-3 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                        >
                            <FolderOpen className="w-4 h-4" /> View Projects
                        </a>
                    </div>

                    {/* Stats */}
                    <div className="flex gap-8 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                        {stats.map(({ value, label }) => (
                            <div key={label}>
                                <div className="text-2xl font-bold text-[var(--brand-blue)]">{value}</div>
                                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: image with rotating gradient ring */}
                <div className="flex-shrink-0 flex items-center justify-center">
                    <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80">
                        {/* Rotating conic gradient ring */}
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: 'conic-gradient(from 0deg, var(--brand-blue), transparent 60%, var(--brand-blue))',
                                animation: 'spin 8s linear infinite',
                            }}
                        />
                        {/* Inner background */}
                        <div className="absolute inset-[3px] rounded-full bg-white dark:bg-neutral-900" />
                        {/* Image */}
                        <div className="absolute inset-[10px] rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                            <Image
                                src="/images/icon.png"
                                alt="Web Developer"
                                width={280}
                                height={280}
                                className="object-contain w-full h-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Introduction;