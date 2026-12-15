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

interface ContinuousAnimationFrame {
    type: "continuous";
    speed: number; // Units per second
}

type AnimationConfig =
    | AnimationFrame
    | ContinuousAnimationFrame;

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

// Calculate the visible position of an eased animation.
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

export default function useAnimationController(
    config: AnimationConfig
): number[] {

    // Independent state for each animation mode.
    const [position, setPosition] = useState(0);
    const [continuousPosition, setContinuousPosition] = useState(0);

    const positionRef = useRef(0);
    const continuousPositionRef = useRef(0);

    const isContinuous = config.type === "continuous";

    // Resolve continuous animation parameters.
    const speed = config.type === "continuous"
        ? config.speed
        : 0;

    const safeSpeed = Number.isFinite(speed)
        ? speed
        : 0;

    // Resolve eased animation parameters.
    const reverse = config.type === "continuous"
        ? false
        : config.reverse;

    const easing: EasingType = config.type === "continuous"
        ? "linear"
        : config.reverse
            ? config.reverseType
            : config.type;

    const duration = config.type === "continuous"
        ? 0
        : config.duration;

    const strength = config.type === "continuous"
        ? 4
        : config.strength ?? 4;

    const safeStrength = Number.isFinite(strength)
        ? Math.min(8, Math.max(1, strength))
        : 4;

    const safeDuration = Number.isFinite(duration)
        ? Math.max(0, duration)
        : 0;

    useEffect(() => {

        let frameId: number;

        // ==========================================
        // CONTINUOUS ANIMATION
        // ==========================================

        if (isContinuous) {

            // A speed of zero pauses the animation.
            if (safeSpeed === 0) {
                return;
            }

            const startTime = performance.now();
            const startPosition = continuousPositionRef.current;

            function tick(time: number) {

                const elapsedSeconds =
                    Math.max(0, time - startTime) / 1000;

                const nextPosition =
                    startPosition +
                    elapsedSeconds * safeSpeed;

                continuousPositionRef.current = nextPosition;

                setContinuousPosition(nextPosition);

                frameId = requestAnimationFrame(tick);
            }

            frameId = requestAnimationFrame(tick);

            return () => cancelAnimationFrame(frameId);
        }

        // ==========================================
        // EASED ANIMATION
        // ==========================================

        const startPosition = positionRef.current;
        const targetPosition = reverse ? 0 : 1;

        // Skip animations that have reached their target.
        if (startPosition === targetPosition) {
            return;
        }

        // Establish a fresh timeline from the current
        // position to prevent positional popping.
        const segment: Timeline = {
            startTime: performance.now(),
            startPosition,
            targetPosition,
            duration: safeDuration,
            easing,
            strength: safeStrength,
        };

        function tick(time: number) {

            const progress = sampleProgress(segment, time);
            const finished = progress >= 1;

            const nextPosition = finished
                ? targetPosition
                : samplePosition(segment, time);

            positionRef.current = nextPosition;

            setPosition(nextPosition);

            if (!finished) {
                frameId = requestAnimationFrame(tick);
            }
        }

        frameId = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frameId);

    }, [
        isContinuous,
        safeSpeed,
        reverse,
        safeDuration,
        easing,
        safeStrength,
    ]);

    // Return the appropriate output for the selected mode.
    if (config.type === "continuous") {
        return [continuousPosition];
    }

    return config.endCoords.map(
        (coordinate) => coordinate * position
    );
}