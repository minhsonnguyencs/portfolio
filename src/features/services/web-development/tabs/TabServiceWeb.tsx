"use client";
import {useState} from "react"
import {AnimatePresence, motion} from "framer-motion"

import Navbar from "@/components/navbar";
import {GooeyFilter} from "@/components/ui/gooey-filter"
import {useScreenSize} from "@/components/hooks/use-screen-size"

import WDGeneralInfoForm from "@/components/forms/WDGeneralInfoForm";
import FocusCards from "@/features/services/web-development/cards/FocusCard";

import {IWDGeneralInfoFormData} from "@/features/my-portfolio/interfaces";

export default function TabServiceWeb() {
    const [activeTab, setActiveTab] = useState(0)
    const [isGooeyEnabled, setIsGooeyEnabled] = useState(true)
    const screenSize = useScreenSize()
    const [formData, setFormdata] = useState<IWDGeneralInfoFormData>({
        name: "",
        type: "",
        description: "",
        theme: "",
        userEmail: "",
        userPhone: "",
        userBio: "",
    })

    const handleNextTab = () => {
        setActiveTab(activeTab + 1);
    }

    const handleSetFormData = (data: IWDGeneralInfoFormData) => {
        setFormdata({...formData, ...data})
    }

    const TAB_CONTENT = [
        {
            title: "General Information",
            content: <WDGeneralInfoForm formData={formData} handleSetFormData={handleSetFormData}
                                        handleNextTab={handleNextTab}/>
        },
        {
            title: "Choose a theme",
            content: <FocusCards/>
        },
        {
            title: "Leave a message",
            content:
                <div>
                    <p className="dark:text-neutral-800 text-neutral-200 text-xs md:text-sm font-normal mb-4">
                        Test content
                    </p>
                </div>
        },
    ]

    return (
        <div>
            <div
                className="relative w-full h-full min-h-[700px] flex justify-center p-8 font-calendas md:text-base text-xs sm:text-sm">
                <GooeyFilter
                    id="gooey-filter"
                    strength={screenSize.lessThan("md") ? 8 : 15}
                />

                <div className="w-11/12 md:w-4/5 relative border-white dark:border-dark">
                    <div
                        className="absolute inset-0 border-white dark:border-dark"
                        style={{filter: isGooeyEnabled ? "url(#gooey-filter)" : "none"}}
                    >
                        <div className="flex w-full ">
                            {TAB_CONTENT.map((_, index) => (
                                <div key={index} className="relative flex-1 h-8 md:h-12">
                                    {activeTab === index && (
                                        <motion.div
                                            layoutId="active-tab"
                                            className="absolute inset-0 bg-neutral-50 dark:bg-neutral-800 border-white dark:border-dark "
                                            transition={{
                                                type: "spring",
                                                bounce: 0.0,
                                                duration: 0.4,
                                            }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                        {/* Content panel */}
                        <div
                            className="w-full bg-neutral-50 dark:bg-neutral-800 overflow-hidden text-muted-foreground border-white dark:border-dark">
                            <AnimatePresence mode="popLayout">
                                <motion.div
                                    key={activeTab}
                                    initial={{
                                        opacity: 0,
                                        y: 50,
                                        filter: "blur(10px)",
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        filter: "blur(0px)",
                                    }}
                                    exit={{
                                        opacity: 0,
                                        y: -50,
                                        filter: "blur(10px)",
                                    }}
                                    transition={{
                                        duration: 0.2,
                                        ease: "easeOut",
                                    }}
                                    className="p-8 md:p-12"
                                >
                                    <div className="space-y-2 mt-4 sm:mt-4 md:mt-4">
                                        <ul className="">
                                            {TAB_CONTENT[activeTab].content}
                                        </ul>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Interactive text overlay, no filter */}
                    <div className="relative flex w-full ">
                        {TAB_CONTENT.map((tab, index) => (
                            <button
                                key={index}
                                onClick={() => setActiveTab(index)}
                                className="flex-1 h-8 md:h-12"
                            >
                                  <span className={` w-full h-full flex items-center justify-center
                                    ${activeTab === index ? "text-black dark:text-white" : "text-muted-foreground"}`}
                                  >
                                    {tab.title}
                                  </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}