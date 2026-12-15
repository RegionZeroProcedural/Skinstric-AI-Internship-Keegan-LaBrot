"use client";

import type { DiamondProps } from "@/types/Diamond";
import useAnimationController from "@/lib/animation controller/AnimationController";
import DottedBorderBox from "@/components/ui/DottedBorderBox";

export default function DiscoverDiamond({
    hovered,
    setHovered,
}: DiamondProps) {

    const [x, y] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "discover",
        endCoords: [0.8, 0.39],
    });

    const [push] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "test",
        endCoords: [1],
    });

    return (
        <>
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid"
                style={{
                    transform: `translateX(${-push*75}%)`,
                }}>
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
                    scale={1+x/8}
                    style={{
                            opacity: `${x*100}%`,
                        }}
                />

                <DottedBorderBox
                    className="col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45"
                    spacing={8}
                    dotSize={2.5}
                    color="#dddddd"
                    radius={0}
                    scale={1+x/4}
                    style={{
                            opacity: `${x*100}%`,
                        }}
                />
            </div>
            <div className="absolute left-13 h-full items-center flex flex-row select-none"
                style={{
                    transform: `translateX(${-push*175}%)`,
                }}>
                <button
                    className="flex flex-row items-center gap-5 discover--container cursor-pointer"
                    onMouseEnter={() => setHovered("discover")}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered("discover")}
                    onBlur={() => setHovered(null)}
                    type="button"
                >
                    <div className="size-8 border absolute border-black rotate-45 flex items-center justify-center"
                        style={{
                            transform: `scale(${1+x})`,
                        }}>
                        <div className="
                            w-0 h-0
                            border-t-[5px] border-t-transparent
                            border-b-[5px] border-b-transparent
                            border-r-[8px] border-r-black
                            -rotate-45"
                            style={{
                                transform: `scale(${1-y})`,
                            }}
                        />
                    </div>

                    <DottedBorderBox
                        className="size-[32px] absolute shrink-0 aspect-square rotate-45"
                        spacing={4}
                        dotSize={1.5}
                        color="#999999"
                        radius={0}
                        scale={1+(x*0.4)}
                        style={{
                            opacity: `${x*100}%`,
                        }}
                    />

                    <div className="text-gray-500 tracking-tight font-semibold text-[12.5px]" style={{
                        transform: `translateX(${x*30}px)`,
                    }}>
                        DISCOVER A.I.
                    </div>
                </button>
            </div>
        </>
    );
}