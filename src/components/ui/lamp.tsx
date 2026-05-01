"use client";
import React from "react";
import {motion} from "motion/react";
import {cn} from "../../lib/utils";

export default function LampDemo() {
    return (
        <LampContainer>
            <motion.h1
                initial={{opacity: 0.5, y: 100}}
                whileInView={{opacity: 1, y: 0}}
                transition={{
                    delay: 0.3,
                    duration: 0.8,
                    ease: "easeInOut",
                }}
                className="mt-8 bg-linear-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent @[640px]:text-7xl"
            >
                Build lamps <br/> the right way
            </motion.h1>
        </LampContainer>
    );
}

export const LampContainer = ({
                                  children,
                                  className,
                              }: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div
            className={cn(
                "@container",
                "relative flex flex-col items-center justify-center overflow-hidden dark:bg-slate-950 bg-slate-100 w-full rounded-3xl z-0",
                // < 380px container: shrink to content height, no lamp
                // @[380px]+: height scales proportionally via cqw, capped at 32rem
                "min-h-0 @[380px]:min-h-[16rem]",
                className
            )}
        >
            {/* Decorative lamp glow — only when container is 280px+ */}
            <div className="hidden @[280px]:relative @[280px]:flex w-full flex-1 scale-y-125 items-center justify-center isolate z-0">
                <motion.div
                    initial={{opacity: 0.5, width: "15rem"}}
                    whileInView={{opacity: 1, width: "30rem"}}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                    style={{ backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))` }}
                    className="absolute inset-auto right-1/2 translate-y-[3.5rem] @[640px]:translate-y-[2rem] h-56 !w-48 @[380px]:!w-64 @[640px]:!w-[30rem] overflow-visible bg-gradient-conic dark:from-cyan-500 dark:via-transparent dark:to-transparent from-yellow-200 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
                >
                    <div className="absolute w-[100%] left-0 dark:bg-slate-950 bg-slate-100 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]"/>
                    <div className="absolute !w-24 @[380px]:!w-32 @[640px]:!w-40 h-[100%] left-0 dark:bg-slate-950 bg-slate-100 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]"/>
                </motion.div>
                <motion.div
                    initial={{opacity: 0.5, width: "15rem"}}
                    whileInView={{opacity: 1, width: "30rem"}}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                    style={{ backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))` }}
                    className="absolute inset-auto left-1/2 translate-y-[3.5rem] @[640px]:translate-y-[2rem] h-56 !w-48 @[380px]:!w-64 @[640px]:!w-[30rem] bg-gradient-conic from-transparent via-transparent dark:to-cyan-500 to-yellow-200 text-white [--conic-position:from_290deg_at_center_top]"
                >
                    <div className="absolute !w-24 @[380px]:!w-32 @[640px]:!w-40 h-[100%] right-0 dark:bg-slate-950 bg-slate-100 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]"/>
                    <div className="absolute w-[100%] right-0 dark:bg-slate-950 bg-slate-100 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]"/>
                </motion.div>
                <div className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 dark:bg-slate-950 bg-slate-100 blur-2xl"/>
                <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"/>
                <div className="absolute inset-auto z-50 h-36 w-[28rem] translate-y-[2rem] @[640px]:-translate-y-[2rem] rounded-full dark:bg-cyan-500 bg-yellow-200 opacity-50 blur-3xl"/>
                <motion.div
                    initial={{width: "8rem"}}
                    whileInView={{width: "16rem"}}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-auto z-30 h-36 !w-[10rem] @[640px]:!w-[16rem] -translate-y-[3rem] @[640px]:-translate-y-[5rem] rounded-full dark:bg-cyan-400 bg-yellow-100 blur-2xl"
                />
                <motion.div
                    initial={{width: "15rem"}}
                    whileInView={{width: "30rem"}}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-auto z-50 h-0.5 !w-64 @[640px]:!w-[30rem] -translate-y-[3rem] @[640px]:-translate-y-[5rem] dark:bg-cyan-400 bg-yellow-400"
                />
                <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[8.5rem] @[640px]:-translate-y-[10.5rem] dark:bg-slate-950 bg-slate-100"/>
            </div>

            <div
                className={cn(
                    "relative flex flex-col z-50 items-center w-full",
                    // < 280px: plain padded panel, no upward shift
                    "px-4 py-4",
                    // @[280px]+: widen padding, remove vertical padding
                    "@[280px]:px-8 @[280px]:py-0",
                    // @[620px]+: upward shift only fires in side-by-side mode (stacked mode maxes at ~608px)
                    "@[620px]:-translate-y-[clamp(2rem,6cqw,10rem)]",
                    // @[640px]+: extra horizontal padding
                    "@[640px]:px-12",
                )}
            >
                {children}
            </div>
        </div>
    );
};
