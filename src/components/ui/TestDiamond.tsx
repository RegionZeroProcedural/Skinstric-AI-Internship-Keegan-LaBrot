"use client";

import type { DiamondProps } from "@/types/Diamond";
import useAnimationController from "@/lib/animation controller/AnimationController";
import DottedBorderBox from "@/components/ui/DottedBorderBox";

export default function TestDiamond({
    hovered,
    setHovered,
}: DiamondProps) {

    const [x, y] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "test",
        endCoords: [0.8, 0.39],
    });

    const [push] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "discover",
        endCoords: [1],
    });

    return (
        <>
            <div
                className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid"
                style={{
                    transform: `translateX(${push * 75}%)`,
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
                        opacity: `${x * 100}%`,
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
                        opacity: `${x * 100}%`,
                    }}
                />
            </div>

            <div
                className="absolute right-13 h-full items-center flex flex-row select-none"
                style={{
                    transform: `translateX(${push * 175}%)`,
                }}
            >
                <button
                    className="flex flex-row items-center gap-5 test--container cursor-pointer"
                    onMouseEnter={() => setHovered("test")}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered("test")}
                    onBlur={() => setHovered(null)}
                    type="button"
                >
                    <div
                        className="text-gray-500 tracking-tight font-semibold text-[12.5px]"
                        style={{
                            transform: `translateX(${-x * 30}px)`,
                        }}
                    >
                        TAKE TEST
                    </div>

                    <div className="relative size-8 shrink-0 grid place-items-center">
                        <div
                            className="col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center"
                            style={{
                                transform: `scale(${1 + x})`,
                            }}
                        >
                            <div
                                className="
                                    w-0 h-0
                                    border-t-[5px] border-t-transparent
                                    border-b-[5px] border-b-transparent
                                    border-l-[8px] border-l-black
                                    -rotate-45
                                "
                                style={{
                                    transform: `scale(${1 - y})`,
                                }}
                            />
                        </div>

                        <DottedBorderBox
                            className="col-start-1 row-start-1 size-8 shrink-0 aspect-square rotate-45"
                            spacing={4}
                            dotSize={1.5}
                            color="#999999"
                            radius={0}
                            scale={1 + x * 0.4}
                            style={{
                                opacity: `${x * 100}%`,
                            }}
                        />
                    </div>
                </button>
            </div>
        </>
    );
}