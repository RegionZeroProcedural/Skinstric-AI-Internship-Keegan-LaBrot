"use client";

import { useAnalysis } from "@/context/AnalysisContext";
import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";
import { useLayout } from "@/context/LayoutContext";
import DottedBorderBox from "@/components/ui/DottedBorderBox";
import useAnimationController from "@/lib/animation controller/AnimationController";
import TestDiamond from "@/components/ui/TestDiamond";
import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import { useRouter } from "next/navigation";
import DemographicCard from "@/components/ui/DemographicCard";
import DemographicsPanel from "@/components/ui/DemographicsPanel";
import type { HoverState } from "@/types/Diamond";
import DetailsPanel from "@/components/ui/DetailsPanel";

type AnalysisPhase = "ANALYSIS" | "DEMOGRAPHICS" | "SUMMARY";

type DemographicCategory = "RACE" | "AGE" | "SEX";

interface PendingExit {
    action: () => void;
    leavePage: boolean;
}

// A stationary mask clips the translated content without changing its layout.
function TextReveal({
    offset,
    children,
}: {
    offset: number;
    children: ReactNode;
}) {
    return (
        <span className="block overflow-hidden">
            <span
                className="block"
                style={{ transform: `translateY(${offset}%)` }}
            >
                {children}
            </span>
        </span>
    );
}

// A block-level version is used for compound UI that contains its own layout.
function ContentReveal({
    offset,
    children,
}: {
    offset: number;
    children: ReactNode;
}) {
    return (
        <div className="overflow-hidden">
            <div style={{ transform: `translateY(${offset}%)` }}>
                {children}
            </div>
        </div>
    );
}

export default function AnalysisPage() {
    const [selectedCard, setSelectedCard] =
        useState<DemographicCategory>("RACE");

    const { analysisData } = useAnalysis();
    const { setPageTitle } = useLayout();
    const router = useRouter();

    const [hovered, setHovered] = useState<HoverState>(null);
    const [phase, setPhase] = useState<AnalysisPhase>("ANALYSIS");

    // The same normalized reveal drives every text mask on this page.
    // Only one transition may be pending, including rapid double clicks.
    const [textVisible, setTextVisible] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const pendingExitRef = useRef<PendingExit | null>(null);
    const leavingPageRef = useRef(false);

    const [routeAnim] = useAnimationController({
        type: "easeOut",
        reverseType: "easeIn",
        duration: 800,
        reverse: !textVisible,
        endCoords: [1],
        strength: 5,
    });

    const textOffset =
        (1 - Math.min(1, Math.max(0, routeAnim))) * 110;

    const runAfterTextExit = useCallback(
        (action: () => void, leavePage = false) => {
            if (pendingExitRef.current || leavingPageRef.current) {
                return false;
            }

            pendingExitRef.current = { action, leavePage };
            setIsExiting(true);
            setTextVisible(false);

            return true;
        },
        [],
    );

    // Reveal the page after its first frame so the entrance animation can run.
    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (!pendingExitRef.current && !leavingPageRef.current) {
                setTextVisible(true);
            }
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    // Wait for the outgoing text to finish before changing phase or route.
    useEffect(() => {
        const pending = pendingExitRef.current;
        if (!pending) return;
        if (textVisible) return;
        if (routeAnim > 0.001) return;

        pendingExitRef.current = null;

        if (pending.leavePage) {
            leavingPageRef.current = true;
            // Keep the outgoing text hidden until the route actually unmounts.
        } else {
            // The next phase and its entrance are committed together.
            setIsExiting(false);
            setTextVisible(true);
        }

        pending.action();
    }, [routeAnim, textVisible, isExiting]);

    useEffect(() => {
        setPageTitle("ANALYSIS");
    }, [setPageTitle]);

    const [degrees] = useAnimationController({
        type: "continuous",
        speed: 2,
    });

    const demographicScores = {
        RACE: analysisData?.race,
        AGE: analysisData?.age,
        SEX: analysisData?.gender,
    };

    const [selectedDetails, setSelectedDetails] = useState<
        Partial<Record<DemographicCategory, string>>
    >({});

    function getSelectedDetail(category: DemographicCategory) {
        const scores = demographicScores[category];
        const override = selectedDetails[category];

        if (override !== undefined && scores?.[override] !== undefined) {
            return override;
        }

        return Object.entries(scores ?? {}).sort(
            ([, a], [, b]) => b - a,
        )[0]?.[0];
    }

    const selectedScores = demographicScores[selectedCard];
    const selectedDetail = getSelectedDetail(selectedCard);

    const selectedPrediction =
        selectedDetail?.toUpperCase() ?? "UNKNOWN";

    const selectedPercentage = Math.round(
        100 *
            (selectedDetail !== undefined
                ? selectedScores?.[selectedDetail] ?? 0
                : 0),
    );

    function handleDetailSelection(label: string) {
        setSelectedDetails(previous => ({
            ...previous,
            [selectedCard]: label,
        }));
    }

    function handleDemographics() {
        if (isExiting) return;

        setHovered(null);
        runAfterTextExit(() => setPhase("DEMOGRAPHICS"));
    }

    function handleBackToTesting() {
        if (isExiting) return;

        setHovered(null);
        runAfterTextExit(() => router.push("/testing"), true);
    }

    switch (phase) {
        case "ANALYSIS":
            return (
                <main
                    className="relative min-h-dvh w-full grid place-items-center font-roobert overflow-hidden select-none"
                    aria-busy={isExiting}
                    inert={isExiting}
                >
                    {/* Page description */}
                    <div className="absolute left-8 top-20 z-20 text-[14px] tracking-tight">
                        <TextReveal offset={textOffset}>
                            <span className="block font-semibold">
                                A.I. ANALYSIS
                            </span>
                        </TextReveal>

                        <TextReveal offset={textOffset}>
                            <span className="block font-normal">
                                A.I. HAS ESTIMATED THE FOLLOWING.
                            </span>
                        </TextReveal>

                        <TextReveal offset={textOffset}>
                            <span className="block font-normal">
                                FIX ESTIMATED INFORMATION IF NEEDED.
                            </span>
                        </TextReveal>
                    </div>

                    {analysisData ? (
                        <div className="absolute inset-0 grid place-items-center pointer-events-none">
                            {/* Analysis category grid */}
                            <div
                                className="
                                    col-start-1 row-start-1
                                    grid grid-cols-2 grid-rows-2
                                    size-[min(35dvh,65dvw)]
                                    gap-2 z-10 rotate-45
                                    pointer-events-auto
                                "
                            >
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
                                        onClick={
                                            text === "DEMOGRAPHICS"
                                                ? handleDemographics
                                                : undefined
                                        }
                                    >
                                        <span className="-rotate-45">
                                            <TextReveal offset={textOffset}>
                                                {text}
                                            </TextReveal>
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
                        <div>
                            <TextReveal offset={textOffset}>
                                NO ANALYSIS DATA AVAILABLE
                            </TextReveal>
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="absolute inset-0 z-30 pointer-events-none">
                        <div className="pointer-events-auto">
                            <DiscoverDiamond
                                hovered={hovered}
                                setHovered={setHovered}
                                useDottedBorderBox={false}
                                text="BACK"
                                onClick={handleBackToTesting}
                            />

                            {analysisData && (
                                <TestDiamond
                                    hovered={hovered}
                                    setHovered={setHovered}
                                    useDottedBorderBox={false}
                                    text="GET SUMMARY"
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

        case "DEMOGRAPHICS":
            return (
                <main
                    className="relative min-h-dvh w-full grid place-items-center font-roobert overflow-hidden select-none"
                    aria-busy={isExiting}
                    inert={isExiting}
                >
                    {/* Page description */}
                    <div className="absolute left-8 top-20 z-20 text-[14px] tracking-tight">
                        <TextReveal offset={textOffset}>
                            <span className="block font-semibold">
                                A.I. ANALYSIS
                            </span>
                        </TextReveal>

                        <TextReveal offset={textOffset}>
                            <span className="block font-normal text-[52px] translate-x-[-4px]">
                                DEMOGRAPHICS
                            </span>
                        </TextReveal>

                        <TextReveal offset={textOffset}>
                            <span className="block font-normal text-[15px] translate-x-[-1px]">
                                PREDICTED RACE &amp; AGE
                            </span>
                        </TextReveal>

                        <div className="mb-20" />

                        {/* The cards and their detail panels enter and exit together. */}
                        <ContentReveal offset={textOffset}>
                            <div className="relative flex flex-row gap-4">
                                <div className="flex flex-col gap-2">
                                    {(
                                        ["RACE", "AGE", "SEX"] as const
                                    ).map(category => (
                                        <DemographicCard
                                            key={category}
                                            topText={
                                                getSelectedDetail(category)?.toUpperCase() ??
                                                "UNKNOWN"
                                            }
                                            bottomText={category}
                                            selected={selectedCard === category}
                                            onClick={() =>
                                                setSelectedCard(category)
                                            }
                                        />
                                    ))}
                                </div>

                                <DemographicsPanel
                                    selectedPrediction={selectedPrediction}
                                    selectedPercentage={selectedPercentage}
                                />

                                <DetailsPanel
                                    category={selectedCard}
                                    scores={selectedScores}
                                    selectedDetail={selectedDetail}
                                    onSelect={handleDetailSelection}
                                />
                            </div>
                        </ContentReveal>
                    </div>
                </main>
            );
    }

    return null;
}
