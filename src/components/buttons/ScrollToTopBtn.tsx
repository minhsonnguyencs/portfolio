"use client";
import React, {useEffect, useState} from "react";
import {FaChevronUp} from "react-icons/fa6";

export default function ScrollToTopBtn() {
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
        return () => window.removeEventListener("scroll", handleShowScrollButton);
    }, []);
    return (
        <>
            {showGoTop && (
                <button
                    onClick={() => {
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth",
                        });
                    }}
                    className="fixed bottom-6 right-4 sm:bottom-10 sm:right-6 md:bottom-12 md:right-8 bg-slate-300 dark:bg-slate-600 p-2 sm:p-2.5 md:p-3 rounded-full z-50"
                >
                    <FaChevronUp className="w-4 h-4 sm:w-5 sm:h-5 md:w-7 md:h-7"/>
                </button>
            )}
        </>
    )
}