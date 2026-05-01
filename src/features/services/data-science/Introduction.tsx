import {ArrowRight, FolderOpen} from "lucide-react";
import Image from "next/image";
import React from "react";

const stats = [
    {value: '1+', label: "Years Experience"},
    {value: "3+", label: "ML Models"},
    // {value: "10+", label: "Projects Shipped"},
];

const Introduction = () => {
    return (
        <div
            className="mt-28 py-12 md:py-0 md:h-[420px] lg:h-[480px] xl:h-[520px] px-6 md:px-8 lg:px-14 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl md:flex md:items-center"
            id="home"
        >
            <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-8 lg:gap-12 xl:gap-16 w-full">

                {/* Left: text */}
                <div className="flex-1 min-w-0 text-left">
                    <h1 className="text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight mb-4 text-black dark:text-white">
                        Transforming Data into Actionable Insights.
                    </h1>
                    <p className="text-[clamp(0.875rem,1.5vw,1.1rem)] text-neutral-500 dark:text-neutral-400 mb-7 leading-relaxed max-w-lg">
                        Specializing in machine learning, statistical analysis, and data visualization to solve complex business problems.
                    </p>

                    <div className="flex flex-wrap gap-3 mb-8">
                        <a
                            href="#get-in-touch"
                            className="inline-flex items-center gap-2 bg-[var(--brand-blue)] hover:bg-blue-700 text-white font-semibold px-6 py-2.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-blue-500/25 hover:shadow-xl hover:-translate-y-0.5 text-sm"
                        >
                            Get In Touch <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center gap-2 border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-[var(--brand-blue)] hover:text-[var(--brand-blue)] font-semibold px-6 py-2.5 rounded-full transition-all duration-200 hover:-translate-y-0.5 text-sm"
                        >
                            <FolderOpen className="w-4 h-4" /> View Projects
                        </a>
                    </div>

                    <div className="flex gap-8 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                        {stats.map(({ value, label }) => (
                            <div key={label}>
                                <div className="text-xl font-bold text-[var(--brand-blue)]">{value}</div>
                                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: image with rotating gradient ring */}
                <div className="flex-shrink-0 flex items-center justify-center">
                    <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-40 md:h-40 lg:w-56 lg:h-56 xl:w-72 xl:h-72">
                        <div
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: 'conic-gradient(from 0deg, var(--brand-blue), transparent 60%, var(--brand-blue))',
                                animation: 'spin 8s linear infinite',
                            }}
                        />
                        <div className="absolute inset-[3px] rounded-full bg-white dark:bg-neutral-900" />
                        <div className="absolute inset-[10px] rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                            <Image
                                src="/images/icon.png"
                                alt="Data Scientist"
                                width={280}
                                height={280}
                                className="object-contain w-full h-full"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Introduction;
