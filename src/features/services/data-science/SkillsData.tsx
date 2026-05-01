"use client";
import React from 'react';
import {IconContext} from "react-icons";

import {RiSupabaseFill} from "react-icons/ri";
import {BiLogoPostgresql} from "react-icons/bi";
import {FaPython} from "react-icons/fa";
import {SiAmazon, SiDocker, SiGraphql, SiKubernetes, SiMongodb, SiMysql, SiPandas} from "react-icons/si";
import {AiOutlineGithub} from "react-icons/ai";

const SkillsData = () => {
    return (
        <div
            id="skills"
            className="mt-16 py-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl">
            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                Technologies</h2>
            <div className="flex flex-col items-center justify-between"></div>
            <IconContext.Provider
                value={{size: "2em"}}
            >
                <div className="grid grid-cols-6 max gap-4 mx-16">
                    {icons.map((icon, index) => (
                        <div key={index} className="flex flex-row gap-2 items-center place-items-center">
                            <span>{icon.icon}</span>
                            <span>{icon.name}</span>
                        </div>
                    ))}
                </div>
            </IconContext.Provider>
        </div>
    );
}

const icons = [
    {
        name: "Python",
        icon: <FaPython name="python" color="#4B8BBE"/>
    },
    {
        name: "Pandas",
        icon: <SiPandas name="pandas" color="#2C8DF0"/>
    },
    {
        name: "MySQL",
        icon: <SiMysql name="mysql" color="#4479A1"/>
    },
    {
        name: "MongoDB",
        icon: <SiMongodb name="mongodb" color="#47A248"/>
    },
    {
        name: "PostgreSQL",
        icon: <BiLogoPostgresql name="postgresql" color="#336791"/>
    },
    {
        name: "GraphQL",
        icon: <SiGraphql name="graphql" color="#E535AB"/>
    },
    {
        name: "Supabase",
        icon: <RiSupabaseFill name="supabase" color="#34B27B"/>
    },
    {
        name: "AWS",
        icon: <SiAmazon name="aws" color="#FF9900"/>
    },
    {
        name: "Docker",
        icon: <SiDocker name="docker" color="#2496ED"/>
    },
    {
        name: "Kubernetes",
        icon: <SiKubernetes name="kubernetes" color="#326CE5"/>
    },
    {
        name: "Github",
        icon: <AiOutlineGithub/>
    },
];


export default SkillsData;