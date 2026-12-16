"use client";

import { useState } from "react";
import useAnimationController from "@/lib/animation controller/AnimationController";

interface ConfidenceCircleProps {
    percentage: number;
    size?: number;
    strokeWidth?: number;
}

export default function ConfidenceCircle({
    percentage,
    size = 200,
    strokeWidth = 4,
}: ConfidenceCircleProps) {
    const radius = (size - strokeWidth) / 2;
    const target = Math.min(100, Math.max(0, percentage));

    const [transition, setTransition] = useState({
        from: 0,
        to: target,
        start: 0,
        end: 1,
    });

    const [position] = useAnimationController({
        type: "ease",
        reverseType: "ease",
        duration: 500,
        reverse: transition.end === 0,
        endCoords: [1],
        strength: 6,
    });

    // Calculate the current interpolation progress.
    const progress = Math.min(1, Math.max(0,
        (position - transition.start) /
        (transition.end - transition.start)
    ));

    const animatedPercentage =
        transition.from +
        (transition.to - transition.from) * progress;

    // Preserve the current percentage when the target changes.
    if (target !== transition.to) {
        setTransition({
            from: animatedPercentage,
            to: target,
            start: position,
            end: position >= 0.5 ? 0 : 1,
        });
    }

    return (
        <div className="absolute">
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
            >
                {/* Background circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth={strokeWidth}
                />

                {/* Animated percentage circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#1A1B1C"
                    strokeWidth={strokeWidth}
                    pathLength={100}
                    strokeDasharray={`${animatedPercentage} 100`}
                    transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
            </svg>
        </div>
    );
}