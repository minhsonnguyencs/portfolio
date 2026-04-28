"use client";
import {useState, useEffect} from "react";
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

    return (
        <div className="relative items-center justify-center align-center ">
            {theme === "light" &&
                <Button
                    className="rounded-full h-[50px]"
                    variant="outline"
                    aria-label="Switch to dark mode"
                    onClick={() => setTheme("dark")}
                >
                    <SparklesCore
                        id="tsparticlesfullpage"
                        background="transparent"
                        minSize={0.6}
                        maxSize={1.4}
                        particleDensity={40}
                        className="absolute w-[40px] h-[40px]"
                        particleColor="#E3B778"
                    />
                    <SunIcon color="orange" aria-hidden="true"/>
                </Button>
            }
            {theme === "dark" &&
                <Button
                    className="rounded-full h-[50px]"
                    variant="outline"
                    aria-label="Switch to light mode"
                    onClick={() => setTheme("light")}
                >
                    <SparklesCore
                        id="tsparticlesfullpage"
                        background="transparent"
                        minSize={0.6}
                        maxSize={1.4}
                        particleDensity={40}
                        className="absolute w-[40px] h-[40px]"
                        particleColor="#FFFFFF"
                    />
                    <MoonIcon aria-hidden="true"/>
                </Button>
            }
        </div>
    )
}
