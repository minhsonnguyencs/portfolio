"use client";
import React from 'react';
import {IconContext} from "react-icons";

import {RiJavascriptFill, RiNextjsFill, RiReactjsFill, RiSupabaseFill} from "react-icons/ri";
import {BiLogoPostgresql, BiLogoTypescript} from "react-icons/bi";
import {FaCss3Alt, FaHtml5, FaPython} from "react-icons/fa";
import {DiNodejs} from "react-icons/di";
import {SiAmazon, SiDocker, SiGraphql, SiKubernetes, SiMongodb, SiMysql} from "react-icons/si";
import {AiOutlineGithub} from "react-icons/ai";

const SkillsWeb = () => {
    return (
        <div
            id="skills"
            className="mt-16 py-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-800 rounded-3xl">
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
        name: "Javascript",
        icon: <RiJavascriptFill name="javascript" color="#F0DB4F"/>
    },
    {
        name: "Typescript",
        icon: <BiLogoTypescript name="typescript" color="#3178C6"/>
    },
    {
        name: "HTML5",
        icon: <FaHtml5 name="html5" color="#ff0000"/>
    },
    {
        name: "CSS3",
        icon: <FaCss3Alt name="css3" color="#3178C6"/>
    },
    {
        name: "NodeJS",
        icon: <DiNodejs name="nodejs" color="#68A063"/>
    },
    {
        name: "ReactJS",
        icon: <RiReactjsFill name="reactjs" color="#61DBFB"/>
    },
    {
        name: "NextJS",
        icon: <RiNextjsFill name="nextjs"/>
    },
    {
        name: "Python",
        icon: <FaPython name="python" color="#3776AB"/>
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


export default SkillsWeb;