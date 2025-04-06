"use client";
import React from "react";
import Image from "next/image";
import {motion} from "motion/react";

import {LampContainer} from "@/components/shadcn/ui/lamp";
import {BackgroundGradient} from "@/components/shadcn/ui/background-gradient";


import image from "./assets/ITdev.png";

const BasicInfo = () => {
    return (
        <div id="basic-info" className="mt-[9rem]">
            <BackgroundGradient className="rounded-[22px] bg-white dark:bg-zinc-800">
                <div className="flex flex-col md:flex-row p-4">
                    <div
                        className="relative w-full min-h-[15rem] md:min-w-[22rem] xl:min-w-[30rem]"
                    >
                        <Image
                            src={image}
                            alt="Picture of the author"
                            style={{objectFit: "contain"}}
                            fill
                            className="w-full h-full top-0 left-0 object-cover rounded-2xl"
                        />
                    </div>

                    <div className="text-justify">
                        <LampContainer>
                            I'm Son, a Web Developer specializing in designing, developing, and optimizing dynamic
                            and user-friendly web applications.
                            With a focus on creating elegant and interactive websites, I bring creativity and
                            technical expertise to every project.
                            In addition, I am also known as a Data Scientist and a Windows Software Developer.
                            So, let's build something amazing together.
                        </LampContainer>
                    </div>
                </div>
            </BackgroundGradient>
        </div>
    );
};

export default BasicInfo;
