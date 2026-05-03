"use client";
import React, {useState} from "react";
import Link from "next/link";
import {motion, AnimatePresence} from "motion/react";
import {Sheet, SheetContent, SheetHeader, SheetTitle} from "@/components/ui/sheet";
import {BiDownload, BiChevronDown} from "react-icons/bi";

const NAV_ITEMS = [
    {
        label: "My Portfolio",
        children: [
            {label: "About Me", href: "/#basic-info"},
            {label: "Timeline", href: "/#timeline"},
            {label: "Playgrounds", href: "/#playgrounds"},
        ],
    },
    {
        label: "Skills",
        children: [
            {label: "Web Development", href: "/services/web-development"},
            {label: "Data Science", href: "/services/data-science"},
        ],
    },
];

function AccordionItem({
    label,
    links,
    onClose,
}: {
    label: string;
    links: {label: string; href: string}[];
    onClose: () => void;
}) {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <button
                onClick={() => setOpen((v) => !v)}
                className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-medium text-black dark:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            >
                {label}
                <motion.span
                    animate={{rotate: open ? 180 : 0}}
                    transition={{duration: 0.2}}
                    className="text-neutral-500"
                >
                    <BiChevronDown className="w-4 h-4"/>
                </motion.span>
            </button>
            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{height: 0, opacity: 0}}
                        animate={{height: "auto", opacity: 1}}
                        exit={{height: 0, opacity: 0}}
                        transition={{duration: 0.22, ease: "easeInOut"}}
                        style={{overflow: "hidden"}}
                    >
                        <div className="ml-3 pl-3 border-l border-black/[0.08] dark:border-white/[0.1] flex flex-col gap-0.5 pb-1">
                            {links.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    scroll={true}
                                    onClick={onClose}
                                    className="px-3 py-2.5 rounded-lg text-sm text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function MobileDrawer({
    open,
    setOpen,
}: {
    open: boolean;
    setOpen: (v: boolean) => void;
}) {
    const close = () => setOpen(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetContent
                side="right"
                className="w-[280px] sm:w-[320px] bg-white dark:bg-black border-l border-black/[0.1] dark:border-white/[0.1] flex flex-col p-0"
            >
                <SheetHeader className="px-5 pt-6 pb-4 border-b border-black/[0.06] dark:border-white/[0.06]">
                    <SheetTitle className="text-left text-base font-semibold text-black dark:text-white">
                        Menu
                    </SheetTitle>
                </SheetHeader>

                <nav className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-0.5">
                    {NAV_ITEMS.map((item) => (
                        <AccordionItem
                            key={item.label}
                            label={item.label}
                            links={item.children}
                            onClose={close}
                        />
                    ))}
                </nav>

                <div className="px-5 py-5 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <a
                        href="/api/cv/download"
                        onClick={close}
                        className="flex items-center justify-center gap-2 w-full border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-500 dark:hover:border-slate-400 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150"
                    >
                        <BiDownload className="w-4 h-4"/>
                        Download CV
                    </a>
                </div>
            </SheetContent>
        </Sheet>
    );
}
