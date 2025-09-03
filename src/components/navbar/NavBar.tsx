"use client";
import React, {useState} from "react";
import Link from "next/link";
import {HoveredLink, AnchoredLink, Menu, MenuItem, ProductItem} from "@/components/ui/narbar-menu";
import {cn} from "@/lib/utils";
import Image from "next/image";
import ThemeSwitch from "@/components/switchs/ThemeSwitch";

function Navbar({className}: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    return (
        <div
            className={cn("flex flex-row max-w-screen-xl justify-between max-sm:text-xs md:text-base fixed top-2 inset-x-0 mx-auto z-50 rounded-full border dark:bg-black dark:border-white/[0.2] bg-white border-black/[0.2] shadow-input", className)}
        >
            <div
                className="m-2 w-[3rem] md:w-[4rem] min-h-[3rem] md:min-h-[4rem]"
            >
                <Link href="/" className="relative">
                    <Image
                        src="/images/icon.png"
                        alt="Picture of the author"
                        // style={{objectFit: "fill"}}
                        // fill
                        width={50}
                        height={50}
                        priority
                        // sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="h-full w-full top-0 left-0 object-cover rounded-2xl relative"
                    />
                </Link>
            </div>
            <div>
                <Menu setActive={setActive}>
                    <MenuItem setActive={setActive} active={active} item="My Portfolio">
                        <div className="flex flex-col space-y-4 max-sm:text-xs text-sm">
                            <AnchoredLink href="/#basic-info">About Me</AnchoredLink>
                            <AnchoredLink href="/#timeline">Timeline</AnchoredLink>
                            <AnchoredLink href="/#playgrounds">Playgrounds</AnchoredLink>
                        </div>
                    </MenuItem>
                    <MenuItem setActive={setActive} active={active} item="Services">
                        <div className="max-md:text-xs text-sm grid grid-cols-2 gap-10 p-4">
                            <ProductItem
                                title="Web Development"
                                href="/services/web-development"
                                src="/images/webdev.jpg"
                                // src="https://assets.aceternity.com/demos/algochurn.webp"
                                description="Turn your website from idea to reality in minutes."
                            />
                            <ProductItem
                                title="Data Science"
                                href="/services/data-science"
                                src="/images/datascience.jpg"
                                description="Explore data science in a new way."
                            />
                            {/*<ProductItem*/}
                            {/*    title="Windows App Development"*/}
                            {/*    href="/services/windows-app-development"*/}
                            {/*    src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"*/}
                            {/*    description="Never write from scratch again. Go from idea to blog in minutes."*/}
                            {/*/>*/}
                        </div>
                    </MenuItem>
                </Menu>
            </div>
            <div className="px-4 py-3">
                <ThemeSwitch/>
            </div>
        </div>
    );
}

export default Navbar;
