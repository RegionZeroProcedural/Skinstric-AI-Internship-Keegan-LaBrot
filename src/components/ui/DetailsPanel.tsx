"use client";

import { useState } from "react";
import useAnimationController from "@/lib/animation controller/AnimationController";

interface DetailsPanelProps {
    category: string;
    scores?: Record<string, number>;
    selectedDetail?: string;
    onSelect: (label: string) => void;
}

interface DetailsRowProps {
    label: string;
    confidence: number;
    selected: boolean;
    onClick: () => void;
}

function DetailsRow({
    label,
    confidence,
    selected,
    onClick,
}: DetailsRowProps) {
    const [hovered, setHovered] = useState(false);

    // Hover animation
    const [hoverOpacity] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !hovered || selected,
        endCoords: [0.08],
        strength: 4,
    });

    // Selection animation
    const [selectionProgress] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !selected,
        endCoords: [1],
        strength: 4,
    });

    const backgroundOpacity =
        selectionProgress +
        hoverOpacity * (1 - selectionProgress);

    // Interpolate text from dark gray to white.
    const red = 31 + (255 - 31) * selectionProgress;
    const green = 41 + (255 - 41) * selectionProgress;
    const blue = 55 + (255 - 55) * selectionProgress;

    return (
        <button
            type="button"
            aria-pressed={selected}
            className="
                flex flex-row justify-between
                items-center px-4 py-3
                text-[14px] cursor-pointer
                w-full text-left
            "
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={onClick}
            style={{
                backgroundColor: `rgba(15, 15, 15, ${backgroundOpacity})`,
                color: `rgb(${red}, ${green}, ${blue})`,
            }}
        >
            <div className="flex items-center gap-3">

                {/* Diamond indicator */}
                <div className="
                    size-[8px] rotate-45
                    border border-current
                    grid place-items-center
                    shrink-0
                ">
                    <div
                        className="size-[4px] bg-current"
                        style={{
                            opacity: selectionProgress,
                            scale: selectionProgress,
                        }}
                    />
                </div>

                <span className="capitalize">
                    {label}
                </span>
            </div>

            <div>
                {Math.round(confidence * 100)} %
            </div>
        </button>
    );
}

export default function DetailsPanel({
    category,
    scores,
    selectedDetail,
    onSelect,
}: DetailsPanelProps) {

    const entries = Object.entries(scores ?? {}).sort(
        ([, a], [, b]) => b - a
    );

    return (
        <div className="
            w-[28dvw] h-[55dvh]
            bg-gray-100
            border-t-[1.5px] border-black
            flex flex-col
        ">
            {/* Column headers */}
            <div className="flex justify-between px-4 py-3 text-[14px]">
                <div>{category}</div>
                <div>A.I. CONFIDENCE</div>
            </div>

            {/* Dynamic prediction entries */}
            <div className="flex flex-col overflow-y-auto">
                {entries.map(([label, confidence]) => (
                    <DetailsRow
                        key={`${category}-${label}`}
                        label={label}
                        confidence={confidence}
                        selected={selectedDetail === label}
                        onClick={() => onSelect(label)}
                    />
                ))}
            </div>
        </div>
    );
}