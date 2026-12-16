"use client";

import Image from "next/image";
import DiscoverDiamond from "@/components/ui/DiscoverDiamond";
import TestDiamond from "@/components/ui/TestDiamond";
import type { HoverState } from "@/types/Diamond";
import { useRouter } from "next/navigation";
import {
    useEffect,
    useCallback,
    useState,
    useRef,
    useTransition,
    type FormEvent,
    type ChangeEvent,
    type ReactNode,
} from "react";
import DottedBorderBox from "@/components/ui/DottedBorderBox";
import useAnimationController from "@/lib/animation controller/AnimationController";
import { useLayout } from "@/context/LayoutContext";
import { useAnalysis, type AnalysisData } from "@/context/AnalysisContext";

const API_ENDPOINT =
    "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne";

type InputStage = "name" | "location" | "complete";
type CameraStage = "idle" | "permission" | "loading" | "live" | "captured";

// A stationary mask clips the translated text without changing its layout.
function TextReveal({ offset, children }: { offset: number; children: ReactNode }) {
    return (
        <span className="block overflow-hidden">
            <span className="block" style={{ transform: `translateY(${offset}%)` }}>
                {children}
            </span>
        </span>
    );
}

function CameraTips({ captured = false, offset }: { captured?: boolean; offset: number }) {
    return (
        <div className={`absolute bottom-[12%] max-sm:bottom-24 inset-x-4 flex flex-col items-center gap-4 text-center text-[11px] tracking-tight ${captured ? "text-white" : "text-current"}`}>
            <p><TextReveal offset={offset}>TO GET BETTER RESULTS MAKE SURE TO HAVE</TextReveal></p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {["NEUTRAL EXPRESSION", "FRONTAL POSE", "ADEQUATE LIGHTING"].map(tip => (
                    <span key={tip} className="flex items-center gap-2">
                        <span aria-hidden="true" className={`size-[6px] rotate-45 border border-current ${captured ? "bg-current" : ""}`} />
                        <TextReveal offset={offset}>{tip}</TextReveal>
                    </span>
                ))}
            </div>
        </div>
    );
}

// All parts of an adaptive control inherit the same foreground color.
// A small opposite-color halo helps on busy or mixed-brightness backgrounds.
const cameraControlStyle = {
    color: "var(--camera-ink, #FFFFFF)",
    textShadow: "none",
    filter: "drop-shadow(0 0 1px var(--camera-halo, #000000)) drop-shadow(0 0 1px var(--camera-halo, #000000))",
};

// Reuse the original diamond components without reproducing their markup or animation.
// Each camera button gets independent hover state so the other button stays in place.
function CameraDiamond({ direction, text, onClick, adaptiveContrast = true }: {
    direction: "left" | "right";
    text: string;
    onClick: () => void;
    adaptiveContrast?: boolean;
}) {
    const [hovered, setHovered] = useState<HoverState>(null);
    const Diamond = direction === "left" ? DiscoverDiamond : TestDiamond;

    return (
        <div className="contents" data-camera-diamond={adaptiveContrast ? "" : undefined}>
            <Diamond
                hovered={hovered}
                setHovered={setHovered}
                useDottedBorderBox={false}
                text={text}
                onClick={() => {
                    setHovered(null);
                    onClick();
                }}
            />
        </div>
    );
}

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
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isNavigating, startNavigation] = useTransition();
    const [phase, setPhase] = useState<number>(1);
    const isPreparing = phase === 3 || isAnalyzing || isNavigating;
    const analysisRequestRef = useRef<AbortController | null>(null);

    // The same normalized reveal drives every text mask on this page.
    // Only one transition may be pending, including rapid double clicks.
    const [textVisible, setTextVisible] = useState(false);
    const [isExiting, setIsExiting] = useState(false);
    const [cameraStage, setCameraStage] = useState<CameraStage>("idle");
    const permissionOpen = cameraStage === "permission" && !isExiting;
    const [permissionOpacity] = useAnimationController({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !permissionOpen,
        endCoords: [1],
        strength: 4,
    });
    const pendingExitRef = useRef<{
        action: () => void;
        leavePage: boolean;
        finishEntrance: boolean;
    } | null>(null);
    const leavingPageRef = useRef(false);

    const [routeAnim] = useAnimationController({
        type: "easeOut",
        reverseType: "easeIn",
        duration: 800,
        reverse: !textVisible,
        endCoords: [1],
        strength: 5,
    });
    const textOffset = (1 - Math.min(1, Math.max(0, routeAnim))) * 110;

    // TEMPORARY TOUCH DIAGNOSTICS: records the actual DOM target and handler path.
    const [touchDebugLines, setTouchDebugLines] = useState<string[]>([]);
    const addTouchDebug = useCallback((message: string) => {
        const stamp = new Date().toLocaleTimeString();
        setTouchDebugLines(previous => [...previous.slice(-7), `${stamp} ${message}`]);
    }, []);



    const runAfterTextExit = useCallback((
        action: () => void,
        leavePage = false,
        _finishEntrance = false,
    ) => {
        if (pendingExitRef.current || leavingPageRef.current) return false;

        // TEMPORARY DIAGNOSTIC:
        // Bypass outgoing route/phase animations to determine whether their
        // completion lifecycle is what locks the mobile page into `inert`.
        if (leavePage) {
            leavingPageRef.current = true;
        }

        setIsExiting(false);
        setTextVisible(true);
        action();

        return true;
    }, []);

    // Camera failures must be able to interrupt a pending visual transition.
    const cancelTextExit = useCallback(() => {
        pendingExitRef.current = null;
        setIsExiting(false);
        setTextVisible(true);
    }, []);

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (!pendingExitRef.current && !leavingPageRef.current) setTextVisible(true);
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const pending = pendingExitRef.current;
        if (!pending) return;
        if (textVisible) {
            // Fast API/camera responses may arrive before the loading label
            // has appeared. Let its entrance finish before reversing it.
            if (pending.finishEntrance && routeAnim >= 0.999) {
                setTextVisible(false);
            }
            return;
        }
        if (routeAnim > 0.001 || permissionOpacity > 0) return;

        pendingExitRef.current = null;
        if (pending.leavePage) {
            leavingPageRef.current = true;
            // Keep the outgoing text hidden until the route actually unmounts.
        } else {
            // React batches the next screen and the new entrance together.
            setIsExiting(false);
            setTextVisible(true);
        }
        pending.action();
    }, [routeAnim, textVisible, isExiting, permissionOpacity]);
    
    const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
    const [imageError, setImageError] = useState("");

    const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
    // Freeze the captured frame while the live-screen labels exit.
    const [capturePending, setCapturePending] = useState(false);
    const cameraOpen = cameraStage !== "idle";
    const showCameraScreen = cameraStage === "loading" || cameraStage === "live" || cameraStage === "captured";

    const hasVideo = phase === 2 && showCameraScreen && cameraStage !== "captured";
    const fileInputRef = useRef<HTMLInputElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const cameraScreenRef = useRef<HTMLElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const cameraRequestRef = useRef(0);
    const galleryReadRef = useRef(0);

    // Sample the displayed camera/photo behind each control independently.
    // One small offscreen canvas is shared by every button, with no React
    // state updates or changes to the actual captured image.
    useEffect(() => {
        if (phase !== 2 || (cameraStage !== "live" && cameraStage !== "captured")) return;
        const screen = cameraScreenRef.current;
        if (!screen) return;

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) return;

        // Convert sRGB channels to linear light for relative luminance.
        const linear = Array.from({ length: 256 }, (_, value) => {
            const channel = value / 255;
            return channel <= 0.04045
                ? channel / 12.92
                : ((channel + 0.055) / 1.055) ** 2.4;
        });

        function sampleContrast() {
            if (!screen || !context) return;
            const video = cameraStage === "live" && !capturePending ? videoRef.current : null;
            const photo = cameraStage === "captured" || capturePending
                ? screen.querySelector<HTMLImageElement>("[data-camera-photo]")
                : null;
            const source = video ?? photo;
            if (!source || (video && video.readyState < 2)) return;

            const sourceWidth = video?.videoWidth ?? photo?.naturalWidth ?? 0;
            const sourceHeight = video?.videoHeight ?? photo?.naturalHeight ?? 0;
            const bounds = screen.getBoundingClientRect();
            if (!sourceWidth || !sourceHeight || !bounds.width || !bounds.height) return;

            const ratio = Math.min(1, 192 / Math.max(bounds.width, bounds.height));
            const width = Math.max(1, Math.round(bounds.width * ratio));
            const height = Math.max(1, Math.round(bounds.height * ratio));
            if (canvas.width !== width) canvas.width = width;
            if (canvas.height !== height) canvas.height = height;

            // Match object-cover and its centered crop, including the mirrored
            // live preview. The captured photo is already mirrored at capture.
            const cover = Math.max(bounds.width / sourceWidth, bounds.height / sourceHeight);
            const cropWidth = bounds.width / cover;
            const cropHeight = bounds.height / cover;

            try {
                context.setTransform(video ? -1 : 1, 0, 0, 1, video ? width : 0, 0);
                context.drawImage(source,
                    (sourceWidth - cropWidth) / 2, (sourceHeight - cropHeight) / 2,
                    cropWidth, cropHeight, 0, 0, width, height);
                context.resetTransform();

                // Match the existing black edge gradient over the camera view.
                const scrim = context.createLinearGradient(0, 0, 0, height);
                scrim.addColorStop(0, "rgba(0,0,0,0.25)");
                scrim.addColorStop(0.5, "rgba(0,0,0,0)");
                scrim.addColorStop(1, "rgba(0,0,0,0.30)");
                context.fillStyle = scrim;
                context.fillRect(0, 0, width, height);

                const pixels = context.getImageData(0, 0, width, height).data;
                const scaleX = width / bounds.width;
                const scaleY = height / bounds.height;

                screen.querySelectorAll<HTMLElement>("[data-camera-contrast], [data-camera-diamond] button").forEach(control => {
                    const rect = control.getBoundingClientRect();
                    // Include the rotating/scaling diamond and moving label.
                    const left = Math.max(0, Math.floor((rect.left - bounds.left - 12) * scaleX));
                    const top = Math.max(0, Math.floor((rect.top - bounds.top - 12) * scaleY));
                    const right = Math.min(width, Math.ceil((rect.right - bounds.left + 12) * scaleX));
                    const bottom = Math.min(height, Math.ceil((rect.bottom - bounds.top + 12) * scaleY));
                    let total = 0;
                    let count = 0;
                    for (let y = top; y < bottom; y++) {
                        for (let x = left; x < right; x++) {
                            const i = (y * width + x) * 4;
                            total += 0.2126 * linear[pixels[i]]
                                + 0.7152 * linear[pixels[i + 1]]
                                + 0.0722 * linear[pixels[i + 2]];
                            count++;
                        }
                    }
                    if (!count) return;

                    const luminance = total / count;
                    const previous = control.style.getPropertyValue("--camera-ink");
                    // Hysteresis avoids flickering at the black/white boundary.
                    const threshold = previous === "#000000" ? 0.16
                        : previous === "#FFFFFF" ? 0.20 : 0.18;
                    const darkInk = luminance >= threshold;
                    const ink = darkInk ? "#000000" : "#FFFFFF";
                    if (ink !== previous) {
                        control.style.setProperty("--camera-ink", ink);
                        control.style.setProperty("--camera-halo", darkInk ? "#FFFFFF" : "#000000");
                        control.style.setProperty("--camera-invert", darkInk ? "invert(0)" : "invert(1)");
                    }
                });
            } catch {
                // During a frame change or unavailable image, retain the last
                // sampled color (or the white/black-halo default).
                context.resetTransform();
            }
        }

        sampleContrast();
        const timer = window.setInterval(sampleContrast, 125);
        return () => window.clearInterval(timer);
    }, [phase, cameraStage, imageDataUrl, capturePending]);

    // Extract the raw Base64 string without the data URL prefix.
    const imageBase64 = imageDataUrl
        ? imageDataUrl.split(",")[1]
        : null;

    const [hovered, setHovered] = useState<HoverState>(null);
    const router = useRouter();

    const [name, setName] = useState("");
    const [location, setLocation] = useState("");
    const [stage, setStage] = useState<InputStage>("name");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const describeElement = (element: Element | null) => {
            if (!element) return "none";
            const button = element.closest("button");
            const label = button?.textContent?.trim().replace(/\s+/g, " ");
            return `${element.tagName.toLowerCase()}.${String(element.className || "")
                .toString().split(/\s+/).filter(Boolean).slice(0, 2).join(".")}` +
                (button ? ` button="${label}"` : " no-button");
        };

        const logPoint = (kind: string, x: number, y: number, target: EventTarget | null) => {
            const eventElement = target instanceof Element ? target : null;
            const pointElement = document.elementFromPoint(x, y);
            const main = document.querySelector("main.testing");
            addTouchDebug(
                `${kind} x=${Math.round(x)} y=${Math.round(y)} ` +
                `event:${describeElement(eventElement)} ` +
                `hit:${describeElement(pointElement)} ` +
                `inert=${main?.hasAttribute("inert") ?? "no-main"} ` +
                `phase=${phase} stage=${stage} exiting=${isExiting} ` +
                `submitting=${isSubmitting} preparing=${isPreparing}`
            );
        };

        const onPointerDown = (event: PointerEvent) => {
            logPoint(`pointerdown/${event.pointerType}`, event.clientX, event.clientY, event.target);
        };
        const onPointerUp = (event: PointerEvent) => {
            logPoint(`pointerup/${event.pointerType}`, event.clientX, event.clientY, event.target);
        };
        const onTouchStart = (event: TouchEvent) => {
            const touch = event.changedTouches[0];
            if (touch) logPoint("touchstart", touch.clientX, touch.clientY, event.target);
        };
        const onClick = (event: MouseEvent) => {
            logPoint(`click/detail-${event.detail}`, event.clientX, event.clientY, event.target);
        };

        document.addEventListener("pointerdown", onPointerDown, true);
        document.addEventListener("pointerup", onPointerUp, true);
        document.addEventListener("touchstart", onTouchStart, true);
        document.addEventListener("click", onClick, true);

        return () => {
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("pointerup", onPointerUp, true);
            document.removeEventListener("touchstart", onTouchStart, true);
            document.removeEventListener("click", onClick, true);
        };
    }, [phase, stage, isExiting, isSubmitting, isPreparing, addTouchDebug]);

    useEffect(() => {
        addTouchDebug(`RENDER phase=${phase} stage=${stage}`);
    }, [phase, stage, addTouchDebug]);

    const degrees = useAnimationController({
        type: "continuous",
        speed: isPreparing || cameraStage === "loading" ? 8 : 2, // Degrees per second
    })[0];

    const [cameraHovered, setCameraHovered] = useState(false);
    const [galleryHovered, setGalleryHovered] = useState(false);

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

    function requestImageAnalysis() {
        if (phase !== 2 || !imageBase64 || isPreparing || isExiting || analysisRequestRef.current) return;
        if (cameraStage !== "idle" && cameraStage !== "captured") return;
        // Stop any in-flight gallery read from changing the selected image.
        galleryReadRef.current++;
        runAfterTextExit(() => { void submitImage(); });
    }

    async function submitImage() {
        if (phase !== 2 || !imageBase64 || isPreparing || analysisRequestRef.current) return;
        if (cameraStage !== "idle" && cameraStage !== "captured") return;
        galleryReadRef.current++;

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
            runAfterTextExit(() => {
                startNavigation(() => router.push("/analysis"));
            }, true, true);

        } catch (error) {
            if (request.signal.aborted) return;
            console.error(error);

            setImageError(
                "Unable to process your image. Please try again."
            );
            runAfterTextExit(() => setPhase(2)); // Reveal the previous screen on failure.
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
        if (isPreparing || isExiting || cameraStage !== "idle") return;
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
        const readId = ++galleryReadRef.current;

        reader.onload = () => {
            if (readId !== galleryReadRef.current) return;
            if (typeof reader.result === "string") {
                setImageDataUrl(reader.result);
                setImageError("");
            }
        };

        reader.onerror = () => {
            if (readId !== galleryReadRef.current) return;
            setImageError("Unable to read the selected image.");
        };

        reader.readAsDataURL(file);
    }

    // Opening the custom permission prompt does not access the camera.
    function handleCameraClick() {
        if (isPreparing || isExiting || cameraStage !== "idle") return;
        galleryReadRef.current++;
        setImageError("");
        setGalleryHovered(false);
        setCameraStage("permission");
    }

    const stopCamera = useCallback(() => {
        // Invalidate any pending getUserMedia request or playback promise.
        cameraRequestRef.current++;
        const stream = streamRef.current;
        streamRef.current = null;
        stream?.getTracks().forEach(track => track.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
        setCameraStream(null);
    }, []);

    const closeCamera = useCallback(() => {
        stopCamera();
        cancelTextExit();
        setCapturePending(false);
        setCameraStage("idle");
        setCameraHovered(false);
        setGalleryHovered(false);
    }, [stopCamera, cancelTextExit]);

    function handleCameraBack() {
        if (isExiting || pendingExitRef.current) return;
        // Release camera hardware immediately, even while the labels exit.
        stopCamera();
        runAfterTextExit(() => {
            setCapturePending(false);
            setCameraStage("idle");
            setCameraHovered(false);
            setGalleryHovered(false);
        });
    }

    // Called only by the custom ALLOW button (or by RETAKE).
    // The browser still enforces its own permission requirement.
    async function startCamera() {
        if (isPreparing || isExiting || pendingExitRef.current || (cameraStage !== "permission" && cameraStage !== "captured")) return;
        stopCamera();
        setImageError("");
        if (!navigator.mediaDevices?.getUserMedia) {
            closeCamera();
            setImageError("Camera access requires HTTPS or localhost.");
            return;
        }

        const requestId = ++cameraRequestRef.current;
        // Request permission on the actual ALLOW click, not after a timer.
        // The setup screen replaces the current screen when its text is hidden.
        runAfterTextExit(() => {
            if (cameraStage === "captured") setImageDataUrl(null);
            setCameraStage("loading");
        });

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: { ideal: "user" },
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                },
                audio: false,
            });

            if (requestId !== cameraRequestRef.current) {
                stream.getTracks().forEach(track => track.stop());
                return;
            }

            streamRef.current = stream;
            setCameraStream(stream);
        } catch (error) {
            if (requestId !== cameraRequestRef.current) return;
            closeCamera();
            console.error(error);
            setImageError("Unable to access the camera. Please check your browser permissions and try again.");
        }
    }

    // Attach the stream after React has mounted the video element.
    // Keep the setup screen visible until the video is actually playing.
    useEffect(() => {
        const video = videoRef.current;
        if (!cameraStream || !video || streamRef.current !== cameraStream) return;

        let cancelled = false;
        const handleVideoFailure = () => {
            if (cancelled || streamRef.current !== cameraStream) return;
            closeCamera();
            setImageError("The camera stopped or could not start. Please try again.");
        };

        const tracks = cameraStream.getVideoTracks();
        tracks.forEach(track => track.addEventListener("ended", handleVideoFailure));
        video.addEventListener("error", handleVideoFailure);
        video.srcObject = cameraStream;
        void video.play().catch(handleVideoFailure);

        return () => {
            cancelled = true;
            tracks.forEach(track => track.removeEventListener("ended", handleVideoFailure));
            video.removeEventListener("error", handleVideoFailure);
            if (video.srcObject === cameraStream) video.srcObject = null;
        };
    }, [cameraStream, closeCamera, hasVideo]);

    useEffect(() => {
        return () => {
            analysisRequestRef.current?.abort();
            analysisRequestRef.current = null;
            cameraRequestRef.current++;
            galleryReadRef.current++;
            streamRef.current?.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        };
    }, []);

    function handleCapture() {
        const video = videoRef.current;
        if (cameraStage !== "live" || isExiting || pendingExitRef.current || !video || !video.videoWidth || !video.videoHeight) return;

        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext("2d");
        if (!context) {
            setImageError("Unable to capture the image.");
            return;
        }

        try {
            // Match the mirrored front-camera preview in the captured photo.
            context.translate(canvas.width, 0);
            context.scale(-1, 1);
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
            setImageDataUrl(dataUrl);
            setImageError("");
            setCapturePending(true);
            stopCamera();
            runAfterTextExit(() => {
                setCameraStage("captured");
                setCapturePending(false);
            });
        } catch (error) {
            console.error(error);
            setImageError("Unable to capture the image. Please try again.");
        }
    }

    function handleRetake() {
        if (isExiting || pendingExitRef.current) return;
        // Keep the previous photo visible until the setup screen replaces it.
        void startCamera();
    }

    function handleBack() {
        if (isExiting || isSubmitting || isPreparing) return;
        if (phase === 1) {
            runAfterTextExit(() => router.push("/"), true);
            return;
        }

        galleryReadRef.current++;
        runAfterTextExit(() => setPhase(previous => previous - 1));
    }

    function handleNext() {
        const blocked = [
            isExiting && "isExiting",
            isSubmitting && "isSubmitting",
            stage !== "complete" && `stage=${stage}`,
            phase !== 1 && `phase=${phase}`,
        ].filter(Boolean);

        if (blocked.length) {
            addTouchDebug(`handleNext BLOCKED: ${blocked.join(", ")}`);
            return;
        }

        addTouchDebug("handleNext PASSED guard");
        const accepted = runAfterTextExit(() => {
            addTouchDebug("phase 2 action executed");
            setPhase(2);
        });
        addTouchDebug(`runAfterTextExit accepted=${accepted}`);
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

            runAfterTextExit(() => {
                setStage("complete");
                setIsSubmitting(false);
            });

        } catch (error) {
            console.error(error);
            setError("Unable to submit your information. Please try again.");
            setIsSubmitting(false);
        }
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (isSubmitting || isExiting || pendingExitRef.current || stage === "complete") return;

        if (stage === "name") {
            if (!name.trim()) return;

            runAfterTextExit(() => setStage("location"));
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
    {(phase === 1 || (phase === 2 && !showCameraScreen)) && (
        <main
            className="relative testing min-h-dvh w-full overflow-hidden font-roobert flex select-none"
            aria-busy={isPreparing || isExiting}
            inert={isPreparing || isExiting}
        >
            <div className="absolute left-8 max-lg:left-5 top-20 text-[16px] font-semibold">
                <TextReveal offset={textOffset}>TO START ANALYSIS</TextReveal>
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
                        className="testing-phase-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none"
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
                className="max-lg:w-[90%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
                <div className="text-gray-500 text-[20px]">
                    <TextReveal offset={textOffset}>
                        {isSubmitting
                            ? "PROCESSING"
                            : stage === "complete"
                                ? "SUCCESS"
                                : "CLICK TO TYPE"}
                    </TextReveal>
                </div>

                <TextReveal offset={textOffset}>
                    {stage !== "complete" ? (
                        <input
                            key={stage}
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
                            disabled={isSubmitting || isExiting}
                            value={stage === "name" ? name : location}
                            onChange={(e) => {
                                if (stage === "name") {
                                    setName(e.target.value);
                                } else {
                                    setLocation(e.target.value);
                                }
                            }}
                            className="w-full text-center placeholder-gray-900 tracking-tighter font-normal text-[70px] max-lg:text-[clamp(28px,8vw,60px)] outline-none caret-black bg-transparent select-text"
                        />
                    ) : (
                        <span className="block text-[70px] max-lg:text-[clamp(28px,8vw,60px)] tracking-tighter whitespace-nowrap">
                            Thank you!
                        </span>
                    )}
                </TextReveal>

                <div className="h-px w-[30dvw] max-lg:w-5/6 bg-black" />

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
                text="BACK"
                color = "#1A1B1C"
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
                    text="PROCEED"
                    color = "#1A1B1C"
                    onClick={() => {
                        addTouchDebug("PROCEED React onClick reached");
                        setHovered(null);
                        handleNext();
                    }}
                />
            )}
        </>
        :
        <>
            <div className="image-options flex flex-row w-full px-40 max-md:px-6 max-sm:flex-col max-sm:justify-center">
                <div className="relative z-10 grid place-items-center justify-between w-full max-sm:justify-center">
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
                            disabled={isPreparing || cameraOpen}
                            aria-expanded={permissionOpen}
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
                            className="absolute max-lg:hidden left-[115px] top-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left -rotate-45 pointer-events-none"
                        />

                        {/* Camera label */}
                        <div
                            className="absolute option-caption left-[185px] top-[-85px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none"
                        >
                            <TextReveal offset={textOffset}>
                                ALLOW A.I. TO SCAN<br />
                                YOUR FACE
                            </TextReveal>
                        </div>

                        {/* In-app inquiry, before requesting browser permission. */}
                        {(permissionOpen || permissionOpacity > 0) && (
                            <div
                                role="dialog"
                                inert={!permissionOpen}
                                style={{ opacity: permissionOpacity }}
                                aria-labelledby="camera-inquiry-title"
                                className="absolute left-[calc(100%+24px)] top-1/2 -translate-y-1/2 z-30 w-[min(340px,45vw)] bg-[#292929] text-white cursor-default shadow-md max-sm:left-1/2 max-sm:top-[calc(100%+16px)] max-sm:translate-y-0 max-sm:w-[85vw] max-sm:-translate-x-1/2"
                            >
                                <div id="camera-inquiry-title" className="min-h-[92px] px-4 py-4 text-[13px] font-semibold">
                                    <TextReveal offset={textOffset}>ALLOW A.I. TO ACCESS YOUR CAMERA</TextReveal>
                                </div>
                                <div className="flex justify-end border-t border-white/40 text-[12px] font-medium">
                                    <button type="button" onClick={closeCamera} className="px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline">DENY</button>
                                    <button type="button" onClick={() => void startCamera()} className="px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline">ALLOW</button>
                                </div>
                            </div>
                        )}
                    </div>
                    {[
                        { speed: 1.1, opacity: 0.5, scale: 0.54 },
                        { speed: 1.25, opacity: 0.35, scale: 0.57  },
                        { speed: 1.4, opacity: 0.2-cameraBoxOpacity, scale: 0.6 }
                    ].map(({ speed, opacity, scale }) => (
                        <DottedBorderBox
                            key={speed}
                            className="testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none"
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
                <div className="grid place-items-center" style={{ opacity: 1 - 0.8 * permissionOpacity }} inert={cameraStage === "permission"}>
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
                            disabled={isPreparing || cameraOpen}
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
                            className="absolute max-lg:hidden left-[20px] bottom-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left rotate-[135deg] pointer-events-none"
                        />

                        {/* Gallery label */}
                        <div
                            className="absolute option-caption right-[190px] bottom-[-75px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none"
                        >
                            <TextReveal offset={textOffset}>
                                ALLOW A.I. TO<br />
                                ACCESS GALLERY
                            </TextReveal>
                        </div>
                    </div>
                    {[
                        { speed: 1.1, opacity: 0.5, scale: 0.54 },
                        { speed: 1.25, opacity: 0.35, scale: 0.57  },
                        { speed: 1.4, opacity: 0.2-galleryBoxOpacity, scale: 0.6 }
                    ].map(({ speed, opacity, scale }) => (
                        <DottedBorderBox
                            key={speed}
                            className="testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none"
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

            {!cameraOpen && (
                <DiscoverDiamond
                    hovered={hovered}
                    setHovered={setHovered}
                    useDottedBorderBox={false}
                    text="BACK"
                    color="#1A1B1C"
                    onClick={() => {
                        setHovered(null);
                        handleBack();
                    }}
                />
            )}

            {phase === 2 && imageBase64 && !isPreparing && !cameraOpen && (
                <TestDiamond
                    hovered={hovered}
                    setHovered={setHovered}
                    useDottedBorderBox={false}
                    text="PROCEED"
                    onClick={() => {
                        setHovered(null);
                        requestImageAnalysis();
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

        {imageError && (
            <div
                role="alert"
                className="absolute max-lg:w-[90%] max-lg:text-center bottom-20 left-1/2 -translate-x-1/2 text-sm text-red-500"
            >
                {imageError}
            </div>
        )}
        </main>
    )}

    <pre
        aria-live="polite"
        className="fixed left-2 right-2 top-2 z-[99999] max-h-44 overflow-hidden whitespace-pre-wrap break-words rounded bg-black/90 p-2 text-[9px] leading-3 text-white shadow-xl pointer-events-none"
    >
        {touchDebugLines.join("\n") || "Touch diagnostics: waiting for events..."}
    </pre>

    {/* The setup, live preview, and captured image are full-screen views. */}
    {phase === 2 && showCameraScreen && (
        <main ref={cameraScreenRef} className="fixed inset-0 z-[200] overflow-hidden bg-white font-roobert select-none" inert={isExiting} aria-busy={isExiting}>
            {/* Recolor the whole original button, preserving its geometry and alpha. */}
            <style>{`
                [data-camera-diamond] button {
                    text-shadow: none;
                    filter: brightness(0) var(--camera-invert, invert(1))
                        drop-shadow(0 0 1px var(--camera-halo, #000000));
                }
            `}</style>
            {/* Keep one video element mounted through loading and live preview. */}
            {cameraStage !== "captured" && (
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    aria-hidden={cameraStage === "loading"}
                    onPlaying={event => {
                        const video = event.currentTarget;
                        if (video.srcObject === streamRef.current && streamRef.current && video.videoWidth > 0) {
                            if (cameraStage === "loading") {
                                runAfterTextExit(() => setCameraStage("live"), false, true);
                            }
                        }
                    }}
                    className={`absolute inset-0 size-full object-cover -scale-x-100 ${cameraStage === "loading" || capturePending ? "opacity-0" : ""}`}
                />
            )}

            {cameraStage === "loading" ? (
                <>
                    <div role="status" aria-live="polite" className="absolute inset-0 grid place-items-center bg-white text-[#1A1B1C]">
                        {[
                            { speed: 1.1, opacity: 0.5, scale: 0.70 },
                            { speed: 1.25, opacity: 0.35, scale: 0.85 },
                            { speed: 1.4, opacity: 0.20, scale: 1 },
                        ].map(({ speed, opacity, scale }) => (
                            <DottedBorderBox
                                key={speed}
                                className="testing-loading-frame col-start-1 row-start-1 size-[min(50dvh,75dvw)] max-sm:size-[min(65dvh,95dvw)] pointer-events-none"
                                spacing={9}
                                dotSize={3}
                                color="#A0AEC0"
                                radius={0}
                                scale={scale}
                                style={{ opacity, rotate: `${130 + degrees * speed}deg` }}
                            />
                        ))}
                        <div className="col-start-1 row-start-1 z-10 relative grid place-items-center">
                            <Image src={camera} width={120} height={120} alt="" className="size-[min(15dvh,120px)]" />
                            <p className="absolute top-full mt-5 whitespace-nowrap text-[13px] font-medium"><TextReveal offset={textOffset}>SETTING UP CAMERA ...</TextReveal></p>
                        </div>
                        <CameraTips offset={textOffset} />
                    </div>
                    <CameraDiamond key="setup-back" text="BACK" direction="left" onClick={handleCameraBack} adaptiveContrast={false} />
                </>
            ) : (
                <>
                    {(cameraStage === "captured" || capturePending) && imageDataUrl && (
                        <Image
                            src={imageDataUrl}
                            alt="Your captured photo"
                            data-camera-photo=""
                            fill
                            unoptimized
                            className="object-cover"
                        />
                    )}

                    {/* Light edge scrims keep white controls readable on bright video. */}
                    <div className="absolute inset-0 pointer-events-none bg-linear-to-b from-black/25 via-transparent to-black/30" />
                    <div className="absolute inset-0 text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.65)]">
                        <div className="absolute top-5 left-8 flex items-center gap-4 text-[12px] font-semibold">
                            <TextReveal offset={textOffset}>SKINSTRIC</TextReveal>
                            <span className="font-normal"><TextReveal offset={textOffset}>[ {cameraStage === "captured" ? "ANALYSIS" : "INTRO"} ]</TextReveal></span>
                        </div>

                        {cameraStage === "live" ? (
                            <>
                                <button
                                    type="button"
                                    onClick={handleCapture}
                                    data-camera-contrast=""
                                    style={cameraControlStyle}
                                    className="absolute right-8 top-1/2 -translate-y-1/2 max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-[30%] max-sm:translate-y-0 max-sm:mx-auto max-sm:w-fit max-sm:flex-col-reverse flex items-center gap-4 text-[12px] font-semibold cursor-pointer focus-visible:outline focus-visible:outline-offset-4"
                                >
                                    <TextReveal offset={textOffset}>TAKE PICTURE</TextReveal>
                                    <span className="size-16 rounded-full border border-current grid place-items-center" style={{ backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)" }} aria-hidden="true">
                                        <span className="size-12 rounded-full border border-current grid place-items-center" style={{ backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)" }}>
                                            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                                <path d="M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
                                                <circle cx="12" cy="13" r="4" />
                                            </svg>
                                        </span>
                                    </span>
                                </button>
                                <CameraDiamond key="live-back" text="BACK" direction="left" onClick={handleCameraBack} />
                            </>
                        ) : (
                            <>
                                <p role="status" className="absolute top-[28%] inset-x-0 text-center text-[14px] font-semibold"><TextReveal offset={textOffset}>GREAT SHOT!</TextReveal></p>
                                <CameraDiamond key="captured-retake" text="RETAKE" direction="left" onClick={handleRetake} />
                                {imageBase64 && !isPreparing && (
                                    <CameraDiamond key="captured-proceed" text="PROCEED" direction="right" onClick={requestImageAnalysis} />
                                )}
                            </>
                        )}
                        <CameraTips captured={cameraStage === "captured"} offset={textOffset} />
                        {imageError && <p role="alert" className="absolute bottom-24 inset-x-4 text-center text-sm bg-black/70 rounded px-3 py-2 mx-auto w-fit">{imageError}</p>}
                    </div>
                </>
            )}
        </main>
    )}

    {/* Phase Three: the existing analysis request and route transition. */}
    {phase === 3 && (
        <main className="fixed inset-0 z-[200] grid place-items-center bg-white font-roobert select-none overflow-hidden" role="status" aria-live="polite">
            {[
                { speed: 1.1, opacity: 0.55, scale: 0.70 },
                { speed: 1.25, opacity: 0.35, scale: 0.85 },
                { speed: 1.4, opacity: 0.20, scale: 1.00 },
            ].map(({ speed, opacity, scale }) => (
                <DottedBorderBox
                    key={speed}
                    className="testing-analysis-frame col-start-1 row-start-1 size-[min(45dvh,75dvw)] max-sm:size-[min(60dvh,95dvw)] pointer-events-none"
                    spacing={9}
                    dotSize={4}
                    color="#A0AEC0"
                    radius={0}
                    scale={scale}
                    style={{ opacity, rotate: `${130 + degrees * speed}deg` }}
                />
            ))}
            <div className="col-start-1 row-start-1 z-10 text-[14px] font-medium tracking-tight text-[#1A1B1C] whitespace-nowrap">
                <TextReveal offset={textOffset}>PREPARING YOUR ANALYSIS ...</TextReveal>
            </div>
        </main>
    )}
    </>
    );
}
