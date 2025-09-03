import React from "react";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {Dancing_Script} from "next/font/google";
import * as motion from "motion/react-client";

const DanScript = Dancing_Script({
    subsets: ["latin"],
    variable: "--font-dancing-script",
    display: "swap"
});

const Playgrounds = () => {
    return (
        <div id="playgrounds"
             className="mt-16 py-8 flex flex-col select-none border-2 border-transparent shadow-2xl bg-white dark:bg-neutral-950 rounded-3xl">
            <h2 className="text-center mb-[50px] text-[2.5rem] relative after:content-[''] after:absolute after:-bottom-[10px] after:left-2/4 after:-translate-x-1/2 after:w-[80px] after:h-[4px] after:bg-[var(--primary)] after:rounded-[2px]">
                Playgrounds</h2>
            <div className="grid grid-cols-2 p-4 w-full h-[10rem] sm:h-[15rem] md:h-[20rem] xl:h-[25rem]">
                <div className="relative w-full h-full ">
                    <div
                        className="bg-[url('/images/photography.jpeg')] bg-cover bg-center w-full h-full text-sky-100 text-center rounded-md"
                    >
                        <div
                            className={`${DanScript.className} pt-3 sm:pt-5 md:pt-7 xl:pt-9 font-bold text-md sm:text-4xl md:text-6xl xl:text-8xl`}>Photography
                        </div>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button
                                    className="h-6 md:h-10 xl:h-12 mt-2 px-2 sm:mt-6 sm:px-6 md:mt-8 md:px-8 2xl:mt-10 2xl:px-10 text-xs sm:text-xs md:text-base xl:text-lg font-medium py-2w-fit mx-auto text-black bg-white rounded-md border border-transparent hover:-translate-y-1 transform transition duration-200 hover:shadow-lg shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
                                    Explore
                                </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-white dark:bg-slate-950">
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Coming soon.</AlertDialogTitle>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Close</AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
                <div className="relative w-full h-full ">
                    <div
                        className="bg-[url('/images/music.jpg')] bg-cover bg-center w-full h-full text-sky-100 text-center rounded-md"
                    >
                        <div
                            className={`${DanScript.className} pt-3 sm:pt-5 md:pt-7 xl:pt-9 font-bold text-md sm:text-4xl md:text-6xl xl:text-8xl`}>Music
                        </div>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <button
                                    className="h-6 md:h-10 xl:h-12 mt-2 px-2 sm:mt-6 sm:px-6 md:mt-8 md:px-8 2xl:mt-10 2xl:px-10 text-xs sm:text-xs md:text-base xl:text-lg font-medium py-2w-fit mx-auto text-black bg-white  rounded-md border border-transparent  hover:-translate-y-1 transform transition duration-200 hover:shadow-lg shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]">
                                    Explore
                                </button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-white dark:bg-slate-950">
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Coming soon.</AlertDialogTitle>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Close</AlertDialogCancel>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Playgrounds;
