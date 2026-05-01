import React from "react";
import Image from 'next/image';
import * as motion from "motion/react-client";

import Navbar from "@/components/navbar";
import FooterOne from "@/components/footer";
import SkillsData from "./SkillsData";
import GetInTouchForm from "@/components/forms/GetInTouchForm";

export default function DataScience() {
    return (
        <div className="container">
            <Navbar/>
            <div className="mx-10">
                {/*Hero Section*/}
                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <section
                        className="mt-36 p-12 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="home">
                        <div>
                            <div>
                                <div className="text-center">
                                    <h1 className="text-[3.5rem] mb-[20px]">Transforming Data into Actionable Insights</h1>
                                    <p className="text-[1.2rem] mb-[30px]">"Specializing in machine learning, statistical analysis, and data visualization to solve complex business problems."</p>
                                    {/*<a href="#contact" className={styles.btn}>Get In Touch</a>*/}
                                </div>
                                <div className="flex justify-center mt-8">
                                    <div
                                    >
                                        <Image src="/images/icon.png" alt="Web Developer Portfolio Image" width={300}
                                               height={300}></Image>
                                        {/*<span>Web Developer Portfolio Image</span>*/}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </motion.div>

                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <SkillsData/>
                </motion.div>

                <motion.div
                    initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                    className="relative w-full h-full"
                >
                    <section
                        className="mt-16 mx-48 p-8 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="get-in-touch">
                        <div className="container">
                            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">
                                Get in touch
                            </h2>
                            <GetInTouchForm />
                        </div>
                    </section>
                </motion.div>
            </div>
            <FooterOne/>
        </div>
    )
}