import React from "react";
import Link from "next/link";
import {ArrowLeft, Camera} from "lucide-react";

const Photography = () => {
    return (
        <div
            className="min-h-screen bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-800 flex flex-col items-center justify-center px-6 text-white">
            <div className="text-center max-w-lg">
                <div className="flex justify-center mb-8">
                    <Camera className="w-16 h-16 text-neutral-400"/>
                </div>
                <h1 className="text-4xl font-bold mb-4 tracking-tight">Photography</h1>
                <p className="text-neutral-400 text-lg mb-8 leading-relaxed">
                    A curated gallery of moments captured through the lens. This section is currently being built —
                    check back soon.
                </p>
                <Link
                    href="/#playgrounds"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-neutral-700 text-neutral-300 hover:border-neutral-400 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <ArrowLeft className="w-4 h-4"/>
                    Back to Playgrounds
                </Link>
            </div>
        </div>
    );
};

export default Photography;
