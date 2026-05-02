import React, { Suspense } from "react";
import Navbar from "@/components/navbar";
import FooterOne from "@/components/footer";
import SkillsWeb from "./SkillsWeb";
import Introduction from "./Introduction";
import GetInTouchForm from "@/components/forms/GetInTouchForm";
import {ScrollReveal} from "@/components/ui/scroll-reveal";
import Projects from "@/features/services/web-development/projects";

const Skeleton = ({height}: { height: string }) => (
    <div className={`animate-pulse bg-muted rounded-3xl w-full ${height}`}/>
);


export default function WebDevelopment() {
    return (
        <div className="container">
            <Navbar/>
            <div className="mx-3 sm:mx-6 md:mx-10">

                {/* Hero Section */}
                <ScrollReveal className="relative w-full h-full">
                    <Introduction/>
                </ScrollReveal>

                <div className="my-10 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <ScrollReveal className="relative w-full h-full">
                    <SkillsWeb/>
                </ScrollReveal>

                <div className="my-10 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <ScrollReveal className="relative w-full h-full">
                    <Suspense fallback={<Skeleton height="h-96"/>}>
                        <Projects/>
                    </Suspense>
                </ScrollReveal>

                <div className="my-10 h-px bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent"/>
                <ScrollReveal className="relative w-full h-full">
                    <section
                        className="mt-8 p-8 md:p-14 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="get-in-touch"
                    >
                        <h2 className="text-center mb-12 text-[clamp(1.75rem,3vw,2.5rem)] font-bold relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                            Get in touch
                        </h2>
                        <GetInTouchForm/>
                    </section>
                </ScrollReveal>
            </div>
            <FooterOne/>
        </div>
    );
}
