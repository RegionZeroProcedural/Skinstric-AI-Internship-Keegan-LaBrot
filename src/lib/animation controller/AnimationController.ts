"use client";

import { useEffect, useRef, useState } from "react";

type EasingType = "ease" | "easeIn" | "easeOut" | "linear";

interface AnimationFrame {
    type: EasingType;
    reverseType: EasingType;
    duration: number;
    reverse: boolean;
    endCoords: number[];
    strength?: number;
}

interface Timeline {
    startTime: number;
    startPosition: number;
    targetPosition: number;
    duration: number;
    easing: EasingType;
    strength: number;
}

function clamp01(value: number): number {
    return Math.max(0, Math.min(1, value));
}

// Exponential acceleration.
function easeIn(progress: number, intensity: number): number {
    return Math.expm1(intensity * progress)
        / Math.expm1(intensity);
}

// Exponential deceleration.
// Mathematically mirrors easeIn.
function easeOut(progress: number, intensity: number): number {
    return Math.expm1(-intensity * progress)
        / Math.expm1(-intensity);
}

// Calculate the eased progress of an animation segment.
function easeProgress(
    progress: number,
    type: EasingType,
    strength: number
): number {
    progress = clamp01(progress);

    // Guarantee exact endpoints.
    if (progress === 0 || progress === 1) {
        return progress;
    }

    // A strength of 1 produces linear movement.
    const intensity = strength - 1;

    if (intensity <= 0 || type === "linear") {
        return progress;
    }

    switch (type) {
        case "easeIn":
            return easeIn(progress, intensity);

        case "easeOut":
            return easeOut(progress, intensity);

        case "ease":
            return progress < 0.5
                ? easeIn(progress * 2, intensity) / 2
                : 0.5 + easeOut(
                    (progress - 0.5) * 2,
                    intensity
                ) / 2;

        default:
            return progress;
    }
}

// Interpolate between two arbitrary positions.
function lerp(
    start: number,
    end: number,
    progress: number
): number {
    return start + (end - start) * progress;
}

// Calculate elapsed progress independently of frame rate.
function sampleProgress(
    timeline: Timeline,
    now: number
): number {
    if (timeline.duration <= 0) {
        return 1;
    }

    const elapsed = Math.max(
        0,
        now - timeline.startTime
    );

    return clamp01(elapsed / timeline.duration);
}

// Calculate the visible position of the animation.
function samplePosition(
    timeline: Timeline,
    now: number
): number {
    const progress = sampleProgress(timeline, now);

    const easedProgress = easeProgress(
        progress,
        timeline.easing,
        timeline.strength
    );

    return lerp(
        timeline.startPosition,
        timeline.targetPosition,
        easedProgress
    );
}

export default function useAnimationController({
    type,
    reverseType,
    duration,
    reverse,
    endCoords,
    strength = 4,
}: AnimationFrame): number[] {

    const [position, setPosition] = useState(0);

    // Preserve the most recently calculated position.
    const positionRef = useRef(0);

    // Select easing based on movement direction.
    const easing = reverse ? reverseType : type;

    // Validate animation configuration.
    const safeStrength = Number.isFinite(strength)
        ? Math.min(8, Math.max(1, strength))
        : 4;

    const safeDuration = Number.isFinite(duration)
        ? Math.max(0, duration)
        : 0;

    useEffect(() => {
        const startPosition = positionRef.current;
        const targetPosition = reverse ? 0 : 1;

        // Skip animations that have already reached their target.
        if (startPosition === targetPosition) {
            return;
        }

        // Establish a fresh timeline from the current position.
        // This prevents positional popping during reversals.
        const segment: Timeline = {
            startTime: performance.now(),
            startPosition,
            targetPosition,
            duration: safeDuration,
            easing,
            strength: safeStrength,
        };

        let frameId: number;

        function tick(time: number) {
            const progress = sampleProgress(segment, time);

            const finished = progress >= 1;

            const nextPosition = finished
                ? targetPosition
                : samplePosition(segment, time);

            // Preserve position for interrupted animations.
            positionRef.current = nextPosition;

            setPosition(nextPosition);

            if (!finished) {
                frameId = requestAnimationFrame(tick);
            }
        }

        frameId = requestAnimationFrame(tick);

        // Cancel the previous timeline when configuration changes
        // or the component unmounts.
        return () => cancelAnimationFrame(frameId);

    }, [reverse, safeDuration, easing, safeStrength]);

    // Apply normalized position to every animated value.
    return endCoords.map(
        (coordinate) => coordinate * position
    );
}