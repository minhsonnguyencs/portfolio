"use client";
import React from "react";
import Image from "next/image";
import {motion} from "motion/react";

import {LampContainer} from "@/components/ui/lamp";
import {BackgroundGradient} from "@/components/ui/background-gradient";



const BasicInfo = () => {
    return (
        <div className="container">
            <div id="basic-info"
                 className="h-[9rem]"
            ></div>
            <BackgroundGradient className="rounded-[22px] bg-white dark:bg-zinc-800">
                <div className="flex flex-col md:flex-row p-4">
                    <div
                        className="w-full min-h-[15rem] md:min-w-[22rem] xl:min-w-[30rem] rounded-3xl overflow-hidden"
                    >
                        <Image
                            src="/images/ITdev.png"
                            alt="Picture of the author"
                            style={{objectFit: "contain"}}
                            width={500}
                            height={500}
                            priority
                        />
                    </div>

                    <div className="text-justify">
                        <LampContainer>
                            I'm Son, a Web Developer and Data Scientist specializing in designing, developing, and optimizing dynamic
                            and user-friendly applications.
                            With a focus on creating elegant and interactive websites and applications, I bring creativity and
                            technical expertise to every project.
                            So, let's build something amazing together.
                        </LampContainer>
                    </div>
                </div>
            </BackgroundGradient>
        </div>
    );
};

export default BasicInfo;
