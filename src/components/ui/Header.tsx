"use client";

import Link from "next/link";
import { useState } from "react";
import useAnimationController from "@/lib/animation controller/AnimationController";
import { useLayout } from "@/context/LayoutContext";

export default function Header() {

    const [hovered, setHovered] = useState(false);
    const [border, setBorder] = useState(false);


    const [progress] = useAnimationController({
        type: "easeOut",
        reverseType: "easeIn",
        duration: 300,
        reverse: !hovered,
        endCoords: [1],
        strength: 5,
    });

    const { pageTitle } = useLayout();

    return (
        <header className="absolute top-0 left-0 z-50 font-roobert flex h-16 w-full items-center justify-between px-8">

            <div className="flex items-center gap-4 text-[14px] select-none">

                <Link href="/" className="font-semibold select-none">
                    SKINSTRIC
                </Link>

                <div className="flex items-center text-black opacity-60">
                    <div className="relative flex items-center justify-center border-[1.5px] h-4.25 rounded-[3px] px-2">
                        {
                            pageTitle === "INTRO"
                            ? <div className="absolute bg-white w-13.25 h-5 pointer-events-none" />
                            : pageTitle === "ANALYSIS"
                            ?<div className="absolute bg-white w-[75] h-5 pointer-events-none translate-x-[1px]" style={{transform: `translateX(-1.3px)`,}}/>
                            : null
                        }
                        <span className="relative z-10 font-bold select-none">
                            {pageTitle}
                        </span>

                    </div>
                </div>

            </div>

            <button
                type="button"
                aria-label="Enter code"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onMouseDown={() => setBorder(true)}
                onMouseUp={() => setBorder(false)}
                className="
                    relative
                    overflow-hidden
                    tracking-tight
                    text-[12px]
                    w-26.75
                    h-9
                    cursor-pointer
                    select-none
                "
                style={{
                    backgroundColor: hovered ? "white" : "black",
                    transition: "all 0.3s ease-in-out",
                    border: border ? "1px solid #000" : "1px solid #00000000",
                }}
            >

                {/* White text — exits through the top */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-white"
                    style={{
                        transform: `translateY(${-progress * 100}%)`,
                    }}
                >
                    <span className="font-semibold scale-x-[0.95] scale-y-[1.05] translate-y-px">
                        ENTER CODE
                    </span>
                </div>

                {/* Black text — enters through the bottom */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-black"
                    style={{
                        transform: `translateY(${(1 - progress) * 100}%)`,
                    }}
                >
                    <span className="font-semibold scale-x-[0.95] scale-y-[1.05] translate-y-px">
                        ENTER CODE
                    </span>
                </div>

            </button>
        </header>
    );
}