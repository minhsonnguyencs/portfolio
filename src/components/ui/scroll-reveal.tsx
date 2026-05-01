"use client";
import React, { useRef, useState, useEffect } from "react";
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
    const [fromBelow, setFromBelow] = useState(true);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        try {
            setFromBelow(el.getBoundingClientRect().top >= 0);
        } catch {
            // element detached from DOM between render and effect
        }
    }, [isInView]);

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
