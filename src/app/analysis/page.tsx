"use client";

import { useAnalysis } from "@/context/AnalysisContext";
import { useEffect, useState } from "react";
import { useLayout } from "@/context/LayoutContext";
import DottedBorderBox from "@/components/ui/DottedBorderBox";
import useAnimationController from "@/lib/animation controller/AnimationController";
import TestDiamond from "@/components/ui/TestDiamond";
import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import { useRouter } from "next/navigation";

import type { HoverState } from "@/types/Diamond";

type AnalysisPhase =
    | "ANALYSIS"
    | "DEMOGRAPHICS"
    | "SUMMARY";

export default function AnalysisPage() {
    const { analysisData } = useAnalysis();
    const { setPageTitle } = useLayout();
    const router = useRouter();
    
    const [hovered, setHovered] = useState<HoverState>(null);
    
    useEffect(() => {
        setPageTitle("ANALYSIS");
    }, [setPageTitle]);
    const [phase, setPhase] = useState<AnalysisPhase>('ANALYSIS')
    
    const [degrees] = useAnimationController({
        type: "continuous",
        speed: 2,
    });

    function handleDemographics() {
        setHovered(null);
        setPhase("DEMOGRAPHICS");
    }

    switch (phase) {
        case 'ANALYSIS':
            return (
                <main className="relative min-h-dvh w-full grid place-items-center font-roobert overflow-hidden select-none">

                    {/* Page description */}
                    <div className="absolute left-8 top-20 z-20 text-[14px] tracking-tight">
                        <div className="font-semibold">
                            A.I. ANALYSIS
                        </div>

                        <div className="font-normal">
                            A.I. HAS ESTIMATED THE FOLLOWING.
                        </div>

                        <div className="font-normal">
                            FIX ESTIMATED INFORMATION IF NEEDED.
                        </div>
                    </div>

                    {analysisData ? (
                        <div className="absolute inset-0 grid place-items-center pointer-events-none">

                            {/* Analysis category grid */}
                            <div className="
                                col-start-1 row-start-1
                                grid grid-cols-2 grid-rows-2
                                size-[min(35dvh,65dvw)]
                                gap-2 z-10 rotate-45
                                pointer-events-auto
                            ">
                                {[
                                    { text: "DEMOGRAPHICS" },
                                    { text: "COSMETIC\nCONCERNS" },
                                    { text: "SKIN TYPE\nDETAILS" },
                                    { text: "WEATHER" },
                                ].map(({ text }) => (
                                    <button
                                        key={text}
                                        type="button"
                                        className="
                                            bg-gray-100
                                            w-full h-full
                                            flex items-center justify-center
                                            text-center
                                            whitespace-pre-line
                                            text-[14px]
                                            font-semibold
                                            cursor-pointer
                                            hover:bg-gray-200
                                            transition-colors
                                        "
                                        onClick={text === "DEMOGRAPHICS" ? handleDemographics : undefined}
                                    >
                                        <span className="-rotate-45">
                                            {text}
                                        </span>
                                    </button>
                                ))}
                            </div>

                            {/* Rotating dotted diamonds */}
                            {[
                                { speed: 1.1, opacity: 0.5, scale: 0.9 },
                                { speed: 1.25, opacity: 0.25, scale: 0.95 },
                                { speed: 1.4, opacity: 0.1, scale: 1 },
                            ].map(({ speed, opacity, scale }) => (
                                <DottedBorderBox
                                    key={speed}
                                    className="col-start-1 row-start-1 size-[65dvh] pointer-events-none"
                                    spacing={8}
                                    dotSize={2.5}
                                    color="#000"
                                    radius={0}
                                    scale={scale}
                                    style={{
                                        opacity,
                                        rotate: `${45 + degrees * speed}deg`,
                                    }}
                                />
                            ))}

                        </div>
                    ) : (
                        <div>NO ANALYSIS DATA AVAILABLE</div>
                    )}

                    {/* Navigation */}
                    <div className="absolute inset-0 z-30 pointer-events-none">
                        <div className="pointer-events-auto">
                            <DiscoverDiamond
                                hovered={hovered}
                                setHovered={setHovered}
                                useDottedBorderBox={false}
                                text='BACK'
                                onClick={() => {
                                    setHovered(null);
                                    router.push("/testing");
                                }}
                            />

                            {analysisData && (
                                <TestDiamond
                                    hovered={hovered}
                                    setHovered={setHovered}
                                    useDottedBorderBox={false}
                                    text='GET SUMMARY'
                                    onClick={() => {
                                        setHovered(null);
                                        // Next analysis action
                                    }}
                                />
                            )}
                        </div>
                    </div>

                </main>
            );
        case 'DEMOGRAPHICS' :
            return (
                <>
                </>
            )
    }
}