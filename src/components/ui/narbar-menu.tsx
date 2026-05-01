"use client";
import React from "react";
import {motion} from "motion/react";
import Link from "next/link";
import Image from "next/image";

const transition = {
    type: "spring",
    mass: 0.5,
    damping: 11.5,
    stiffness: 100,
    restDelta: 0.001,
    restSpeed: 0.001,
};

export const MenuItem = ({
                             setActive,
                             active,
                             item,
                             children,
                         }: {
    setActive: (item: string) => void;
    active: string | null;
    item: string;
    children?: React.ReactNode;
}) => {
    const isOpen = active === item;

    const toggle = () => setActive(isOpen ? "" : item);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
        }
        if (e.key === "Escape") setActive("");
    };

    return (
        <div
            onMouseEnter={() => setActive(item)}
            className="relative"
        >
            <motion.p
                transition={{duration: 0.3}}
                className="cursor-pointer text-black hover:opacity-[0.9] dark:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm px-1"
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-haspopup="true"
                onClick={toggle}
                onKeyDown={handleKeyDown}
            >
                {item}
            </motion.p>
            {active !== null && (
                <motion.div
                    initial={{opacity: 0, scale: 0.85, y: 10}}
                    animate={{opacity: 1, scale: 1, y: 0}}
                    transition={transition}
                >
                    {isOpen && (
                        <div className="absolute top-[calc(100%_+_1.2rem)] left-1/2 transform -translate-x-1/2 pt-4">
                            <motion.div
                                transition={transition}
                                layoutId="active"
                                className="bg-white dark:bg-black backdrop-blur-xs rounded-2xl overflow-hidden border border-black/[0.2] dark:border-white/[0.2] shadow-xl"
                            >
                                <motion.div
                                    layout
                                    className="w-max h-full p-4"
                                >
                                    {children}
                                </motion.div>
                            </motion.div>
                        </div>
                    )}
                </motion.div>
            )}
        </div>
    );
};

export const Menu = ({
                         setActive,
                         children,
                     }: {
    setActive: (item: string | null) => void;
    children: React.ReactNode;
}) => {
    return (
        <nav
            role="navigation"
            aria-label="Main navigation"
            onMouseLeave={() => setActive(null)}
            className="relative shadow-input flex justify-center space-x-4 px-3 sm:px-8 py-3 sm:py-6"
        >
            {children}
        </nav>
    );
};

export const ProductItem = ({
                                title,
                                description,
                                href,
                                src,
                            }: {
    title: string;
    description: string;
    href: string;
    src: string;
}) => {
    return (
        <Link href={href} className="flex space-x-2">
            <Image
                src={src}
                width={140}
                height={70}
                alt={title}
                className="shrink-0 rounded-md shadow-2xl"
            />
            <div>
                <h4 className="text-xl font-bold mb-1 text-black dark:text-white">
                    {title}
                </h4>
                <p className="text-neutral-700 text-sm max-w-[10rem] dark:text-neutral-300">
                    {description}
                </p>
            </div>
        </Link>
    );
};

export const HoveredLink = ({children, ...rest}: any) => {
    return (
        <Link
            {...rest}
            className="text-neutral-700 dark:text-neutral-200 hover:text-black focus-visible:underline"
        >
            {children}
        </Link>
    );
};

export const AnchoredLink = ({children, ...rest}: any) => {
    return (
        <Link
            {...rest}
            className="text-neutral-700 dark:text-neutral-200 hover:text-black focus-visible:underline"
            scroll={true}
        >
            {children}
        </Link>
    );
};
