import React, { Suspense } from "react";
import dynamic from "next/dynamic";

import NavBar from "@/components/navbar";
import BasicInfo from "@/features/my-portfolio/basic-info";
import {ScrollReveal} from "@/components/ui/scroll-reveal";
import GeneralSkills from "./GeneralSkills";

const Skeleton = ({ height }: { height: string }) => (
    <div className={`animate-pulse bg-muted rounded-3xl w-full ${height}`} />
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
            <div className="mx-3 sm:mx-6 md:mx-10">
                <BasicInfo/>
                <ScrollReveal className="relative w-full h-full">
                    <Suspense fallback={<Skeleton height="h-64" />}>
                        <GeneralSkills/>
                    </Suspense>
                </ScrollReveal>
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <ScrollReveal className="relative w-full h-full">
                    <TimeLine/>
                </ScrollReveal>
                <div className="my-8 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <ScrollReveal className="relative w-full h-full">
                    <Playgrounds/>
                </ScrollReveal>
                <FooterOne/>
            </div>
        </div>
    );
}
