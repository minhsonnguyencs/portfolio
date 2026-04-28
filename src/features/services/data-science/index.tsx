import React from "react";
import Image from 'next/image';
import * as motion from "motion/react-client";
import { FaCheck, FaMobileAlt, FaSearch, FaRobot, FaBrain, FaChartPie } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa6";

import Navbar from "@/components/navbar";
import FooterOne from "@/components/footer";
import { SkillsData } from "@/components/skills";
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
                    <section
                        className="mt-16 p-12 border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-900 rounded-3xl"
                        id="services">
                        <div className="container">
                            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--brand-blue)] after:rounded-[2px]">My
                                Services</h2>
                            <div className="grid grid-cols-2 gap-[30px]">
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaChartLine />
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Data Analysis & Visualization
                                    </h3>
                                    <p>Transform raw data into meaningful insights through advanced analytics and
                                        compelling visualizations that tell your data's story.
                                    </p>
                                    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Exploratory Data Analysis (EDA)</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Interactive Dashboard Creation</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Statistical Analysis & Reporting</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Trend Identification</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> KPI Development & Monitoring</li>
                                    </ul>
                                    {/*<div className="service-cta">*/}
                                    {/*    <a href="#contact" className="btn">Learn More</a>*/}
                                    {/*</div>*/}
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaRobot />
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Machine Learning Solutions
                                    </h3>
                                    <p>Develop predictive models and intelligent systems that learn from your data to
                                        automate decisions and uncover hidden patterns.
                                    </p>
                                    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Predictive Modeling</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Classification & Regression</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Natural Language Processing (NLP)</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Recommendation Systems</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Model Deployment & Integration</li>
                                    </ul>
                                    {/*<div className="service-cta">*/}
                                    {/*    <a href="#contact" className="btn">Learn More</a>*/}
                                    {/*</div>*/}
                                </div>

                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaMobileAlt/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Data Engineering</h3>
                                    <p>Build robust data pipelines and infrastructure to collect, store, and process
                                        large volumes of data efficiently and reliably.</p>
                                    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> ETL Pipeline Development</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Data Warehouse Design</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Big Data Solutions</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Cloud Data Infrastructure</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Data Quality Assurance</li>
                                    </ul>
                                    {/*<div className="service-cta">*/}
                                    {/*    <a href="#contact" className="btn">Learn More</a>*/}
                                    {/*</div>*/}
                                </div>
                                <div
                                    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">
                                    <div className="flex justify-center text-[3rem] mb-[20px]">
                                        <FaSearch/>
                                    </div>
                                    <h3 className="text-[1.5rem] mb-[15px]">Business Intelligence</h3>
                                    <p>Turn your data into actionable business insights with customized BI solutions
                                        that support strategic decision-making.</p>
                                    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> KPI Dashboard Development</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Automated Reporting Systems</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Data-Driven Strategy Development</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Competitive Analysis</li>
                                        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Performance Metrics Design</li>
                                    </ul>
                                    {/*<div className="service-cta">*/}
                                    {/*    <a href="#contact" className="btn">Learn More</a>*/}
                                    {/*</div>*/}
                                </div>
                                {/*<div*/}
                                {/*    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">*/}
                                {/*    <div className="flex justify-center text-[3rem] mb-[20px]">*/}
                                {/*        <FaBrain />*/}
                                {/*    </div>*/}
                                {/*    <h3 className="text-[1.5rem] mb-[15px]">Deep Learning & AI</h3>*/}
                                {/*    <p>Implement cutting-edge AI solutions using deep learning techniques for complex*/}
                                {/*        pattern recognition and prediction tasks.</p>*/}
                                {/*    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Neural Network Development</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Computer Vision Solutions</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Speech & Text Recognition</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Anomaly Detection Systems</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> AI Model Optimization</li>*/}
                                {/*    </ul>*/}
                                {/*    <div className="service-cta">*/}
                                {/*        <a href="#contact" className="btn">Learn More</a>*/}
                                {/*    </div>*/}
                                {/*</div>*/}
                                {/*<div*/}
                                {/*    className="bg-white dark:bg-neutral-800 p-[30px] rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:-translate-y-[10px] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center">*/}
                                {/*    <div className="flex justify-center text-[3rem] mb-[20px]">*/}
                                {/*        <FaChartPie />*/}
                                {/*    </div>*/}
                                {/*    <h3 className="text-[1.5rem] mb-[15px]">Data Strategy & Consulting</h3>*/}
                                {/*    <p>Develop comprehensive data strategies and roadmaps to maximize the value of your data assets and analytics capabilities.</p>*/}
                                {/*    <ul className="list-none mb-[25px] justify-self-center gap-8 my-8">*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Data Maturity Assessment</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Analytics Roadmap Development</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Data Governance Framework</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Team Training & Mentoring</li>*/}
                                {/*        <li className="mb-[10px] flex items-center gap-8"><FaCheck /> Implementation Planning</li>*/}
                                {/*    </ul>*/}
                                {/*    <div className="service-cta">*/}
                                {/*        <a href="#contact" className="btn">Learn More</a>*/}
                                {/*    </div>*/}
                                {/*</div>*/}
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