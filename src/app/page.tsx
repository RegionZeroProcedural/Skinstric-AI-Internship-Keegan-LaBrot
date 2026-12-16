"use client";

import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import TestDiamond from "@/components/ui/TestDiamond";
import useAnimationController from "@/lib/animation controller/AnimationController";
import type { HoverState } from "@/types/Diamond";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLayout } from "@/context/LayoutContext";

export default function Home() {
    const router = useRouter();
    const pathname = usePathname();
    const { setPageTitle } = useLayout();

    const [hovered, setHovered] = useState<HoverState>(null);
    const [textVisible, setTextVisible] = useState(false);
    const [pendingRoute, setPendingRoute] = useState<string | null>(null);

    const isNavigating = useRef(false);

    // Horizontal movement when hovering DISCOVER A.I.
    const [discoverOffset] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "discover",
        endCoords: [30],
        strength: 5,
    });

    // Horizontal movement when hovering TAKE TEST.
    const [testOffset] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "test",
        endCoords: [-30],
        strength: 5,
    });

    // Second line horizontal alignment.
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

    // Vertical entrance and exit animation.
    const [routeAnim] = useAnimationController({
        type: "easeOut",
        reverseType: "easeIn",
        duration: 800,
        reverse: !textVisible,
        endCoords: [1],
        strength: 5,
    });

    const alignment = 50 + alignRight + alignLeft;

    // Convert normalized animation progress into vertical translation.
    const textOffset = (1 - routeAnim) * 110;

    // Prevent hover changes during route transitions.
    function handleHover(value: HoverState) {
        if (!isNavigating.current) {
            setHovered(value);
        }
    }

    // Begin the exit animation before navigating.
    function handleNavigation(route: string) {
        if (isNavigating.current) return;

        isNavigating.current = true;

        setPendingRoute(route);
        setTextVisible(false);
    }

    // Play the entrance animation when the homepage loads.
    useEffect(() => {
        if (pathname !== "/") return;

        const frameId = requestAnimationFrame(() => {
            isNavigating.current = false;
            setHovered(null);
            setPendingRoute(null);
            setTextVisible(true);
        });

        return () => cancelAnimationFrame(frameId);
    }, [pathname]);

    // Navigate once the exit animation has completed.
    useEffect(() => {
        if (
            !pendingRoute ||
            textVisible ||
            routeAnim > 0.001
        ) {
            return;
        }

        const destination = pendingRoute;

        setPendingRoute(null);
        router.push(destination);

    }, [routeAnim, pendingRoute, textVisible, router]);

    useEffect(() => {
        setPageTitle("INTRO");
    }, [setPageTitle]);

    return (
        <main className="relative min-h-dvh w-full overflow-hidden font-roobert">

            {/* Discover navigation */}
            <DiscoverDiamond
                hovered={hovered}
                setHovered={handleHover}
                text="DISCOVER A.I."
                onClick={() => {
                    // Discover route not implemented yet.
                }}
            />

            {/* Main animated heading */}
            <h1
                className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-45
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

                {/* First line clipping container */}
                <span className="block overflow-hidden">
                    <span
                        className="block"
                        style={{
                            transform: `translateY(${textOffset}%)`,
                        }}
                    >
                        Sophisticated
                    </span>
                </span>

                {/* Second line clipping and alignment container */}
                <span
                    className="relative block w-max overflow-hidden"
                    style={{
                        left: `${alignment}%`,
                        transform: `translateX(${-alignment}%)`,
                    }}
                >
                    <span
                        className="block"
                        style={{
                            transform: `translateY(${textOffset}%)`,
                        }}
                    >
                        skincare
                    </span>
                </span>

            </h1>

            {/* Test navigation */}
            <TestDiamond
                hovered={hovered}
                setHovered={handleHover}
                text="TAKE TEST"
                onClick={() => handleNavigation("/testing")}
            />

            {/* Bottom description */}
            <h4
                className="
                    absolute
                    left-0
                    bottom-0
                    p-8
                    font-medium
                    text-[14px]
                    text-gray-700
                    leading-6
                    select-none
                "
            >
                <span className="block overflow-hidden">
                    <span
                        className="block"
                        style={{
                            transform: `translateY(${textOffset}%)`,
                        }}
                    >
                        SKINSTRIC DEVELOPED AN A.I. THAT CREATES A<br />
                        HIGHLY-PERSONALIZED ROUTINE TAILORED TO<br />
                        WHAT YOUR SKIN NEEDS.
                    </span>
                </span>
            </h4>

        </main>
    );
}