"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import TestDiamond from "@/components/ui/TestDiamond";
import type { HoverState } from "@/types/Diamond";
import { useRouter } from "next/navigation";
import {
    useEffect,
    useState,
    useRef,
    useTransition,
    type FormEvent,
    type ChangeEvent,
} from "react";
import DottedBorderBox from "@/components/ui/DottedBorderBox";
import useAnimationController from "@/lib/animation controller/AnimationController";
import { useLayout } from "@/context/LayoutContext";
import { useAnalysis, type AnalysisData } from "@/context/AnalysisContext";

const API_ENDPOINT =
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne";

type InputStage = "name" | "location" | "complete";

const camera = '/camera.svg'
const gallery = '/gallery.svg'

const PHASE_TWO_ENDPOINT =
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo";

interface AnalysisResponse {
    message: string;
    data: AnalysisData;
}

// Check the returned score maps at runtime; TypeScript types alone
// do not validate JSON received over the network.
function isScoreMap(value: unknown): value is Record<string, number> {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
    }

    const scores = Object.values(value);

    return scores.length > 0 && scores.every(score =>
        typeof score === "number" && Number.isFinite(score) &&
        score >= 0 && score <= 1
    );
}

export default function TestingPage() {

    // Keep the API result in the shared provider, not this route's local state.
    const { setAnalysisData } = useAnalysis();
    const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
    const [isNavigating, startNavigation] = useTransition();
    const [phase, setPhase] = useState<number>(1);
    const isPreparing = phase === 3 || isAnalyzing || isNavigating;
    const analysisRequestRef = useRef<AbortController | null>(null);
    
    const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
    const [imageError, setImageError] = useState("");

    const [cameraOpen, setCameraOpen] = useState(false);
    const [cameraReady, setCameraReady] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const cameraRequestRef = useRef(0);

    // Extract the raw Base64 string without the data URL prefix.
    const imageBase64 = imageDataUrl
        ? imageDataUrl.split(",")[1]
        : null;

    const [hovered, setHovered] = useState<HoverState>(null);
    const router = useRouter();

    const [name, setName] = useState<string>("");
    const [location, setLocation] = useState<string>("");
    const [stage, setStage] = useState<InputStage>("name");
    const [home, setHome] = useState<boolean>(true);

    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const degrees = useAnimationController({
        type: "continuous",
        speed: isPreparing ? 8 : 2, // Degrees per second
    })[0];

    const [cameraHovered, setCameraHovered] = useState<boolean>(false);
    const [galleryHovered, setGalleryHovered] = useState<boolean>(false);

    const [cameraScale] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [0.15],
        strength: 4,
    });

    const [cameraBoxOpacity] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [0.2],
        strength: 4,
    })

    const [galleryBoxOpacity] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [0.2],
        strength: 4,
    })


    const [galleryScale] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [0.15],
        strength: 4,
    });

    async function submitImage() {
        if (phase !== 2 || !imageBase64 || cameraOpen || isPreparing || analysisRequestRef.current) return;

        const request = new AbortController();
        analysisRequestRef.current = request;
        setPhase(3); // Unmount Phase Two and show the preparation screen.
        setIsAnalyzing(true);
        setHovered(null);
        setCameraHovered(false);
        setGalleryHovered(false);
        setImageError("");
        setAnalysisData(null);

        try {
            const response = await fetch(PHASE_TWO_ENDPOINT, {
                method: "POST",
                signal: request.signal,
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    image: imageBase64,
                }),
            });

            if (!response.ok) {
                throw new Error(
                    `Analysis request failed: ${response.status}`
                );
            }

            const result: AnalysisResponse = await response.json();

            if (
                !isScoreMap(result?.data?.race) ||
                !isScoreMap(result?.data?.age) ||
                !isScoreMap(result?.data?.gender)
            ) {
                throw new Error("Invalid analysis response.");
            }

            if (request.signal.aborted) return;

            // The API returns simulated demographic scores.
            // Save them before starting navigation to the results route.
            setAnalysisData(result.data);
            startNavigation(() => {
                router.push("/analysis");
            });

        } catch (error) {
            if (request.signal.aborted) return;
            console.error(error);

            setImageError(
                "Unable to process your image. Please try again."
            );
            setPhase(2); // Restore image selection so the user can retry.
        } finally {
            if (analysisRequestRef.current === request) {
                analysisRequestRef.current = null;
            }

            if (!request.signal.aborted) {
                setIsAnalyzing(false);
            }
        }
    }

    function handleGalleryClick() {
        if (isPreparing) return;
        setImageError("");
        fileInputRef.current?.click();
    }

    function handleGallerySelect(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];

        // Allow the same file to be selected again.
        e.target.value = "";

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setImageError("Please select a valid image.");
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === "string") {
                setImageDataUrl(reader.result);
                setImageError("");
            }
        };

        reader.onerror = () => {
            setImageError("Unable to read the selected image.");
        };

        reader.readAsDataURL(file);
    }

    async function handleCameraClick() {
        if (isPreparing) return;
        setImageError("");

        if (!navigator.mediaDevices?.getUserMedia) {
            setImageError("Camera access requires HTTPS or localhost.");
            return;
        }

        const requestId = ++cameraRequestRef.current;

        setCameraOpen(true);
        setCameraReady(false);

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: { ideal: "user" },
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                },
                audio: false,
            });

            // Prevent a delayed permission response from reopening
            // the camera after cancellation or navigation.
            if (requestId !== cameraRequestRef.current) {
                stream.getTracks().forEach(track => track.stop());
                return;
            }

            streamRef.current = stream;

            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                await videoRef.current.play();
            } else {
                closeCamera();
            }

        } catch (error) {
            if (requestId !== cameraRequestRef.current) return;

            closeCamera();
            console.error(error);

            setImageError(
                "Unable to access the camera. Please check your permissions."
            );
        }
    }

    function closeCamera() {
        cameraRequestRef.current++;

        streamRef.current?.getTracks().forEach(track => {
            track.stop();
        });

        streamRef.current = null;

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

        setCameraReady(false);
        setCameraOpen(false);
    }

    useEffect(() => {
        return () => {
            // Cancel an unfinished API request if the page is left.
            analysisRequestRef.current?.abort();
            analysisRequestRef.current = null;
            cameraRequestRef.current++;

            streamRef.current?.getTracks().forEach(track => {
                track.stop();
            });

            streamRef.current = null;
        };
    }, []);

    function handleCapture() {
        const video = videoRef.current;

        if (!video || !video.videoWidth || !video.videoHeight) {
            return;
        }

        const canvas = document.createElement("canvas");

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const context = canvas.getContext("2d");

        if (!context) {
            setImageError("Unable to capture the image.");
            return;
        }

        context.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const dataUrl = canvas.toDataURL("image/jpeg", 0.9);

        setImageDataUrl(dataUrl);
        setImageError("");

        closeCamera();
    }

    function handleBack() {
        if (phase === 1) {
            router.push("/");
            return;
        }

        setPhase(previous => previous - 1);
    }
    
    function handleNext() {
        setPhase(previous => previous + 1);
    }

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

    const { setPageTitle } = useLayout();

    useEffect(() => {
        setPageTitle("INTRO");
    },[setPageTitle]);

    return (
    <>
    {(phase === 1 || phase === 2) && (
        <main
            className="relative min-h-dvh w-full overflow-hidden font-roobert flex select-none"
            aria-busy={isPreparing}
            inert={isPreparing}
        >
            <div className="absolute left-8 top-20 text-[16px] font-semibold">
                TO START ANALYSIS
            </div>
            { phase === 1
        ? <>
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
                {[
                    { speed: 1.1, opacity: 0.5, scale: 0.9 },
                    { speed: 1.25, opacity: 0.35, scale: 0.95 },
                    { speed: 1.4, opacity: 0.2, scale: 1 }
                ].map(({ speed, opacity, scale }) => (
                    <DottedBorderBox
                        key={speed}
                        className="col-start-1 row-start-1 size-[65dvh] pointer-events-none"
                        spacing={8}
                        dotSize={2.5}
                        color="#000"
                        radius={0}
                        scale={scale}
                        style={{
                            opacity,
                            rotate: `${130 + degrees * speed}deg`,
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
                text='BACK'
                onClick={() => {
                    setHovered(null);
                    handleBack();
                }}
            />

            {stage === "complete" && !isSubmitting && (
                <TestDiamond
                    hovered={hovered}
                    setHovered={setHovered}
                    useDottedBorderBox={false}
                    text='proceed'
                    onClick={() => {
                        setHovered(null);
                        handleNext();
                    }}
                />
            )}
        </>
        :
        <>
            <div className="flex flex-row w-full px-40">
                <div className="grid place-items-center justify-between w-full">
                    <div
                        className="relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer"
                        onMouseEnter={() => setCameraHovered(true)}
                        onMouseLeave={() => setCameraHovered(false)}
                    >
                        <button
                            type="button"
                            className="relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left"
                            onMouseEnter={() => setCameraHovered(true)}
                            onMouseLeave={() => setCameraHovered(false)}
                            onClick={handleCameraClick}
                            disabled={isPreparing}
                        >
                            <Image
                                src={camera}
                                alt="Camera"
                                width={150}
                                height={150}
                                className="pointer-events-none"
                                style={{
                                    scale: 1 - cameraScale,
                                }}
                            />

                            {/* Keep your camera label and connector here */}
                        </button>

                        {/* Diagonal connector */}
                        <div
                            className="
                                absolute
                                left-[115px]
                                top-[20px]
                                w-[90px]
                                h-px
                                bg-[#1A1B1C]
                                origin-left
                                -rotate-45
                                pointer-events-none
                            "
                        />

                        {/* Camera label */}
                        <div
                            className="
                                absolute
                                left-[185px]
                                top-[-85px]
                                text-[14px]
                                font-normal
                                leading-6
                                tracking-tight
                                whitespace-nowrap
                                text-[#1A1B1C]
                                pointer-events-none
                            "
                        >
                            ALLOW A.I. TO SCAN<br />
                            YOUR FACE
                        </div>
                    </div>
                    {[
                        { speed: 1.1, opacity: 0.5, scale: 0.54 },
                        { speed: 1.25, opacity: 0.35, scale: 0.57  },
                        { speed: 1.4, opacity: 0.2-cameraBoxOpacity, scale: 0.6 }
                    ].map(({ speed, opacity, scale }) => (
                        <DottedBorderBox
                            key={speed}
                            className="col-start-1 row-start-1 size-[65dvh] pointer-events-none"
                            spacing={9}
                            dotSize={4.5}
                            color="#000"
                            radius={0}
                            scale={scale}
                            style={{
                                opacity,
                                rotate: `${130 + degrees * speed}deg`,
                            }}
                        />
                    ))}
                </div>
                <div className="grid place-items-center">
                    <div
                        className="relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer"
                        onMouseEnter={() => setGalleryHovered(true)}
                        onMouseLeave={() => setGalleryHovered(false)}
                    >
                        <button
                            type="button"
                            className="relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left"
                            onMouseEnter={() => setGalleryHovered(true)}
                            onMouseLeave={() => setGalleryHovered(false)}
                            onClick={handleGalleryClick}
                            disabled={isPreparing}
                        >
                            <Image
                                src={gallery}
                                alt="Gallery"
                                width={150}
                                height={150}
                                className="pointer-events-none"
                                style={{
                                    scale: 1 - galleryScale,
                                }}
                            />

                            {/* Keep your gallery label and connector here */}
                        </button>

                        {/* Diagonal connector */}
                        <div
                            className="
                                absolute
                                left-[20px]
                                bottom-[20px]
                                w-[90px]
                                h-px
                                bg-[#1A1B1C]
                                origin-left
                                rotate-[135deg]
                                pointer-events-none
                            "
                        />

                        {/* Gallery label */}
                        <div
                            className="
                                absolute
                                right-[190px]
                                bottom-[-75px]
                                text-[14px]
                                font-normal
                                leading-6
                                tracking-tight
                                whitespace-nowrap
                                text-[#1A1B1C]
                                pointer-events-none
                            "
                        >
                            ALLOW A.I. TO<br />
                            ACCESS GALLERY
                        </div>
                    </div>
                    {[
                        { speed: 1.1, opacity: 0.5, scale: 0.54 },
                        { speed: 1.25, opacity: 0.35, scale: 0.57  },
                        { speed: 1.4, opacity: 0.2-galleryBoxOpacity, scale: 0.6 }
                    ].map(({ speed, opacity, scale }) => (
                        <DottedBorderBox
                            key={speed}
                            className="col-start-1 row-start-1 size-[65dvh] pointer-events-none"
                            spacing={9}
                            dotSize={4.5}
                            color="#000"
                            radius={0}
                            scale={scale}
                            style={{
                                opacity,
                                rotate: `${25 + degrees * speed}deg`,
                            }}
                        />
                    ))}
                </div>
            </div>

            {phase === 2 && imageBase64 && !isPreparing && !cameraOpen && (
                <TestDiamond
                    hovered={hovered}
                    setHovered={setHovered}
                    useDottedBorderBox={false}
                    text='PROCEED'
                    onClick={() => {
                        setHovered(null);
                        void submitImage();
                    }}
                />
            )}
        </>
        }
        <p role="status" className="sr-only">
            {imageBase64 ? "Image ready for analysis." : ""}
        </p>

        {/* Hidden system file picker */}
        <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleGallerySelect}
            className="hidden"
        />

        {/* Camera interface */}
        <div
            className={`
                fixed inset-0 z-[100]
                flex-col items-center justify-center
                bg-black/90
                ${cameraOpen ? "flex" : "hidden"}
            `}
            role="dialog"
            aria-modal="true"
            aria-label="Camera capture"
        >
            <div className="mb-6 text-sm tracking-widest text-white">
                {cameraReady
                    ? "POSITION YOUR FACE IN THE FRAME"
                    : "WAITING FOR CAMERA ACCESS"}
            </div>

            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onPlaying={() => setCameraReady(true)}
                className="
                    w-[min(90vw,720px)]
                    max-h-[65dvh]
                    object-contain
                    rounded-sm
                    bg-black
                "
            />

            <div className="mt-8 flex items-center gap-10">

                <button
                    type="button"
                    onClick={closeCamera}
                    className="text-white text-sm cursor-pointer"
                >
                    CANCEL
                </button>

                <button
                    type="button"
                    onClick={handleCapture}
                    disabled={!cameraReady}
                    aria-label="Capture photo"
                    className="
                        size-16
                        rounded-full
                        border-4 border-white
                        bg-white
                        cursor-pointer
                        transition-transform
                        hover:scale-90
                        disabled:opacity-40
                        disabled:cursor-not-allowed
                    "
                />

            </div>
        </div>

        {imageError && (
            <div
                role="alert"
                className="absolute bottom-20 left-1/2 -translate-x-1/2 text-sm text-red-500"
            >
                {imageError}
            </div>
        )}
        </main>
    )}

    {/* Phase Three is a separate screen; Phases One and Two are unmounted. */}
    {phase === 3 && (
    <main
        className="fixed inset-0 z-[200] grid place-items-center bg-white font-roobert select-none"
        role="status"
        aria-live="polite"
    >
        <div
            className="fixed inset-0 z-[200] grid place-items-center font-roobert select-none"
            style={{
                backgroundColor: "#FFFFFF",
            }}
            role="status"
            aria-live="polite"
        >
            {[
                { speed: 1.1, opacity: 0.55, scale: 0.70 },
                { speed: 1.25, opacity: 0.35, scale: 0.85 },
                { speed: 1.4, opacity: 0.20, scale: 1.00 },
            ].map(({ speed, opacity, scale }) => (
                <DottedBorderBox
                    key={speed}
                    className="col-start-1 row-start-1 size-[min(45dvh,75dvw)] pointer-events-none"
                    spacing={9}
                    dotSize={4}
                    color="#A0AEC0"
                    radius={0}
                    scale={scale}
                    style={{
                        opacity,
                        rotate: `${130 + degrees * speed}deg`,
                    }}
                />
            ))}

            <div className="col-start-1 row-start-1 z-10 text-[14px] font-medium tracking-tight text-[#1A1B1C] whitespace-nowrap">
                PREPARING YOUR ANALYSIS ...
            </div>
        </div>,
        document.body
    </main>
    )}
    </>
    );
}