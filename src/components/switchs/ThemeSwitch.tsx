"use client";
import {useEffect, useState} from "react";
import {useTheme} from "next-themes";
import {MoonIcon, SunIcon} from "lucide-react";

import {Button} from "@/components/ui/button";
import {SparklesCore} from "@/components/ui/sparkles";

export default function Component() {
    const {theme, setTheme} = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);
    if (!mounted) return null;

    const isDark = theme === "dark";

    return (
        <div className="relative items-center justify-center align-center">
            <Button
                className="rounded-full h-[50px]"
                variant="outline"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={() => setTheme(isDark ? "light" : "dark")}
            >
                <SparklesCore
                    key={isDark ? "dark" : "light"}
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={300}
                    className="absolute w-[40px] h-[40px]"
                    particleColor={isDark ? "#FFFFFF" : "#E3B778"}
                />
                {isDark
                    ? <MoonIcon aria-hidden="true"/>
                    : <SunIcon color="orange" aria-hidden="true"/>
                }
            </Button>
        </div>
    );
}
