import React from "react";
import * as motion from "motion/react-client";
import dynamic from "next/dynamic";

import NavBar from "@/components/navbar";
import BasicInfo from "@/features/my-portfolio/basic-info";

const Skeleton = ({ height }: { height: string }) => (
    <div className={`animate-pulse bg-muted rounded-3xl w-full ${height}`} />
);

const CarouselSkills = dynamic(
    () => import("@/components/skills"),
    { ssr: false, loading: () => <Skeleton height="h-64" /> }
);

const TimeLine = dynamic(
    () => import("@/features/my-portfolio/timeline"),
    { ssr: false, loading: () => <Skeleton height="h-96" /> }
);

const Playgrounds = dynamic(
    () => import("@/features/my-portfolio/playgrounds"),
    { loading: () => <Skeleton height="h-96" /> }
);

const FooterOne = dynamic(
    () => import("@/components/footer"),
    { loading: () => <Skeleton height="h-32" /> }
);

const ScrollToTopBtn = dynamic(
    () => import("@/components/buttons/ScrollToTopBtn"),
    { ssr: false }
);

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
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <TimeLine/>
                </motion.div>
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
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
