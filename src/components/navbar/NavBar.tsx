"use client";
import React, {useState} from "react";
import Link from "next/link";
import {Menu, MenuItem, ProductItem, AnchoredLink} from "@/components/ui/narbar-menu";
import {cn} from "@/lib/utils";
import Image from "next/image";
import ThemeSwitch from "@/components/switchs/ThemeSwitch";
import {BiDownload, BiMenu, BiX} from "react-icons/bi";
import MobileDrawer from "@/components/navbar/MobileDrawer";

function Navbar({className}: {className?: string}) {
    const [active, setActive] = useState<string | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <div
            className={cn(
                "flex flex-row max-w-screen-xl justify-between items-center md:text-base fixed top-2 inset-x-0 mx-auto z-50 rounded-full border dark:bg-black dark:border-white/[0.2] bg-white border-black/[0.2] shadow-input",
                className
            )}
        >
            {/* Logo */}
            <div className="m-2 w-[3rem] md:w-[4rem] min-h-[3rem] md:min-h-[4rem] shrink-0">
                <Link href="/" className="relative">
                    <Image
                        src="/images/icon.png"
                        alt="Picture of the author"
                        width={50}
                        height={50}
                        priority
                        className="h-full w-full top-0 left-0 object-cover rounded-2xl relative"
                    />
                </Link>
            </div>

            {/* Desktop / Tablet Menu */}
            <div className="hidden md:flex items-center">
                <Menu setActive={setActive}>
                    <MenuItem setActive={setActive} active={active} item="My Portfolio">
                        <div className="flex flex-col space-y-4 text-sm">
                            <AnchoredLink href="/#basic-info">About Me</AnchoredLink>
                            <AnchoredLink href="/#timeline">Timeline</AnchoredLink>
                            <AnchoredLink href="/#playgrounds">Playgrounds</AnchoredLink>
                        </div>
                    </MenuItem>
                    <MenuItem setActive={setActive} active={active} item="Skills">
                        <div className="text-sm grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-10 p-2 sm:p-4">
                            <ProductItem
                                title="Web Development"
                                href="/services/web-development"
                                src="/images/webdev.jpg"
                                description="Turn your website from idea to reality in minutes."
                            />
                            <ProductItem
                                title="Data Science"
                                href="/services/data-science"
                                src="/images/datascience.jpg"
                                description="Explore data science in a new way."
                            />
                        </div>
                    </MenuItem>
                </Menu>
            </div>

            {/* Right side: CV + ThemeSwitch + Hamburger */}
            <div className="px-2 sm:px-4 py-2 sm:py-3 flex items-center gap-2 sm:gap-3 shrink-0">
                <a
                    href="/api/cv/download"
                    className="hidden md:flex items-center gap-1.5 border border-slate-600 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:border-slate-400 dark:hover:border-slate-400 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150"
                >
                    <BiDownload className="w-3.5 h-3.5"/>
                    CV
                </a>
                <ThemeSwitch/>
                <button
                    onClick={() => setDrawerOpen((v) => !v)}
                    className="flex md:hidden items-center justify-center w-8 h-8 rounded-lg text-black dark:text-white hover:bg-black/[0.06] dark:hover:bg-white/[0.08] transition-colors"
                    aria-label="Toggle menu"
                >
                    {drawerOpen ? <BiX className="w-5 h-5"/> : <BiMenu className="w-5 h-5"/>}
                </button>
            </div>

            <MobileDrawer open={drawerOpen} setOpen={setDrawerOpen}/>
        </div>
    );
}

export default Navbar;
