(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/testing/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TestingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LayoutContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AnalysisContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
const API_ENDPOINT = "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne";
const camera = '/camera.svg';
const gallery = '/gallery.svg';
const PHASE_TWO_ENDPOINT = "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseTwo";
// Check the returned score maps at runtime; TypeScript types alone
// do not validate JSON received over the network.
function isScoreMap(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        return false;
    }
    const scores = Object.values(value);
    return scores.length > 0 && scores.every((score)=>typeof score === "number" && Number.isFinite(score) && score >= 0 && score <= 1);
}
function TestingPage() {
    _s();
    // Keep the API result in the shared provider, not this route's local state.
    const { setAnalysisData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"])();
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isNavigating, startNavigation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    const isPreparing = isAnalyzing || isNavigating;
    const analysisRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [imageDataUrl, setImageDataUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [imageError, setImageError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [cameraOpen, setCameraOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cameraReady, setCameraReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const streamRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Extract the raw Base64 string without the data URL prefix.
    const imageBase64 = imageDataUrl ? imageDataUrl.split(",")[1] : null;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [location, setLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("name");
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const degrees = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "continuous",
        speed: isPreparing ? 8 : 2 // Degrees per second
    })[0];
    const [cameraHovered, setCameraHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [galleryHovered, setGalleryHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cameraScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [
            0.15
        ],
        strength: 4
    });
    const [cameraBoxOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [
            0.2
        ],
        strength: 4
    });
    const [galleryBoxOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [
            0.2
        ],
        strength: 4
    });
    const [galleryScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [
            0.15
        ],
        strength: 4
    });
    async function submitImage() {
        if (!imageBase64 || isPreparing || analysisRequestRef.current) return;
        const request = new AbortController();
        analysisRequestRef.current = request;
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
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    image: imageBase64
                })
            });
            if (!response.ok) {
                throw new Error(`Analysis request failed: ${response.status}`);
            }
            const result = await response.json();
            if (!isScoreMap(result?.data?.race) || !isScoreMap(result?.data?.age) || !isScoreMap(result?.data?.gender)) {
                throw new Error("Invalid analysis response.");
            }
            if (request.signal.aborted) return;
            // The API returns simulated demographic scores.
            // Save them before starting navigation to the results route.
            setAnalysisData(result.data);
            startNavigation(()=>{
                router.push("/analysis");
            });
        } catch (error_0) {
            if (request.signal.aborted) return;
            console.error(error_0);
            setImageError("Unable to process your image. Please try again.");
        } finally{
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
    function handleGallerySelect(e) {
        const file = e.target.files?.[0];
        // Allow the same file to be selected again.
        e.target.value = "";
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setImageError("Please select a valid image.");
            return;
        }
        const reader = new FileReader();
        reader.onload = ()=>{
            if (typeof reader.result === "string") {
                setImageDataUrl(reader.result);
                setImageError("");
            }
        };
        reader.onerror = ()=>{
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
                    facingMode: {
                        ideal: "user"
                    },
                    width: {
                        ideal: 1280
                    },
                    height: {
                        ideal: 720
                    }
                },
                audio: false
            });
            // Prevent a delayed permission response from reopening
            // the camera after cancellation or navigation.
            if (requestId !== cameraRequestRef.current) {
                stream.getTracks().forEach((track)=>track.stop());
                return;
            }
            streamRef.current = stream;
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                await videoRef.current.play();
            } else {
                closeCamera();
            }
        } catch (error_1) {
            if (requestId !== cameraRequestRef.current) return;
            closeCamera();
            console.error(error_1);
            setImageError("Unable to access the camera. Please check your permissions.");
        }
    }
    function closeCamera() {
        cameraRequestRef.current++;
        streamRef.current?.getTracks().forEach((track_0)=>{
            track_0.stop();
        });
        streamRef.current = null;
        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }
        setCameraReady(false);
        setCameraOpen(false);
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            return ({
                "TestingPage.useEffect": ()=>{
                    // Cancel an unfinished API request if the page is left.
                    analysisRequestRef.current?.abort();
                    analysisRequestRef.current = null;
                    cameraRequestRef.current++;
                    streamRef.current?.getTracks().forEach({
                        "TestingPage.useEffect": (track_1)=>{
                            track_1.stop();
                        }
                    }["TestingPage.useEffect"]);
                    streamRef.current = null;
                }
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], []);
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
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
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
        setPhase((previous)=>previous - 1);
    }
    function handleNext() {
        setPhase((previous_0)=>previous_0 + 1);
    }
    async function submitData() {
        setIsSubmitting(true);
        setError("");
        try {
            const response_0 = await fetch(API_ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    location: location.trim()
                })
            });
            if (!response_0.ok) {
                throw new Error(`API request failed: ${response_0.status}`);
            }
            const data = await response_0.json();
            console.log("API Response:", data);
            setStage("complete");
        // Navigate to your next page here if needed.
        } catch (error_2) {
            console.error(error_2);
            setError("Unable to submit your information. Please try again.");
        } finally{
            setIsSubmitting(false);
        }
    }
    async function handleSubmit(e_0) {
        e_0.preventDefault();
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
    const { setPageTitle } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayout"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            setPageTitle("INTRO");
        }
    }["TestingPage.useEffect"], [
        setPageTitle
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "relative min-h-dvh w-full overflow-hidden font-roobert flex select-none",
                "aria-busy": isPreparing,
                inert: isPreparing,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-8 top-20 text-[16px] font-semibold",
                        children: "TO START ANALYSIS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 324,
                        columnNumber: 9
                    }, this),
                    phase === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 grid place-items-center pointer-events-none",
                                children: [
                                    {
                                        speed: 1.1,
                                        opacity: 0.5,
                                        scale: 0.9
                                    },
                                    {
                                        speed: 1.25,
                                        opacity: 0.35,
                                        scale: 0.95
                                    },
                                    {
                                        speed: 1.4,
                                        opacity: 0.2,
                                        scale: 1
                                    }
                                ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        className: "col-start-1 row-start-1 size-[65dvh] pointer-events-none",
                                        spacing: 8,
                                        dotSize: 2.5,
                                        color: "#000",
                                        radius: 0,
                                        scale: scale,
                                        style: {
                                            opacity,
                                            rotate: `${130 + degrees * speed}deg`
                                        }
                                    }, speed, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 345,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 328,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-500 text-[20px]",
                                        children: isSubmitting ? "PROCESSING" : stage === "complete" ? "SUCCESS" : "CLICK TO TYPE"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 351,
                                        columnNumber: 13
                                    }, this),
                                    stage !== "complete" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "text",
                                        "aria-label": stage === "name" ? "Your name" : "Your location",
                                        placeholder: stage === "name" ? "Introduce Yourself" : "Where are you from?",
                                        autoFocus: true,
                                        disabled: isSubmitting,
                                        value: stage === "name" ? name : location,
                                        onChange: (e_1)=>{
                                            if (stage === "name") {
                                                setName(e_1.target.value);
                                            } else {
                                                setLocation(e_1.target.value);
                                            }
                                        },
                                        className: "\n                        w-full\n                        text-center\n                        placeholder-gray-900\n                        tracking-tighter\n                        font-normal\n                        text-[70px]\n                        outline-none\n                        caret-black\n                        bg-transparent\n                        select-text\n                    "
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 355,
                                        columnNumber: 37
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-[70px] tracking-tighter whitespace-nowrap",
                                        children: "Thank you!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 372,
                                        columnNumber: 28
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-px w-[30dvw] bg-black"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 376,
                                        columnNumber: 13
                                    }, this),
                                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "alert",
                                        className: "mt-4 text-sm text-red-500",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 378,
                                        columnNumber: 23
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 350,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                onClick: ()=>{
                                    setHovered(null);
                                    handleBack();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 384,
                                columnNumber: 9
                            }, this),
                            stage === "complete" && !isSubmitting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                onClick: ()=>{
                                    setHovered(null);
                                    handleNext();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 389,
                                columnNumber: 51
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 327,
                        columnNumber: 24
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-row w-full px-40",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid place-items-center justify-between w-full",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer",
                                                onMouseEnter: ()=>setCameraHovered(true),
                                                onMouseLeave: ()=>setCameraHovered(false),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left",
                                                        onMouseEnter: ()=>setCameraHovered(true),
                                                        onMouseLeave: ()=>setCameraHovered(false),
                                                        onClick: handleCameraClick,
                                                        disabled: isPreparing,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                            src: camera,
                                                            alt: "Camera",
                                                            width: 150,
                                                            height: 150,
                                                            className: "pointer-events-none",
                                                            style: {
                                                                scale: 1 - cameraScale
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 398,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 397,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "\n                            absolute\n                            left-[115px]\n                            top-[20px]\n                            w-[90px]\n                            h-px\n                            bg-[#1A1B1C]\n                            origin-left\n                            -rotate-45\n                            pointer-events-none\n                        "
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 406,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "\n                            absolute\n                            left-[185px]\n                            top-[-85px]\n                            text-[14px]\n                            font-normal\n                            leading-6\n                            tracking-tight\n                            whitespace-nowrap\n                            text-[#1A1B1C]\n                            pointer-events-none\n                        ",
                                                        children: [
                                                            "ALLOW A.I. TO SCAN",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 431,
                                                                columnNumber: 43
                                                            }, this),
                                                            "YOUR FACE"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 419,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 396,
                                                columnNumber: 17
                                            }, this),
                                            [
                                                {
                                                    speed: 1.1,
                                                    opacity: 0.5,
                                                    scale: 0.54
                                                },
                                                {
                                                    speed: 1.25,
                                                    opacity: 0.35,
                                                    scale: 0.57
                                                },
                                                {
                                                    speed: 1.4,
                                                    opacity: 0.2 - cameraBoxOpacity,
                                                    scale: 0.6
                                                }
                                            ].map(({ speed: speed_0, opacity: opacity_0, scale: scale_0 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "col-start-1 row-start-1 size-[65dvh] pointer-events-none",
                                                    spacing: 9,
                                                    dotSize: 4.5,
                                                    color: "#000",
                                                    radius: 0,
                                                    scale: scale_0,
                                                    style: {
                                                        opacity: opacity_0,
                                                        rotate: `${130 + degrees * speed_0}deg`
                                                    }
                                                }, speed_0, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 451,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 395,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid place-items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer",
                                                onMouseEnter: ()=>setGalleryHovered(true),
                                                onMouseLeave: ()=>setGalleryHovered(false),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left",
                                                        onMouseEnter: ()=>setGalleryHovered(true),
                                                        onMouseLeave: ()=>setGalleryHovered(false),
                                                        onClick: handleGalleryClick,
                                                        disabled: isPreparing,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                            src: gallery,
                                                            alt: "Gallery",
                                                            width: 150,
                                                            height: 150,
                                                            className: "pointer-events-none",
                                                            style: {
                                                                scale: 1 - galleryScale
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 459,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 458,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "\n                            absolute\n                            left-[20px]\n                            bottom-[20px]\n                            w-[90px]\n                            h-px\n                            bg-[#1A1B1C]\n                            origin-left\n                            rotate-[135deg]\n                            pointer-events-none\n                        "
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 467,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "\n                            absolute\n                            right-[190px]\n                            bottom-[-75px]\n                            text-[14px]\n                            font-normal\n                            leading-6\n                            tracking-tight\n                            whitespace-nowrap\n                            text-[#1A1B1C]\n                            pointer-events-none\n                        ",
                                                        children: [
                                                            "ALLOW A.I. TO",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 492,
                                                                columnNumber: 38
                                                            }, this),
                                                            "ACCESS GALLERY"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 480,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 457,
                                                columnNumber: 17
                                            }, this),
                                            [
                                                {
                                                    speed: 1.1,
                                                    opacity: 0.5,
                                                    scale: 0.54
                                                },
                                                {
                                                    speed: 1.25,
                                                    opacity: 0.35,
                                                    scale: 0.57
                                                },
                                                {
                                                    speed: 1.4,
                                                    opacity: 0.2 - galleryBoxOpacity,
                                                    scale: 0.6
                                                }
                                            ].map(({ speed: speed_1, opacity: opacity_1, scale: scale_1 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "col-start-1 row-start-1 size-[65dvh] pointer-events-none",
                                                    spacing: 9,
                                                    dotSize: 4.5,
                                                    color: "#000",
                                                    radius: 0,
                                                    scale: scale_1,
                                                    style: {
                                                        opacity: opacity_1,
                                                        rotate: `${25 + degrees * speed_1}deg`
                                                    }
                                                }, speed_1, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 512,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 456,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 394,
                                columnNumber: 9
                            }, this),
                            phase === 2 && imageBase64 && !isPreparing && !cameraOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                onClick: ()=>{
                                    setHovered(null);
                                    void submitImage();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 519,
                                columnNumber: 71
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 393,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "status",
                        className: "sr-only",
                        children: imageBase64 ? "Image ready for analysis." : ""
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 524,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "image/*",
                        onChange: handleGallerySelect,
                        className: "hidden"
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 529,
                        columnNumber: 5
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `
            fixed inset-0 z-[100]
            flex-col items-center justify-center
            bg-black/90
            ${cameraOpen ? "flex" : "hidden"}
        `,
                        role: "dialog",
                        "aria-modal": "true",
                        "aria-label": "Camera capture",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-6 text-sm tracking-widest text-white",
                                children: cameraReady ? "POSITION YOUR FACE IN THE FRAME" : "WAITING FOR CAMERA ACCESS"
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 538,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                ref: videoRef,
                                autoPlay: true,
                                playsInline: true,
                                muted: true,
                                onPlaying: ()=>setCameraReady(true),
                                className: "\n                w-[min(90vw,720px)]\n                max-h-[65dvh]\n                object-contain\n                rounded-sm\n                bg-black\n            "
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 542,
                                columnNumber: 9
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-8 flex items-center gap-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: closeCamera,
                                        className: "text-white text-sm cursor-pointer",
                                        children: "CANCEL"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 552,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: handleCapture,
                                        disabled: !cameraReady,
                                        "aria-label": "Capture photo",
                                        className: "\n                    size-16\n                    rounded-full\n                    border-4 border-white\n                    bg-white\n                    cursor-pointer\n                    transition-transform\n                    hover:scale-90\n                    disabled:opacity-40\n                    disabled:cursor-not-allowed\n                "
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 556,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 550,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 532,
                        columnNumber: 5
                    }, this),
                    imageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        className: "absolute bottom-20 left-1/2 -translate-x-1/2 text-sm text-red-500",
                        children: imageError
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 571,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 323,
                columnNumber: 5
            }, this),
            isPreparing && typeof document !== "undefined" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[200] grid place-items-center bg-[#dedede] font-roobert select-none",
                role: "status",
                "aria-live": "polite",
                children: [
                    [
                        {
                            speed: 1.1,
                            opacity: 0.35,
                            scale: 0.70
                        },
                        {
                            speed: 1.25,
                            opacity: 0.20,
                            scale: 0.85
                        },
                        {
                            speed: 1.4,
                            opacity: 0.10,
                            scale: 1.00
                        }
                    ].map(({ speed: speed_2, opacity: opacity_2, scale: scale_2 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            className: "col-start-1 row-start-1 size-[min(45dvh,75dvw)] pointer-events-none",
                            spacing: 8,
                            dotSize: 2,
                            color: "#A0AEC0",
                            radius: 0,
                            scale: scale_2,
                            style: {
                                opacity: opacity_2,
                                rotate: `${130 + degrees * speed_2}deg`
                            }
                        }, speed_2, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 594,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-start-1 row-start-1 z-10 text-[14px] font-medium tracking-tight text-[#1A1B1C] whitespace-nowrap",
                        children: "PREPARING YOUR ANALYSIS ..."
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 599,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 577,
                columnNumber: 69
            }, this), document.body)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 322,
        columnNumber: 10
    }, this);
}
_s(TestingPage, "fEG7DPOpQ5yMgNiq0+BM6y/wtyc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayout"]
    ];
});
_c = TestingPage;
var _c;
__turbopack_context__.k.register(_c, "TestingPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DiscoverDiamond.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DiscoverDiamond
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function DiscoverDiamond(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(51);
    if ($[0] !== "3fd741801e0559a2620751a7a4604a8581a147e2ef60176a5ab7ffdac577101d") {
        for(let $i = 0; $i < 51; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3fd741801e0559a2620751a7a4604a8581a147e2ef60176a5ab7ffdac577101d";
    }
    const { hovered, setHovered, onClick, useDottedBorderBox: t1 } = t0;
    const useDottedBorderBox = t1 === undefined ? true : t1;
    const t2 = hovered !== "discover";
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            0.8,
            0.39
        ];
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    let t4;
    if ($[2] !== t2) {
        t4 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 500,
            reverse: t2,
            endCoords: t3
        };
        $[2] = t2;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t4);
    const t5 = hovered !== "test";
    let t6;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [
            1
        ];
        $[4] = t6;
    } else {
        t6 = $[4];
    }
    let t7;
    if ($[5] !== t5) {
        t7 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 500,
            reverse: t5,
            endCoords: t6
        };
        $[5] = t5;
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t7);
    let t8;
    if ($[7] !== push || $[8] !== useDottedBorderBox || $[9] !== x) {
        t8 = useDottedBorderBox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid pointer-events-none",
            style: {
                transform: `translateX(${-push * 75}%)`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#999999",
                    radius: 0,
                    scale: 1
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                    lineNumber: 72,
                    columnNumber: 8
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#bbbbbb",
                    radius: 0,
                    scale: 1 + x / 8,
                    style: {
                        opacity: x
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                    lineNumber: 72,
                    columnNumber: 160
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#dddddd",
                    radius: 0,
                    scale: 1 + x / 4,
                    style: {
                        opacity: x
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                    lineNumber: 74,
                    columnNumber: 12
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 70,
            columnNumber: 32
        }, this);
        $[7] = push;
        $[8] = useDottedBorderBox;
        $[9] = x;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    const t9 = `
                    absolute flex flex-row items-center select-none
                    ${useDottedBorderBox ? "left-13 top-1/2 -translate-y-1/2" : "left-13 bottom-10"}
                `;
    const t10 = `translateX(${-push * 175}%)`;
    let t11;
    if ($[11] !== t10) {
        t11 = {
            transform: t10
        };
        $[11] = t10;
        $[12] = t11;
    } else {
        t11 = $[12];
    }
    let t12;
    let t13;
    let t14;
    let t15;
    if ($[13] !== setHovered) {
        t12 = ({
            "DiscoverDiamond[<button>.onMouseEnter]": ()=>setHovered("discover")
        })["DiscoverDiamond[<button>.onMouseEnter]"];
        t13 = ({
            "DiscoverDiamond[<button>.onMouseLeave]": ()=>setHovered(null)
        })["DiscoverDiamond[<button>.onMouseLeave]"];
        t14 = ({
            "DiscoverDiamond[<button>.onFocus]": ()=>setHovered("discover")
        })["DiscoverDiamond[<button>.onFocus]"];
        t15 = ({
            "DiscoverDiamond[<button>.onBlur]": ()=>setHovered(null)
        })["DiscoverDiamond[<button>.onBlur]"];
        $[13] = setHovered;
        $[14] = t12;
        $[15] = t13;
        $[16] = t14;
        $[17] = t15;
    } else {
        t12 = $[14];
        t13 = $[15];
        t14 = $[16];
        t15 = $[17];
    }
    const t16 = 1 + x;
    let t17;
    if ($[18] !== t16) {
        t17 = {
            scale: t16
        };
        $[18] = t16;
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    const t18 = 1 - y;
    let t19;
    if ($[20] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                                    w-0 h-0\n                                    border-t-[5px] border-t-transparent\n                                    border-b-[5px] border-b-transparent\n                                    border-r-[8px] border-r-black\n                                    -rotate-45\n                                ",
            style: {
                scale: t18
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[20] = t18;
        $[21] = t19;
    } else {
        t19 = $[21];
    }
    let t20;
    if ($[22] !== t17 || $[23] !== t19) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
            style: t17,
            children: t19
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 151,
            columnNumber: 11
        }, this);
        $[22] = t17;
        $[23] = t19;
        $[24] = t20;
    } else {
        t20 = $[24];
    }
    const t21 = 1 + x * 0.4;
    let t22;
    if ($[25] !== x) {
        t22 = {
            opacity: x
        };
        $[25] = x;
        $[26] = t22;
    } else {
        t22 = $[26];
    }
    let t23;
    if ($[27] !== t21 || $[28] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-8 rotate-45",
            spacing: 4,
            dotSize: 1.5,
            color: "#999999",
            radius: 0,
            scale: t21,
            style: t22
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 171,
            columnNumber: 11
        }, this);
        $[27] = t21;
        $[28] = t22;
        $[29] = t23;
    } else {
        t23 = $[29];
    }
    let t24;
    if ($[30] !== t20 || $[31] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative size-8 shrink-0 grid place-items-center pointer-events-none",
            children: [
                t20,
                t23
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[30] = t20;
        $[31] = t23;
        $[32] = t24;
    } else {
        t24 = $[32];
    }
    let t25;
    if ($[33] !== useDottedBorderBox || $[34] !== x) {
        t25 = useDottedBorderBox ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
                style: {
                    transform: `translateX(${x * 30}px)`
                },
                children: "DISCOVER A.I."
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 189,
                columnNumber: 34
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 189,
            columnNumber: 32
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
                style: {
                    transform: `translateX(${x * 30}px)`
                },
                children: "BACK"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 191,
                columnNumber: 37
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 191,
            columnNumber: 35
        }, this);
        $[33] = useDottedBorderBox;
        $[34] = x;
        $[35] = t25;
    } else {
        t25 = $[35];
    }
    let t26;
    if ($[36] !== onClick || $[37] !== t12 || $[38] !== t13 || $[39] !== t14 || $[40] !== t15 || $[41] !== t24 || $[42] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "relative flex flex-row items-center gap-5 discover--container cursor-pointer",
            onMouseEnter: t12,
            onMouseLeave: t13,
            onFocus: t14,
            onBlur: t15,
            onClick: onClick,
            type: "button",
            children: [
                t24,
                t25
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 202,
            columnNumber: 11
        }, this);
        $[36] = onClick;
        $[37] = t12;
        $[38] = t13;
        $[39] = t14;
        $[40] = t15;
        $[41] = t24;
        $[42] = t25;
        $[43] = t26;
    } else {
        t26 = $[43];
    }
    let t27;
    if ($[44] !== t11 || $[45] !== t26 || $[46] !== t9) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            style: t11,
            children: t26
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 216,
            columnNumber: 11
        }, this);
        $[44] = t11;
        $[45] = t26;
        $[46] = t9;
        $[47] = t27;
    } else {
        t27 = $[47];
    }
    let t28;
    if ($[48] !== t27 || $[49] !== t8) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t8,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 226,
            columnNumber: 11
        }, this);
        $[48] = t27;
        $[49] = t8;
        $[50] = t28;
    } else {
        t28 = $[50];
    }
    return t28;
}
_s(DiscoverDiamond, "kLQNyAWiPkMKDhV0y5uzWoWpjqs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = DiscoverDiamond;
var _c;
__turbopack_context__.k.register(_c, "DiscoverDiamond");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DottedBorderBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function calculateDots(dimensions, spacing, dotSize, radius) {
    const inset = dotSize / 2;
    const width = dimensions.width - dotSize;
    const height = dimensions.height - dotSize;
    if (width <= 0 || height <= 0 || spacing <= 0 || dotSize <= 0 || !Number.isFinite(spacing) || !Number.isFinite(dotSize) || !Number.isFinite(radius)) {
        return [];
    }
    const r = Math.min(Math.max(0, radius - inset), width / 2, height / 2);
    const corners = [
        {
            x: inset + r,
            y: inset + r
        },
        {
            x: inset + width - r,
            y: inset + r
        },
        {
            x: inset + width - r,
            y: inset + height - r
        },
        {
            x: inset + r,
            y: inset + height - r
        }
    ];
    const positions = [];
    const halfArc = Math.PI * r / 4;
    for(let i = 0; i < 4; i++){
        const start = corners[i];
        const end = corners[(i + 1) % 4];
        const startAngle = -3 * Math.PI / 4 + i * Math.PI / 2;
        const tangentAngle = startAngle + Math.PI / 4;
        const straightLength = Math.hypot(end.x - start.x, end.y - start.y);
        const segmentLength = straightLength + 2 * halfArc;
        const intervals = Math.max(1, Math.round(segmentLength / spacing));
        for(let j = 0; j < intervals; j++){
            const distance = j * segmentLength / intervals;
            // Second half of the starting corner
            if (r > 0 && distance < halfArc) {
                const angle = startAngle + distance / r;
                positions.push({
                    x: start.x + Math.cos(angle) * r,
                    y: start.y + Math.sin(angle) * r
                });
            } else if (distance < halfArc + straightLength) {
                const t = (distance - halfArc) / straightLength;
                positions.push({
                    x: start.x + (end.x - start.x) * t + Math.cos(tangentAngle) * r,
                    y: start.y + (end.y - start.y) * t + Math.sin(tangentAngle) * r
                });
            } else if (r > 0) {
                const angle = tangentAngle + (distance - halfArc - straightLength) / r;
                positions.push({
                    x: end.x + Math.cos(angle) * r,
                    y: end.y + Math.sin(angle) * r
                });
            }
        }
    }
    return positions;
}
function DottedBorderBox(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(36);
    if ($[0] !== "29f923ca2f6baef7af933ded360bb1e27d6b0f531f94850ecb2de190f59c6f55") {
        for(let $i = 0; $i < 36; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "29f923ca2f6baef7af933ded360bb1e27d6b0f531f94850ecb2de190f59c6f55";
    }
    const { children, className: t1, spacing: t2, dotSize: t3, color: t4, radius: t5, useDisplayHeight: t6, width, height, scale: t7, style } = t0;
    const className = t1 === undefined ? "" : t1;
    const spacing = t2 === undefined ? 14 : t2;
    const dotSize = t3 === undefined ? 3 : t3;
    const color = t4 === undefined ? "currentColor" : t4;
    const radius = t5 === undefined ? 16 : t5;
    const useDisplayHeight = t6 === undefined ? false : t6;
    const scale = t7 === undefined ? 1 : t7;
    const boxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t8;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t8 = {
            width: 0,
            height: 0
        };
        $[1] = t8;
    } else {
        t8 = $[1];
    }
    const [dimensions, setDimensions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t8);
    let t10;
    let t9;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = ({
            "DottedBorderBox[useEffect()]": ()=>{
                const box = boxRef.current;
                if (!box) {
                    return;
                }
                const observer = new ResizeObserver(()=>{
                    const width_0 = box.clientWidth;
                    const height_0 = box.clientHeight;
                    setDimensions({
                        "DottedBorderBox[useEffect() > <anonymous> > setDimensions()]": (previous)=>{
                            if (previous.width === width_0 && previous.height === height_0) {
                                return previous;
                            }
                            return {
                                width: width_0,
                                height: height_0
                            };
                        }
                    }["DottedBorderBox[useEffect() > <anonymous> > setDimensions()]"]);
                });
                observer.observe(box);
                return ()=>observer.disconnect();
            }
        })["DottedBorderBox[useEffect()]"];
        t10 = [];
        $[2] = t10;
        $[3] = t9;
    } else {
        t10 = $[2];
        t9 = $[3];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t9, t10);
    let t11;
    if ($[4] !== dimensions || $[5] !== dotSize || $[6] !== radius || $[7] !== spacing) {
        t11 = calculateDots(dimensions, spacing, dotSize, radius);
        $[4] = dimensions;
        $[5] = dotSize;
        $[6] = radius;
        $[7] = spacing;
        $[8] = t11;
    } else {
        t11 = $[8];
    }
    const dots = t11;
    let t12;
    if ($[9] !== useDisplayHeight) {
        t12 = function resolveDimension(value) {
            if (value === undefined) {
                return;
            }
            if (useDisplayHeight) {
                if (value < 0 || value > 1) {
                    throw new RangeError("Display-relative dimensions must be between 0 and 1.");
                }
                return `${value * 100}vh`;
            }
            return `${value}px`;
        };
        $[9] = useDisplayHeight;
        $[10] = t12;
    } else {
        t12 = $[10];
    }
    const resolveDimension = t12;
    const t13 = `relative ${className}`;
    let t14;
    if ($[11] !== resolveDimension || $[12] !== width) {
        t14 = resolveDimension(width);
        $[11] = resolveDimension;
        $[12] = width;
        $[13] = t14;
    } else {
        t14 = $[13];
    }
    let t15;
    if ($[14] !== height || $[15] !== resolveDimension) {
        t15 = resolveDimension(height);
        $[14] = height;
        $[15] = resolveDimension;
        $[16] = t15;
    } else {
        t15 = $[16];
    }
    let t16;
    if ($[17] !== scale || $[18] !== style || $[19] !== t14 || $[20] !== t15) {
        t16 = {
            width: t14,
            height: t15,
            scale,
            transformOrigin: "center",
            ...style
        };
        $[17] = scale;
        $[18] = style;
        $[19] = t14;
        $[20] = t15;
        $[21] = t16;
    } else {
        t16 = $[21];
    }
    let t17;
    if ($[22] !== color || $[23] !== dotSize || $[24] !== dots) {
        let t18;
        if ($[26] !== color || $[27] !== dotSize) {
            t18 = ({
                "DottedBorderBox[dots.map()]": (dot, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: dot.x,
                        cy: dot.y,
                        r: dotSize / 2,
                        fill: color
                    }, index, false, {
                        fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
                        lineNumber: 239,
                        columnNumber: 56
                    }, this)
            })["DottedBorderBox[dots.map()]"];
            $[26] = color;
            $[27] = dotSize;
            $[28] = t18;
        } else {
            t18 = $[28];
        }
        t17 = dots.map(t18);
        $[22] = color;
        $[23] = dotSize;
        $[24] = dots;
        $[25] = t17;
    } else {
        t17 = $[25];
    }
    let t18;
    if ($[29] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            className: "pointer-events-none absolute inset-0 h-full w-full",
            "aria-hidden": "true",
            children: t17
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
            lineNumber: 257,
            columnNumber: 11
        }, this);
        $[29] = t17;
        $[30] = t18;
    } else {
        t18 = $[30];
    }
    let t19;
    if ($[31] !== children || $[32] !== t13 || $[33] !== t16 || $[34] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: boxRef,
            className: t13,
            style: t16,
            children: [
                children,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
            lineNumber: 265,
            columnNumber: 11
        }, this);
        $[31] = children;
        $[32] = t13;
        $[33] = t16;
        $[34] = t18;
        $[35] = t19;
    } else {
        t19 = $[35];
    }
    return t19;
}
_s(DottedBorderBox, "0tbtBIKmewbEQEseqqd4xZz3PZE=");
_c = DottedBorderBox;
var _c;
__turbopack_context__.k.register(_c, "DottedBorderBox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/TestDiamond.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TestDiamond
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function TestDiamond(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(53);
    if ($[0] !== "702b5dc031346795db9e8554c3c6a8c3fc7b88f3355b9312f6983275e750e681") {
        for(let $i = 0; $i < 53; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "702b5dc031346795db9e8554c3c6a8c3fc7b88f3355b9312f6983275e750e681";
    }
    const { hovered, setHovered, onClick, useDottedBorderBox: t1 } = t0;
    const useDottedBorderBox = t1 === undefined ? true : t1;
    const t2 = hovered !== "test";
    let t3;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = [
            0.8,
            0.39
        ];
        $[1] = t3;
    } else {
        t3 = $[1];
    }
    let t4;
    if ($[2] !== t2) {
        t4 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 500,
            reverse: t2,
            endCoords: t3
        };
        $[2] = t2;
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t4);
    const t5 = hovered !== "discover";
    let t6;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t6 = [
            1
        ];
        $[4] = t6;
    } else {
        t6 = $[4];
    }
    let t7;
    if ($[5] !== t5) {
        t7 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 500,
            reverse: t5,
            endCoords: t6
        };
        $[5] = t5;
        $[6] = t7;
    } else {
        t7 = $[6];
    }
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t7);
    let t8;
    if ($[7] !== push || $[8] !== useDottedBorderBox || $[9] !== x) {
        t8 = useDottedBorderBox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid pointer-events-none",
            style: {
                transform: `translateX(${push * 75}%)`
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#999999",
                    radius: 0,
                    scale: 1
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                    lineNumber: 72,
                    columnNumber: 8
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#bbbbbb",
                    radius: 0,
                    scale: 1 + x / 8,
                    style: {
                        opacity: x
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                    lineNumber: 72,
                    columnNumber: 160
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                    spacing: 8,
                    dotSize: 2.5,
                    color: "#dddddd",
                    radius: 0,
                    scale: 1 + x / 4,
                    style: {
                        opacity: x
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                    lineNumber: 74,
                    columnNumber: 12
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 70,
            columnNumber: 32
        }, this);
        $[7] = push;
        $[8] = useDottedBorderBox;
        $[9] = x;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    const t9 = `
                    absolute flex flex-row items-center select-none
                    ${useDottedBorderBox ? "right-13 top-1/2 -translate-y-1/2" : "right-13 bottom-10"}
                `;
    const t10 = `translateX(${push * 175}%)`;
    let t11;
    if ($[11] !== t10) {
        t11 = {
            transform: t10
        };
        $[11] = t10;
        $[12] = t11;
    } else {
        t11 = $[12];
    }
    let t12;
    let t13;
    let t14;
    let t15;
    if ($[13] !== setHovered) {
        t12 = ({
            "TestDiamond[<button>.onMouseEnter]": ()=>setHovered("test")
        })["TestDiamond[<button>.onMouseEnter]"];
        t13 = ({
            "TestDiamond[<button>.onMouseLeave]": ()=>setHovered(null)
        })["TestDiamond[<button>.onMouseLeave]"];
        t14 = ({
            "TestDiamond[<button>.onFocus]": ()=>setHovered("test")
        })["TestDiamond[<button>.onFocus]"];
        t15 = ({
            "TestDiamond[<button>.onBlur]": ()=>setHovered(null)
        })["TestDiamond[<button>.onBlur]"];
        $[13] = setHovered;
        $[14] = t12;
        $[15] = t13;
        $[16] = t14;
        $[17] = t15;
    } else {
        t12 = $[14];
        t13 = $[15];
        t14 = $[16];
        t15 = $[17];
    }
    const t16 = `translateX(${-x * 30}px)`;
    let t17;
    if ($[18] !== t16) {
        t17 = {
            transform: t16
        };
        $[18] = t16;
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    const t18 = useDottedBorderBox ? "TAKE TEST" : "PROCEED";
    let t19;
    if ($[20] !== t17 || $[21] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
            style: t17,
            children: t18
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 141,
            columnNumber: 11
        }, this);
        $[20] = t17;
        $[21] = t18;
        $[22] = t19;
    } else {
        t19 = $[22];
    }
    const t20 = 1 + x;
    let t21;
    if ($[23] !== t20) {
        t21 = {
            scale: t20
        };
        $[23] = t20;
        $[24] = t21;
    } else {
        t21 = $[24];
    }
    const t22 = 1 - y;
    let t23;
    if ($[25] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                                    w-0 h-0\n                                    border-t-[5px] border-t-transparent\n                                    border-b-[5px] border-b-transparent\n                                    border-l-[8px] border-l-black\n                                    -rotate-45\n                                ",
            style: {
                scale: t22
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 162,
            columnNumber: 11
        }, this);
        $[25] = t22;
        $[26] = t23;
    } else {
        t23 = $[26];
    }
    let t24;
    if ($[27] !== t21 || $[28] !== t23) {
        t24 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
            style: t21,
            children: t23
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 172,
            columnNumber: 11
        }, this);
        $[27] = t21;
        $[28] = t23;
        $[29] = t24;
    } else {
        t24 = $[29];
    }
    const t25 = 1 + x * 0.4;
    let t26;
    if ($[30] !== x) {
        t26 = {
            opacity: x
        };
        $[30] = x;
        $[31] = t26;
    } else {
        t26 = $[31];
    }
    let t27;
    if ($[32] !== t25 || $[33] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-8 rotate-45",
            spacing: 4,
            dotSize: 1.5,
            color: "#999999",
            radius: 0,
            scale: t25,
            style: t26
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 192,
            columnNumber: 11
        }, this);
        $[32] = t25;
        $[33] = t26;
        $[34] = t27;
    } else {
        t27 = $[34];
    }
    let t28;
    if ($[35] !== t24 || $[36] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative size-8 shrink-0 grid place-items-center pointer-events-none",
            children: [
                t24,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 201,
            columnNumber: 11
        }, this);
        $[35] = t24;
        $[36] = t27;
        $[37] = t28;
    } else {
        t28 = $[37];
    }
    let t29;
    if ($[38] !== onClick || $[39] !== t12 || $[40] !== t13 || $[41] !== t14 || $[42] !== t15 || $[43] !== t19 || $[44] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "relative flex flex-row items-center gap-5 test--container cursor-pointer",
            onMouseEnter: t12,
            onMouseLeave: t13,
            onFocus: t14,
            onBlur: t15,
            onClick: onClick,
            type: "button",
            children: [
                t19,
                t28
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[38] = onClick;
        $[39] = t12;
        $[40] = t13;
        $[41] = t14;
        $[42] = t15;
        $[43] = t19;
        $[44] = t28;
        $[45] = t29;
    } else {
        t29 = $[45];
    }
    let t30;
    if ($[46] !== t11 || $[47] !== t29 || $[48] !== t9) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            style: t11,
            children: t29
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 224,
            columnNumber: 11
        }, this);
        $[46] = t11;
        $[47] = t29;
        $[48] = t9;
        $[49] = t30;
    } else {
        t30 = $[49];
    }
    let t31;
    if ($[50] !== t30 || $[51] !== t8) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t8,
                t30
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 234,
            columnNumber: 11
        }, this);
        $[50] = t30;
        $[51] = t8;
        $[52] = t31;
    } else {
        t31 = $[52];
    }
    return t31;
}
_s(TestDiamond, "kLQNyAWiPkMKDhV0y5uzWoWpjqs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = TestDiamond;
var _c;
__turbopack_context__.k.register(_c, "TestDiamond");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/context/AnalysisContext.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AnalysisProvider",
    ()=>AnalysisProvider,
    "useAnalysis",
    ()=>useAnalysis
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const AnalysisContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function AnalysisProvider(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "4fab989fa89d93753d3a67ac4a011f9a963df225373fcbd4946d63100d6ab828") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4fab989fa89d93753d3a67ac4a011f9a963df225373fcbd4946d63100d6ab828";
    }
    const { children } = t0;
    const [analysisData, setAnalysisData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    let t1;
    if ($[1] !== analysisData) {
        t1 = {
            analysisData,
            setAnalysisData
        };
        $[1] = analysisData;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    const value = t1;
    let t2;
    if ($[3] !== children || $[4] !== value) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnalysisContext.Provider, {
            value: value,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/context/AnalysisContext.tsx",
            lineNumber: 43,
            columnNumber: 10
        }, this);
        $[3] = children;
        $[4] = value;
        $[5] = t2;
    } else {
        t2 = $[5];
    }
    return t2;
}
_s(AnalysisProvider, "T04klUadlniV4iesR6D6M24JqW4=");
_c = AnalysisProvider;
function useAnalysis() {
    _s1();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(1);
    if ($[0] !== "4fab989fa89d93753d3a67ac4a011f9a963df225373fcbd4946d63100d6ab828") {
        for(let $i = 0; $i < 1; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "4fab989fa89d93753d3a67ac4a011f9a963df225373fcbd4946d63100d6ab828";
    }
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AnalysisContext);
    if (!context) {
        throw new Error("useAnalysis must be used within AnalysisProvider");
    }
    return context;
}
_s1(useAnalysis, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "AnalysisProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=src_19fzir7-w8hrl._.js.map