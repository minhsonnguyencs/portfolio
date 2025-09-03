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
    });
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
                    className="fixed bottom-12 right-5 bg-slate-300 dark:bg-slate-600 p-3 rounded-full z-50"
                >
                    <FaChevronUp size="2rem"/>
                </button>
            )}
        </>
    )
}