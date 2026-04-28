import React from "react";
import Image from 'next/image';
import * as motion from "motion/react-client";
import {FaLaptopCode, FaPaintBrush, FaMobileAlt, FaShoppingCart, FaSearch, FaTools} from "react-icons/fa";
import Navbar from "@/components/navbar";
import FooterOne from "@/components/footer";
import {SkillsWeb} from "../../../components/skills";
import GetInTouchForm from "@/components/forms/GetInTouchForm";
import styles from "./web.module.css";

export default function WebDevelopment() {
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
                                    <h1 className="text-[3.5rem] mb-[20px]">Designing High-Converting Websites That Turn
                                        Visitors into Customers.</h1>
                                    <p className="text-[1.2rem] mb-[30px]">"Building high-performance websites that
                                        strengthen your brand and accelerate online growth."</p>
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
                    <section
                        className="mt-16 p-12 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="services">
                        <div className="container">
                            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">My
                                Services</h2>
                            <div className="grid grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))] gap-[30px]">
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaLaptopCode/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Web Development</h3>
                                    <p>Custom website development tailored to your specific business needs using the
                                        latest
                                        technologies.</p>
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaPaintBrush/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Web Design</h3>
                                    <p>Beautiful, intuitive designs that enhance user experience and reflect your brand
                                        identity.</p>
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaMobileAlt/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Responsive Design</h3>
                                    <p>Websites that look great and function perfectly on all devices, from desktops to
                                        smartphones.</p>
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaShoppingCart/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">E-Commerce Solutions</h3>
                                    <p>Complete online store development with secure payment processing and inventory
                                        management.</p>
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaSearch/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">SEO Optimization</h3>
                                    <p>Search engine optimization to help your website rank higher and attract more
                                        visitors.</p>
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaTools/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Website Maintenance</h3>
                                    <p>Ongoing support and maintenance to keep your website secure, updated, and running
                                        smoothly.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </motion.div>

                <section>
                    <div
                        className="mt-16 p-12 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="services"
                    >
                        <motion.div
                            initial={{opacity: 0, y: 0, transition: {duration: 0}}}
                            whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}
                            className="relative w-full h-full"
                        >
                            <SkillsWeb />
                        </motion.div>
                    </div>
                </section>

                {/*<motion.div*/}
                {/*    initial={{opacity: 0, y: 0, transition: {duration: 0}}}*/}
                {/*    whileInView={{opacity: 1, y: [50, 0], transition: {duration: 0.5, ease: "easeInOut"}}}*/}
                {/*    className="relative w-full h-full"*/}
                {/*>*/}
                {/*    /!*Testimonials Section *!/*/}
                {/*    <section*/}
                {/*        className="mt-16 p-12 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"*/}
                {/*        id="testimonials">*/}
                {/*        <div className="container">*/}
                {/*            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">Client*/}
                {/*                Feedback</h2>*/}
                {/*            <div className="grid grid-cols-[repeat(auto-fit,_minmax(300px,_1fr))] gap-[30px]">*/}
                {/*                <div className="p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)]">*/}
                {/*                    <div className="italic mb-[20px]">*/}
                {/*                        "Working with Son was an absolute pleasure. He took our vision and turned it into a website that exceeded our expectations. The design is sleek and modern, and the functionality is awesome. We couldn't be happier with the end result."*/}
                {/*                    </div>*/}
                {/*                    <div className="flex items-center">*/}
                {/*                        <div*/}
                {/*                            className="w-[50px] h-[50px] rounded-[50%] mr-[15px] flex items-center justify-center font-bold bg-blue-500">JD*/}
                {/*                        </div>*/}
                {/*                        <div>*/}
                {/*                            <h4>Hoan Nguyen</h4>*/}
                {/*                            <p>Founder of Trading Tool App</p>*/}
                {/*                        </div>*/}
                {/*                    </div>*/}
                {/*                </div>*/}
                {/*                <div className="p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)]">*/}
                {/*                    <div className="italic mb-[20px]">*/}
                {/*                        "The website DevCraft created for our restaurant has received countless compliments.*/}
                {/*                        The reservation system is seamless, and the design perfectly captures our brand."*/}
                {/*                    </div>*/}
                {/*                    <div className="flex items-center">*/}
                {/*                        <div*/}
                {/*                            className="w-[50px] h-[50px] rounded-[50%] mr-[15px] flex items-center justify-center  font-bold bg-blue-500">SR*/}
                {/*                        </div>*/}
                {/*                        <div>*/}
                {/*                            <h4>Sarah Reynolds</h4>*/}
                {/*                            <p>Owner, Bella Cucina</p>*/}
                {/*                        </div>*/}
                {/*                    </div>*/}
                {/*                </div>*/}
                {/*                <div className="p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)]">*/}
                {/*                    <div className="italic mb-[20px]">*/}
                {/*                        "DevCraft transformed our outdated website into a modern, user-friendly platform.*/}
                {/*                        Their attention to detail and technical expertise were impressive throughout the*/}
                {/*                        project."*/}
                {/*                    </div>*/}
                {/*                    <div className="flex items-center">*/}
                {/*                        <div*/}
                {/*                            className="w-[50px] h-[50px] rounded-full mr-[15px] flex items-center justify-center font-bold bg-blue-500">MJ*/}
                {/*                        </div>*/}
                {/*                        <div>*/}
                {/*                            <h4>Michael Johnson</h4>*/}
                {/*                            <p>Marketing Director, Innovate Co.</p>*/}
                {/*                        </div>*/}
                {/*                    </div>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </section>*/}
                {/*</motion.div>*/}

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
                            <GetInTouchForm/>
                        </div>
                    </section>
                </motion.div>
            </div>
            <FooterOne/>
        </div>
    )
}