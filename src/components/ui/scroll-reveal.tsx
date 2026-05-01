"use client";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

const variants = {
    hidden: (fromBelow: boolean) => ({
        opacity: 0,
        y: fromBelow ? 60 : -60,
        transition: { duration: 0 },
    }),
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
};

export function ScrollReveal({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: false, margin: "-8% 0px" });

    // Read DOM position during render (client-only, strictMode disabled).
    // When exiting view: top < 0 → element went above → animate from top next time.
    // When below view:   top ≥ 0 → animate from bottom next time.
    const fromBelow = !ref.current || ref.current.getBoundingClientRect().top >= 0;

    return (
        <motion.div
            ref={ref}
            className={className}
            custom={fromBelow}
            variants={variants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
        >
            {children}
        </motion.div>
    );
}
