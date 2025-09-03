import React from "react";
import * as motion from "motion/react-client";

import NavBar from "@/components/navbar";
import BasicInfo from "@/features/my-portfolio/basic-info";

import Playgrounds from "@/features/my-portfolio/playgrounds";
import TimeLine from "@/features/my-portfolio/timeline";
import FooterOne from "@/components/footer";
import ScrollToTopBtn from "@/components/buttons/ScrollToTopBtn";
import CarouselSkills from "@/components/skills";

export default function MyPortfolio() {

    return (
        <div className="relative container">
            <NavBar/>
            <ScrollToTopBtn/>
            <div className="mx-10">
                <BasicInfo/>
                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <CarouselSkills/>
                </motion.div>
                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <TimeLine/>
                </motion.div>
                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <Playgrounds/>
                </motion.div>
                <FooterOne/>
            </div>
        </div>
    );
}
