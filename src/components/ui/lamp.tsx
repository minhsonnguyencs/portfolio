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
                className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 py-4 bg-clip-text text-center text-4xl font-medium tracking-tight text-transparent @[640px]:text-7xl"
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
                "min-h-0 @[380px]:min-h-[16rem]",
                className
            )}
        >
            {/* Small screen (< 640px): ambient glow only — no lamp line or cones */}
            <div className="sm:hidden absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
                <div className="w-3/4 h-40 rounded-full dark:bg-cyan-500 bg-yellow-200 opacity-20 blur-3xl"/>
            </div>

            {/* Full lamp effect — hidden below 640px viewport */}
            <div className="hidden sm:block">
                <div className="@[500px]:flex @[500px]:absolute @[500px]:inset-0 items-center justify-center z-0 pointer-events-none">
                    {/* Left conic cone */}
                    <motion.div
                        initial={{opacity: 0.5, width: "15rem"}}
                        whileInView={{opacity: 1, width: "30rem"}}
                        transition={{delay: 0.3, duration: 0.8, ease: "easeInOut"}}
                        style={{backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`}}
                        className="absolute top-1/2 right-1/2 translate-y-[1rem] sm:-translate-y-[7.5rem] md:-translate-y-[7rem] xl:-translate-y-[6rem] h-56 !w-48 @[380px]:!w-64 @[640px]:!w-[30rem] overflow-visible bg-gradient-conic dark:from-cyan-500 dark:via-transparent dark:to-transparent from-yellow-200 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
                    >
                        <div className="absolute w-[100%] left-0 dark:bg-slate-950 bg-slate-100 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]"/>
                        <div className="absolute !w-24 @[380px]:!w-32 @[640px]:!w-40 h-[100%] left-0 dark:bg-slate-950 bg-slate-100 bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]"/>
                    </motion.div>
                    {/* Right conic cone */}
                    <motion.div
                        initial={{opacity: 0.5, width: "15rem"}}
                        whileInView={{opacity: 1, width: "30rem"}}
                        transition={{delay: 0.3, duration: 0.8, ease: "easeInOut"}}
                        style={{backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`}}
                        className="absolute top-1/2 left-1/2 translate-y-[1rem] sm:-translate-y-[7.5rem] md:-translate-y-[7rem] xl:-translate-y-[6rem] h-56 !w-48 @[380px]:!w-64 @[640px]:!w-[30rem] bg-gradient-conic from-transparent via-transparent dark:to-cyan-500 to-yellow-200 text-white [--conic-position:from_290deg_at_center_top]"
                    >
                        <div className="absolute !w-24 @[380px]:!w-32 @[640px]:!w-40 h-[100%] right-0 dark:bg-slate-950 bg-slate-100 bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]"/>
                        <div className="absolute w-[100%] right-0 dark:bg-slate-950 bg-slate-100 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]"/>
                    </motion.div>
                    {/* Blurred dark fill below cone area */}
                    <div className="absolute top-1/2 h-48 w-full translate-y-12 sm:-translate-y-[-3.5rem] md:-translate-y-[-4rem] xl:-translate-y-[-5rem] scale-x-150 dark:bg-slate-950 bg-slate-100 blur-2xl"/>
                    {/* Subtle glass blur */}
                    <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md sm:-translate-y-[0.5rem] md:-translate-y-[1rem] xl:-translate-y-[2rem]"/>
                    {/* Ambient glow ellipse */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 z-50 h-36 w-[28rem] -translate-y-[2rem] sm:-translate-y-[8.5rem] md:-translate-y-[8rem] xl:-translate-y-[7rem] rounded-full dark:bg-cyan-500 bg-yellow-200 opacity-50 blur-3xl"/>
                    {/* Bright lamp core glow */}
                    <motion.div
                        initial={{width: "8rem"}}
                        whileInView={{width: "16rem"}}
                        transition={{delay: 0.3, duration: 0.8, ease: "easeInOut"}}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 z-30 h-36 !w-[10rem] @[640px]:!w-[16rem] -translate-y-[3rem] sm:-translate-y-[7.5rem] md:-translate-y-[7rem] xl:-translate-y-[6rem] rounded-full dark:bg-cyan-400 bg-yellow-100 blur-2xl"
                    />
                    {/* The lamp line */}
                    <motion.div
                        initial={{width: "15rem"}}
                        whileInView={{width: "30rem"}}
                        transition={{delay: 0.3, duration: 0.8, ease: "easeInOut"}}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 z-50 h-0.5 !w-64 @[640px]:!w-[30rem] invisible @[280px]:visible sm:-translate-y-[7.5rem] md:-translate-y-[7rem] xl:-translate-y-[6rem] dark:bg-cyan-400 bg-yellow-400"
                    />
                    {/* Dark mask from center downward — hides cone tails */}
                    <div className="absolute top-1/2 z-40 h-1/2 w-full dark:bg-slate-950 bg-slate-100 sm:-translate-y-[-8rem] md:-translate-y-[-8.5rem] xl:-translate-y-[-10rem]"/>
                </div>
            </div>

            {/* Content — renders above glow layer */}
            <div
                className={cn(
                    "relative flex flex-col z-50 items-center w-full",
                    "px-4 py-4 @[280px]:px-8 @[640px]:px-12",
                )}
            >
                {children}
            </div>
        </div>
    );
};
