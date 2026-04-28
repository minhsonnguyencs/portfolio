"use client";

import React from "react";
import Carousel from "@/components/ui/carousel";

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
             className="mt-8 py-8 min-h-[750px] border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl">
            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                Projects
            </h2>
            <div className="overflow-hidden w-full h-full pb-28">
                <Carousel slides={slideData}/>
            </div>
        </div>
    );
}
