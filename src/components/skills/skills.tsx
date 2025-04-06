"use client";

import React from "react";

import {IconContext} from "react-icons";
import {DiNodejs} from "react-icons/di";
import {RiReactjsFill, RiJavascriptFill, RiNextjsFill} from "react-icons/ri";
import {BiLogoTypescript, BiLogoPostgresql} from "react-icons/bi";
import {FaPython, FaHtml5, FaCss3Alt} from "react-icons/fa";
import {SiMysql, SiMongodb, SiGraphql, SiAmazon, SiDocker, SiKubernetes} from "react-icons/si";
import {AiOutlineGithub} from "react-icons/ai";

import {InfiniteMovingCards} from "@/components/shadcn/ui/infinite-moving-cards";

export default function Skills() {
    return (
        <div
            id="skills"
            className="mt-16 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl">
            <div className="min-w-[500px] text-[40px] font-medium p-8">
                SKILLS
            </div>
            <div
                className="h-[10rem] flex flex-col antialiased rounded-3xl items-center justify-center relative overflow-hidden"
            >
                <IconContext.Provider
                    value={{color: "tear", size: "5em", className: "global-class-name"}}
                >
                    <InfiniteMovingCards
                        items={icons}
                        direction="left"
                        speed="slow"
                    />
                </IconContext.Provider>
            </div>
        </div>
    );
}

const icons = [
    {
        icon: <RiJavascriptFill/>
    },
    {
        icon: <BiLogoTypescript/>
    },
    {
        icon: <FaHtml5/>
    },
    {
        icon: <FaCss3Alt/>
    },
    {
        icon: <DiNodejs/>
    },
    {
        icon: <RiReactjsFill/>
    },
    {
        icon: <RiNextjsFill/>
    },
    {
        icon: <FaPython/>
    },
    {
        icon: <SiMysql/>
    },
    {
        icon: <SiMongodb/>
    },
    {
        icon: <BiLogoPostgresql/>
    },
    {
        icon: <SiGraphql/>
    },
    {
        icon: <SiAmazon/>
    },
    {
        icon: <SiDocker/>
    },
    {
        icon: <SiKubernetes/>
    },
    {
        icon: <AiOutlineGithub/>
    },
];

