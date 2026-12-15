"use client";

import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import TestDiamond from "@/components/ui/TestDiamond";
import { HoverState } from "@/types/Diamond";
import { useRouter } from "next/dist/client/components/navigation";
import { useEffect, useState, type FormEvent } from "react";
import DottedBorderBox from "@/components/ui/DottedBorderBox";
import useAnimationController from "@/lib/animation controller/AnimationController";

const API_ENDPOINT =
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne";

type InputStage = "name" | "location" | "complete";


export default function TestingPage() {
    
    const [hovered, setHovered] = useState<HoverState>(null);
    const router = useRouter();

    const [phase, setPhase] = useState<number>(1);

    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [stage, setStage] = useState<InputStage>("name");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    const degrees = useAnimationController({
        type: "continuous",
        speed: 2, //degrees per second
    })[0];

    useEffect(() => {
        if (phase === 0) {
            setPhase(1);      /*Not an error in this context, just a reset to the first phase if the user tries to go back from the first phase.*/
            router.push("/");
        }
    }, [phase]);

    async function submitData() {
        setIsSubmitting(true);
        setError("");

        try {
            const response = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name.trim(),
                    location: location.trim(),
                }),
            });

            if (!response.ok) {
                throw new Error(
                    `API request failed: ${response.status}`
                );
            }

            const data = await response.json();

            console.log("API Response:", data);

            setStage("complete");

            // Navigate to your next page here if needed.

        } catch (error) {
            console.error(error);
            setError("Unable to submit your information. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (isSubmitting || stage === "complete") return;

        if (stage === "name") {
            if (!name.trim()) return;

            setStage("location");
            return;
        }

        if (stage === "location") {
            if (!location.trim()) return;

            await submitData();
        }
    }

    return (
        <main className="relative min-h-dvh w-full overflow-hidden font-roobert flex select-none">

            <div className="absolute left-8 top-20 text-[16px] font-semibold">
                TO START ANALYSIS
            </div>
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
                {[
                    { speed: 1.1, opacity: 0.5 },
                    { speed: 1.25, opacity: 0.35 },
                    { speed: 1.4, opacity: 0.2 }
                ].map(({ speed, opacity }) => (
                    <DottedBorderBox
                        key={speed}
                        className="col-start-1 row-start-1 size-[65dvh]"
                        spacing={8}
                        dotSize={2.5}
                        color="#000"
                        radius={0}
                        scale={1}
                        style={{
                            opacity,
                            rotate: `${45 + ((degrees+90)%360) * speed}deg`,
                        }}
                    />
                ))}
            </div>
            <form
                onSubmit={handleSubmit}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
                <div className="text-gray-500 text-[20px]">
                    {isSubmitting
                        ? "PROCESSING"
                        : stage === "complete"
                            ? "SUCCESS"
                            : "CLICK TO TYPE"}
                </div>

                {stage !== "complete" ? (
                    <input
                        type="text"
                        aria-label={
                            stage === "name"
                                ? "Your name"
                                : "Your location"
                        }
                        placeholder={
                            stage === "name"
                                ? "Introduce Yourself"
                                : "Where are you from?"
                        }
                        autoFocus
                        disabled={isSubmitting}
                        value={stage === "name" ? name : location}
                        onChange={(e) => {
                            if (stage === "name") {
                                setName(e.target.value);
                            } else {
                                setLocation(e.target.value);
                            }
                        }}
                        className="
                            w-full
                            text-center
                            placeholder-gray-900
                            tracking-tighter
                            font-normal
                            text-[70px]
                            outline-none
                            caret-black
                            bg-transparent
                            select-text
                        "
                    />
                ) : (
                    <div className="text-[70px] tracking-tighter whitespace-nowrap">
                        Thank you!
                    </div>
                )}

                <div className="h-px w-[30dvw] bg-black" />

                {error && (
                    <p role="alert" className="mt-4 text-sm text-red-500">
                        {error}
                    </p>
                )}

            </form>

            <DiscoverDiamond
                hovered={hovered}
                setHovered={setHovered}
                useDottedBorderBox={false}
                onClick={() => {
                    setHovered(null);
                    setPhase((previous) => Math.max(0, previous - 1));
                }}
            />

            {stage === "complete" && !isSubmitting && (
                <TestDiamond
                    hovered={hovered}
                    setHovered={setHovered}
                    useDottedBorderBox={false}
                    onClick={() => {
                        setHovered(null);
                        setPhase((previous) => previous + 1);
                    }}
                />
            )}
        </main>
    );
}