"use client";

import { useRef } from "react";
import type { DiamondProps } from "@/types/Diamond";
import useAnimationController from "@/lib/animation controller/AnimationController";
import DottedBorderBox from "@/components/ui/DottedBorderBox";

export default function DiscoverDiamond({
    hovered,
    setHovered,
    onClick,
    useDottedBorderBox = true,
    text
}: DiamondProps) {

    const [x, y] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "discover",
        endCoords: [0.8, 0.39],
    });

    const lastTouchPointerUpRef = useRef(Number.NEGATIVE_INFINITY);

    const [push] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "test",
        endCoords: [1],
    });

    return (
        <>
            {useDottedBorderBox && (
                <div
                    className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid pointer-events-none"
                    style={{
                        transform: `translateX(${-push * 75}%)`,
                    }}
                >
                    <DottedBorderBox
                        className="col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45"
                        spacing={8}
                        dotSize={2.5}
                        color="#999999"
                        radius={0}
                        scale={1}
                    />

                    <DottedBorderBox
                        className="col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45"
                        spacing={8}
                        dotSize={2.5}
                        color="#bbbbbb"
                        radius={0}
                        scale={1 + x / 8}
                        style={{
                            opacity: x,
                        }}
                    />

                    <DottedBorderBox
                        className="col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45"
                        spacing={8}
                        dotSize={2.5}
                        color="#dddddd"
                        radius={0}
                        scale={1 + x / 4}
                        style={{
                            opacity: x,
                        }}
                    />
                </div>
            )}

            <div
                className={`absolute flex flex-row items-center select-none ${useDottedBorderBox
                        ? "left-13 max-lg:left-5 top-1/2 -translate-y-1/2"
                        : "left-13 max-lg:left-5 bottom-10 z-[100] pointer-events-auto"
                    }`}
                style={{
                    transform: `translateX(${-push * 175}%)`,
                }}
            >
                <button
                    className="relative flex flex-row items-center gap-5 max-lg:gap-3 max-lg:min-h-11 touch-manipulation discover--container cursor-pointer"
                    onPointerEnter={event => {
                        if (event.pointerType === "mouse") setHovered("discover");
                    }}
                    onPointerLeave={event => {
                        if (event.pointerType === "mouse") setHovered(null);
                    }}
                    onFocus={event => {
                        if (event.currentTarget.matches(":focus-visible")) setHovered("discover");
                    }}
                    onBlur={() => setHovered(null)}
                    onPointerUp={event => {
                        if (event.pointerType !== "touch") return;

                        const bounds = event.currentTarget.getBoundingClientRect();
                        const isInside =
                            event.clientX >= bounds.left &&
                            event.clientX <= bounds.right &&
                            event.clientY >= bounds.top &&
                            event.clientY <= bounds.bottom;

                        if (!isInside) return;

                        lastTouchPointerUpRef.current = performance.now();
                        onClick();
                    }}
                    onClick={event => {
                        // Touch browsers may synthesize click after pointerup.
                        // The action has already run from pointerup in that case.
                        // Keep keyboard and assistive-technology clicks working.
                        if (
                            event.detail !== 0 &&
                            performance.now() - lastTouchPointerUpRef.current < 750
                        ) {
                            return;
                        }

                        onClick();
                    }}
                    type="button"
                >
                    <div className="relative size-8 shrink-0 grid place-items-center pointer-events-none">

                        <div
                            className="col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center"
                            style={{
                                scale: 1 + x,
                            }}
                        >
                            <div
                                className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[8px] border-r-black -rotate-45"
                                style={{
                                    scale: 1 - y,
                                }}
                            />
                        </div>

                        <DottedBorderBox
                            className="col-start-1 row-start-1 size-8 rotate-45"
                            spacing={4}
                            dotSize={1.5}
                            color="#999999"
                            radius={0}
                            scale={1 + x * 0.4}
                            style={{
                                opacity: x,
                            }}
                        />
                    </div>
                    <div
                        className="text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none"
                        style={{
                            transform: `translateX(${x * 30}px)`,
                        }}
                    >
                        {text}
                    </div>
                </button>
            </div>
        </>
    );
}