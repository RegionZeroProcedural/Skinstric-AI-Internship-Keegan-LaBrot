"use client";

import { useState } from "react";
import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import TestDiamond from "@/components/ui/TestDiamond";
import useAnimationController from "@/lib/animation controller/AnimationController";
import type { HoverState } from "@/types/Diamond";

export default function Home() {

    const [hovered, setHovered] = useState<HoverState>(null);

    const [discoverOffset] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "discover",
        endCoords: [30],
        strength: 5,
    });

    const [testOffset] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "test",
        endCoords: [-30],
        strength: 5,
    });

    const [alignRight] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "discover",
        endCoords: [50],
    });

    const [alignLeft] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "test",
        endCoords: [-50],
    });

const alignment = 50 + alignRight + alignLeft;

    return (
        <main className="relative min-h-dvh w-full overflow-hidden font-roobert">

            <DiscoverDiamond
                hovered={hovered}
                setHovered={setHovered}
            />

            <h1
              className="
                  absolute
                  left-1/2
                  top-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  font-normal
                  text-[6.6667vw]
                  leading-[0.9375]
                  tracking-[-0.07em]
                  text-[#1A1B1C]
                  select-none
                  whitespace-nowrap
                  pointer-events-none
                  w-max
              "
              style={{
                  transform: `translateX(${discoverOffset + testOffset}vw)`,
              }}
          >
              <span className="block">
                  Sophisticated
              </span>

              <span
                  className="relative block w-max"
                  style={{
                      left: `${alignment}%`,
                      transform: `translateX(${-alignment}%)`,
                  }}
              >
                  skincare
              </span>
          </h1>

            <TestDiamond
                hovered={hovered}
                setHovered={setHovered}
            />

            <h4 className="
                absolute
                left-0
                bottom-0
                p-8
                font-medium
                text-[14px]
                text-gray-700
                leading-6
                select-none
            ">
                SKINSTRIC DEVELOPED AN A.I. THAT CREATES A<br />
                HIGHLY-PERSONALIZED ROUTINE TAILORED TO<br />
                WHAT YOUR SKIN NEEDS.
            </h4>
        </main>
    );
}