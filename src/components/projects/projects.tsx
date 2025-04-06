"use client";

import React from "react";
import Carousel from "@/components/shadcn/ui/carousel";

import data from "./data";

export default function Projects() {
    const slideData = data.map((slide) => ({
        title: slide.name,
        button: "Explore Project",
        image: slide.image,
        description: slide.description,
        href: slide.href,
    }));

    return (
        <div id="projects"
             className="mt-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl">
            <div className="min-w-[500px] text-[40px] font-medium p-8">
                PROJECTS
            </div>
            <div className="relative overflow-hidden w-full h-full pb-28">
                <Carousel slides={slideData}/>
            </div>
        </div>
    );
}
