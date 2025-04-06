"use client";
import React, {useState, useEffect} from "react";
import {FaChevronUp} from "react-icons/fa6";

import NavBar from "../components/navbar";
import BasicInfo from "@/components/basic-info";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import Playgrounds from "@/components/playgrounds";
import TimeLine from "@/components/timeline";
import FooterOne from "@/components/footer";
import Services from "@/components/services";
import Contact from "@/components/contact";

export default function Home() {
    const [showGoTop, setshowGoTop] = useState(false);

    const handleShowScrollButton = () => {
        const position = window.pageYOffset;

        if (position > 50) {
            return setshowGoTop(true);
        } else if (position < 50) {
            return setshowGoTop(false);
        }
    };
    useEffect(() => {
        window.addEventListener("scroll", handleShowScrollButton);
    });

    return (
        <div>
            <NavBar/>
            <div className="mx-10 ">
                <BasicInfo/>
                <Skills/>
                <Projects/>
                <Playgrounds/>
                <TimeLine/>
                <FooterOne/>
                {/*<Services/>*/}
                {/*<Contact/>*/}
            </div>
            {showGoTop && (
                <button
                    onClick={() => {
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        });
                    }}
                    className="fixed bottom-12 right-5 bg-slate-300 dark:bg-slate-600 p-3 rounded-full"
                >
                    <FaChevronUp/>
                </button>
            )}
        </div>
    );
}
