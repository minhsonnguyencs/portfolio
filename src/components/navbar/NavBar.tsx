"use client";
import React, {useState} from "react";
import {HoveredLink, AnchoredLink, Menu, MenuItem, ProductItem} from "@/components/shadcn/ui/narbar-menu";
import {cn} from "@/components/shadcn/lib/utils";
import Image from "next/image";
import ThemeSwitch from "@/components/switchs/ThemeSwitch";

function Navbar({className}: { className?: string }) {
    const [active, setActive] = useState<string | null>(null);
    return (
        <div
            className={cn("flex flex-row max-w-screen-xl justify-between max-sm:text-xs md:text-base fixed top-2 inset-x-0 mx-auto z-50 rounded-full border dark:bg-black dark:border-white/[0.2] bg-white border-black/[0.2] shadow-input", className)}
        >
            <div
                className="relative m-2 w-[3rem] md:w-[4rem] min-h-[3rem] md:min-h-[4rem]"
            >
                <Image
                    src="/images/icon.png"
                    alt="Picture of the author"
                    style={{objectFit: "contain"}}
                    fill
                    className="h-full w-full top-0 left-0 object-cover rounded-2xl"
                />
            </div>
            <div>
                <Menu setActive={setActive}>
                    <MenuItem setActive={setActive} active={active} item="Home">
                        <div className="flex flex-col space-y-4 max-sm:text-xs text-sm">
                            <AnchoredLink href="#basic-info">Me</AnchoredLink>
                            <AnchoredLink href="#skills">Skills</AnchoredLink>
                            <AnchoredLink href="#projects">Projects</AnchoredLink>
                            <AnchoredLink href="#playgrounds">Playgrounds</AnchoredLink>
                            <AnchoredLink href="#timeline">Timeline</AnchoredLink>
                        </div>
                    </MenuItem>
                    <MenuItem setActive={setActive} active={active} item="Products">
                        <div className="max-md:text-xs text-sm grid grid-cols-2 gap-10 p-4">
                            <ProductItem
                                title="Algochurn"
                                href="https://algochurn.com"
                                src="https://assets.aceternity.com/demos/algochurn.webp"
                                description="Prepare for tech interviews like never before."
                            />
                            <ProductItem
                                title="Tailwind Master Kit"
                                href="https://tailwindmasterkit.com"
                                src="https://assets.aceternity.com/demos/tailwindmasterkit.webp"
                                description="Production ready Tailwind css components for your next project"
                            />
                            <ProductItem
                                title="Moonbeam"
                                href="https://gomoonbeam.com"
                                src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.51.31%E2%80%AFPM.png"
                                description="Never write from scratch again. Go from idea to blog in minutes."
                            />
                            <ProductItem
                                title="Rogue"
                                href="https://userogue.com"
                                src="https://assets.aceternity.com/demos/Screenshot+2024-02-21+at+11.47.07%E2%80%AFPM.png"
                                description="Respond to government RFPs, RFIs and RFQs 10x faster using AI"
                            />
                        </div>
                    </MenuItem>
                    <MenuItem setActive={setActive} active={active} item="Pricing">
                        <div className="flex flex-col space-y-4 max-sm:text-xs text-sm">
                            <HoveredLink href="/hobby">Hobby</HoveredLink>
                            <HoveredLink href="/individual">Individual</HoveredLink>
                            <HoveredLink href="/team">Team</HoveredLink>
                            <HoveredLink href="/enterprise">Enterprise</HoveredLink>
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
