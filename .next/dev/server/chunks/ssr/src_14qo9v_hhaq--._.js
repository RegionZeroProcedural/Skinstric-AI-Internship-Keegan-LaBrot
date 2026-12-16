(()=>{"use strict";module.exports=["[project]/src/app/testing/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TestingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-ssr] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LayoutContext.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AnalysisContext.tsx [app-ssr] (ecmascript)");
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
// A stationary mask clips the translated text without changing its layout.
function TextReveal({ offset, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "block overflow-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block",
            style: {
                transform: `translateY(${offset}%)`
            },
            children: children
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 33,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 32,
        columnNumber: 9
    }, this);
}
function CameraTips({ captured = false, offset }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `absolute bottom-[12%] max-sm:bottom-24 inset-x-4 flex flex-col items-center gap-4 text-center text-[11px] tracking-tight ${captured ? "text-white" : "text-current"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                    offset: offset,
                    children: "TO GET BETTER RESULTS MAKE SURE TO HAVE"
                }, void 0, false, {
                    fileName: "[project]/src/app/testing/page.tsx",
                    lineNumber: 43,
                    columnNumber: 16
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 43,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap justify-center gap-x-6 gap-y-2",
                children: [
                    "NEUTRAL EXPRESSION",
                    "FRONTAL POSE",
                    "ADEQUATE LIGHTING"
                ].map((tip)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: `size-[6px] rotate-45 border border-current ${captured ? "bg-current" : ""}`
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 47,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                offset: offset,
                                children: tip
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 48,
                                columnNumber: 25
                            }, this)
                        ]
                    }, tip, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 46,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 44,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 42,
        columnNumber: 9
    }, this);
}
// All parts of an adaptive control inherit the same foreground color.
// A small opposite-color halo helps on busy or mixed-brightness backgrounds.
const cameraControlStyle = {
    color: "var(--camera-ink, #FFFFFF)",
    textShadow: "none",
    filter: "drop-shadow(0 0 1px var(--camera-halo, #000000)) drop-shadow(0 0 1px var(--camera-halo, #000000))"
};
// Reuse the original diamond components without reproducing their markup or animation.
// Each camera button gets independent hover state so the other button stays in place.
function CameraDiamond({ direction, text, onClick, adaptiveContrast = true }) {
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const Diamond = direction === "left" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "contents",
        "data-camera-diamond": adaptiveContrast ? "" : undefined,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Diamond, {
            hovered: hovered,
            setHovered: setHovered,
            useDottedBorderBox: false,
            text: text,
            onClick: ()=>{
                setHovered(null);
                onClick();
            }
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 77,
            columnNumber: 13
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 76,
        columnNumber: 9
    }, this);
}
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
    // Keep the API result in the shared provider, not this route's local state.
    const { setAnalysisData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAnalysis"])();
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isNavigating, startNavigation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTransition"])();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const isPreparing = phase === 3 || isAnalyzing || isNavigating;
    const analysisRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // The same normalized reveal drives every text mask on this page.
    // Only one transition may be pending, including rapid double clicks.
    const [textVisible, setTextVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isExiting, setIsExiting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cameraStage, setCameraStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("idle");
    const permissionOpen = cameraStage === "permission" && !isExiting;
    const [permissionOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !permissionOpen,
        endCoords: [
            1
        ],
        strength: 4
    });
    const pendingExitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const leavingPageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [routeAnim] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeIn",
        duration: 800,
        reverse: !textVisible,
        endCoords: [
            1
        ],
        strength: 5
    });
    const textOffset = (1 - Math.min(1, Math.max(0, routeAnim))) * 110;
    // TEMPORARY TOUCH DIAGNOSTICS: records the actual DOM target and handler path.
    const [touchDebugLines, setTouchDebugLines] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const addTouchDebug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((message)=>{
        const stamp = new Date().toLocaleTimeString();
        setTouchDebugLines((previous)=>[
                ...previous.slice(-7),
                `${stamp} ${message}`
            ]);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const describeElement = (element)=>{
            if (!element) return "none";
            const button = element.closest("button");
            const label = button?.textContent?.trim().replace(/\s+/g, " ");
            return `${element.tagName.toLowerCase()}.${String(element.className || "").toString().split(/\s+/).filter(Boolean).slice(0, 2).join(".")}` + (button ? ` button="${label}"` : " no-button");
        };
        const logPoint = (kind, x, y, target)=>{
            const eventElement = target instanceof Element ? target : null;
            const pointElement = document.elementFromPoint(x, y);
            const main = document.querySelector("main.testing");
            addTouchDebug(`${kind} x=${Math.round(x)} y=${Math.round(y)} ` + `event:${describeElement(eventElement)} ` + `hit:${describeElement(pointElement)} ` + `inert=${main?.hasAttribute("inert") ?? "no-main"} ` + `phase=${phase} stage=${stage} exiting=${isExiting} ` + `submitting=${isSubmitting} preparing=${isPreparing}`);
        };
        const onPointerDown = (event)=>{
            logPoint(`pointerdown/${event.pointerType}`, event.clientX, event.clientY, event.target);
        };
        const onPointerUp = (event)=>{
            logPoint(`pointerup/${event.pointerType}`, event.clientX, event.clientY, event.target);
        };
        const onTouchStart = (event)=>{
            const touch = event.changedTouches[0];
            if (touch) logPoint("touchstart", touch.clientX, touch.clientY, event.target);
        };
        const onClick = (event)=>{
            logPoint(`click/detail-${event.detail}`, event.clientX, event.clientY, event.target);
        };
        document.addEventListener("pointerdown", onPointerDown, true);
        document.addEventListener("pointerup", onPointerUp, true);
        document.addEventListener("touchstart", onTouchStart, true);
        document.addEventListener("click", onClick, true);
        return ()=>{
            document.removeEventListener("pointerdown", onPointerDown, true);
            document.removeEventListener("pointerup", onPointerUp, true);
            document.removeEventListener("touchstart", onTouchStart, true);
            document.removeEventListener("click", onClick, true);
        };
    }, [
        phase,
        stage,
        isExiting,
        isSubmitting,
        isPreparing,
        addTouchDebug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        addTouchDebug(`RENDER phase=${phase} stage=${stage}`);
    }, [
        phase,
        stage,
        addTouchDebug
    ]);
    const runAfterTextExit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((action, leavePage = false, _finishEntrance = false)=>{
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
    const cancelTextExit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        pendingExitRef.current = null;
        setIsExiting(false);
        setTextVisible(true);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const frame = requestAnimationFrame(()=>{
            if (!pendingExitRef.current && !leavingPageRef.current) setTextVisible(true);
        });
        return ()=>cancelAnimationFrame(frame);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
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
    }, [
        routeAnim,
        textVisible,
        isExiting,
        permissionOpacity
    ]);
    const [imageDataUrl, setImageDataUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [imageError, setImageError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [cameraStream, setCameraStream] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Freeze the captured frame while the live-screen labels exit.
    const [capturePending, setCapturePending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const cameraOpen = cameraStage !== "idle";
    const showCameraScreen = cameraStage === "loading" || cameraStage === "live" || cameraStage === "captured";
    const hasVideo = phase === 2 && showCameraScreen && cameraStage !== "captured";
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraScreenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const streamRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const galleryReadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Sample the displayed camera/photo behind each control independently.
    // One small offscreen canvas is shared by every button, with no React
    // state updates or changes to the actual captured image.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (phase !== 2 || cameraStage !== "live" && cameraStage !== "captured") return;
        const screen = cameraScreenRef.current;
        if (!screen) return;
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d", {
            willReadFrequently: true
        });
        if (!context) return;
        // Convert sRGB channels to linear light for relative luminance.
        const linear = Array.from({
            length: 256
        }, (_, value)=>{
            const channel = value / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        function sampleContrast() {
            if (!screen || !context) return;
            const video = cameraStage === "live" && !capturePending ? videoRef.current : null;
            const photo = cameraStage === "captured" || capturePending ? screen.querySelector("[data-camera-photo]") : null;
            const source = video ?? photo;
            if (!source || video && video.readyState < 2) return;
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
                context.drawImage(source, (sourceWidth - cropWidth) / 2, (sourceHeight - cropHeight) / 2, cropWidth, cropHeight, 0, 0, width, height);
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
                screen.querySelectorAll("[data-camera-contrast], [data-camera-diamond] button").forEach((control)=>{
                    const rect = control.getBoundingClientRect();
                    // Include the rotating/scaling diamond and moving label.
                    const left = Math.max(0, Math.floor((rect.left - bounds.left - 12) * scaleX));
                    const top = Math.max(0, Math.floor((rect.top - bounds.top - 12) * scaleY));
                    const right = Math.min(width, Math.ceil((rect.right - bounds.left + 12) * scaleX));
                    const bottom = Math.min(height, Math.ceil((rect.bottom - bounds.top + 12) * scaleY));
                    let total = 0;
                    let count = 0;
                    for(let y = top; y < bottom; y++){
                        for(let x = left; x < right; x++){
                            const i = (y * width + x) * 4;
                            total += 0.2126 * linear[pixels[i]] + 0.7152 * linear[pixels[i + 1]] + 0.0722 * linear[pixels[i + 2]];
                            count++;
                        }
                    }
                    if (!count) return;
                    const luminance = total / count;
                    const previous = control.style.getPropertyValue("--camera-ink");
                    // Hysteresis avoids flickering at the black/white boundary.
                    const threshold = previous === "#000000" ? 0.16 : previous === "#FFFFFF" ? 0.20 : 0.18;
                    const darkInk = luminance >= threshold;
                    const ink = darkInk ? "#000000" : "#FFFFFF";
                    if (ink !== previous) {
                        control.style.setProperty("--camera-ink", ink);
                        control.style.setProperty("--camera-halo", darkInk ? "#FFFFFF" : "#000000");
                        control.style.setProperty("--camera-invert", darkInk ? "invert(0)" : "invert(1)");
                    }
                });
            } catch  {
                // During a frame change or unavailable image, retain the last
                // sampled color (or the white/black-halo default).
                context.resetTransform();
            }
        }
        sampleContrast();
        const timer = window.setInterval(sampleContrast, 125);
        return ()=>window.clearInterval(timer);
    }, [
        phase,
        cameraStage,
        imageDataUrl,
        capturePending
    ]);
    // Extract the raw Base64 string without the data URL prefix.
    const imageBase64 = imageDataUrl ? imageDataUrl.split(",")[1] : null;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [location, setLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("name");
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const degrees = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "continuous",
        speed: isPreparing || cameraStage === "loading" ? 8 : 2
    })[0];
    const [cameraHovered, setCameraHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [galleryHovered, setGalleryHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cameraScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [
            0.15
        ],
        strength: 4
    });
    const [cameraBoxOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !cameraHovered,
        endCoords: [
            0.2
        ],
        strength: 4
    });
    const [galleryBoxOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [
            0.2
        ],
        strength: 4
    });
    const [galleryScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !galleryHovered,
        endCoords: [
            0.15
        ],
        strength: 4
    });
    function requestImageAnalysis() {
        if (phase !== 2 || !imageBase64 || isPreparing || isExiting || analysisRequestRef.current) return;
        if (cameraStage !== "idle" && cameraStage !== "captured") return;
        // Stop any in-flight gallery read from changing the selected image.
        galleryReadRef.current++;
        runAfterTextExit(()=>{
            void submitImage();
        });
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
            runAfterTextExit(()=>{
                startNavigation(()=>router.push("/analysis"));
            }, true, true);
        } catch (error) {
            if (request.signal.aborted) return;
            console.error(error);
            setImageError("Unable to process your image. Please try again.");
            runAfterTextExit(()=>setPhase(2)); // Reveal the previous screen on failure.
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
        if (isPreparing || isExiting || cameraStage !== "idle") return;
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
        const readId = ++galleryReadRef.current;
        reader.onload = ()=>{
            if (readId !== galleryReadRef.current) return;
            if (typeof reader.result === "string") {
                setImageDataUrl(reader.result);
                setImageError("");
            }
        };
        reader.onerror = ()=>{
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
    const stopCamera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        // Invalidate any pending getUserMedia request or playback promise.
        cameraRequestRef.current++;
        const stream = streamRef.current;
        streamRef.current = null;
        stream?.getTracks().forEach((track)=>track.stop());
        if (videoRef.current) videoRef.current.srcObject = null;
        setCameraStream(null);
    }, []);
    const closeCamera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        stopCamera();
        cancelTextExit();
        setCapturePending(false);
        setCameraStage("idle");
        setCameraHovered(false);
        setGalleryHovered(false);
    }, [
        stopCamera,
        cancelTextExit
    ]);
    function handleCameraBack() {
        if (isExiting || pendingExitRef.current) return;
        // Release camera hardware immediately, even while the labels exit.
        stopCamera();
        runAfterTextExit(()=>{
            setCapturePending(false);
            setCameraStage("idle");
            setCameraHovered(false);
            setGalleryHovered(false);
        });
    }
    // Called only by the custom ALLOW button (or by RETAKE).
    // The browser still enforces its own permission requirement.
    async function startCamera() {
        if (isPreparing || isExiting || pendingExitRef.current || cameraStage !== "permission" && cameraStage !== "captured") return;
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
        runAfterTextExit(()=>{
            if (cameraStage === "captured") setImageDataUrl(null);
            setCameraStage("loading");
        });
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
            if (requestId !== cameraRequestRef.current) {
                stream.getTracks().forEach((track)=>track.stop());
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
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const video = videoRef.current;
        if (!cameraStream || !video || streamRef.current !== cameraStream) return;
        let cancelled = false;
        const handleVideoFailure = ()=>{
            if (cancelled || streamRef.current !== cameraStream) return;
            closeCamera();
            setImageError("The camera stopped or could not start. Please try again.");
        };
        const tracks = cameraStream.getVideoTracks();
        tracks.forEach((track)=>track.addEventListener("ended", handleVideoFailure));
        video.addEventListener("error", handleVideoFailure);
        video.srcObject = cameraStream;
        void video.play().catch(handleVideoFailure);
        return ()=>{
            cancelled = true;
            tracks.forEach((track)=>track.removeEventListener("ended", handleVideoFailure));
            video.removeEventListener("error", handleVideoFailure);
            if (video.srcObject === cameraStream) video.srcObject = null;
        };
    }, [
        cameraStream,
        closeCamera,
        hasVideo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        return ()=>{
            analysisRequestRef.current?.abort();
            analysisRequestRef.current = null;
            cameraRequestRef.current++;
            galleryReadRef.current++;
            streamRef.current?.getTracks().forEach((track)=>track.stop());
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
            runAfterTextExit(()=>{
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
            runAfterTextExit(()=>router.push("/"), true);
            return;
        }
        galleryReadRef.current++;
        runAfterTextExit(()=>setPhase((previous)=>previous - 1));
    }
    function handleNext() {
        const blocked = [
            isExiting && "isExiting",
            isSubmitting && "isSubmitting",
            stage !== "complete" && `stage=${stage}`,
            phase !== 1 && `phase=${phase}`
        ].filter(Boolean);
        if (blocked.length) {
            addTouchDebug(`handleNext BLOCKED: ${blocked.join(", ")}`);
            return;
        }
        addTouchDebug("handleNext PASSED guard");
        const accepted = runAfterTextExit(()=>{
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
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    location: location.trim()
                })
            });
            if (!response.ok) {
                throw new Error(`API request failed: ${response.status}`);
            }
            const data = await response.json();
            console.log("API Response:", data);
            runAfterTextExit(()=>{
                setStage("complete");
                setIsSubmitting(false);
            });
        } catch (error) {
            console.error(error);
            setError("Unable to submit your information. Please try again.");
            setIsSubmitting(false);
        }
    }
    async function handleSubmit(e) {
        e.preventDefault();
        if (isSubmitting || isExiting || pendingExitRef.current || stage === "complete") return;
        if (stage === "name") {
            if (!name.trim()) return;
            runAfterTextExit(()=>setStage("location"));
            return;
        }
        if (stage === "location") {
            if (!location.trim()) return;
            await submitData();
        }
    }
    const { setPageTitle } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLayout"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setPageTitle("INTRO");
    }, [
        setPageTitle
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            (phase === 1 || phase === 2 && !showCameraScreen) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "relative testing min-h-dvh w-full overflow-hidden font-roobert flex select-none",
                "aria-busy": isPreparing || isExiting,
                inert: isPreparing || isExiting,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-8 max-lg:left-5 top-20 text-[16px] font-semibold",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                            offset: textOffset,
                            children: "TO START ANALYSIS"
                        }, void 0, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 849,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 848,
                        columnNumber: 13
                    }, this),
                    phase === 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "testing-phase-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none",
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
                                        lineNumber: 859,
                                        columnNumber: 21
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 853,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "max-lg:w-[90%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-500 text-[20px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                            offset: textOffset,
                                            children: isSubmitting ? "PROCESSING" : stage === "complete" ? "SUCCESS" : "CLICK TO TYPE"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 879,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 878,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                        offset: textOffset,
                                        children: stage !== "complete" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            "aria-label": stage === "name" ? "Your name" : "Your location",
                                            placeholder: stage === "name" ? "Introduce Yourself" : "Where are you from?",
                                            autoFocus: true,
                                            disabled: isSubmitting || isExiting,
                                            value: stage === "name" ? name : location,
                                            onChange: (e)=>{
                                                if (stage === "name") {
                                                    setName(e.target.value);
                                                } else {
                                                    setLocation(e.target.value);
                                                }
                                            },
                                            className: "w-full text-center placeholder-gray-900 tracking-tighter font-normal text-[70px] max-lg:text-[clamp(28px,8vw,60px)] outline-none caret-black bg-transparent select-text"
                                        }, stage, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 890,
                                            columnNumber: 25
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-[70px] max-lg:text-[clamp(28px,8vw,60px)] tracking-tighter whitespace-nowrap",
                                            children: "Thank you!"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 916,
                                            columnNumber: 25
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 888,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-px w-[30dvw] max-lg:w-5/6 bg-black"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 922,
                                        columnNumber: 17
                                    }, this),
                                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "alert",
                                        className: "mt-4 text-sm text-red-500",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 925,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 874,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                text: "BACK",
                                color: "#1A1B1C",
                                onClick: ()=>{
                                    setHovered(null);
                                    handleBack();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 932,
                                columnNumber: 13
                            }, this),
                            stage === "complete" && !isSubmitting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                text: "PROCEED",
                                color: "#1A1B1C",
                                onClick: ()=>{
                                    addTouchDebug("PROCEED React onClick reached");
                                    setHovered(null);
                                    handleNext();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 945,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 852,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "image-options flex flex-row w-full px-40 max-md:px-6 max-sm:flex-col max-sm:justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 grid place-items-center justify-between w-full max-sm:justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer",
                                                onMouseEnter: ()=>setCameraHovered(true),
                                                onMouseLeave: ()=>setCameraHovered(false),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left",
                                                        onMouseEnter: ()=>setCameraHovered(true),
                                                        onMouseLeave: ()=>setCameraHovered(false),
                                                        onClick: handleCameraClick,
                                                        disabled: isPreparing || cameraOpen,
                                                        "aria-expanded": permissionOpen,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                                                            lineNumber: 977,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 968,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute max-lg:hidden left-[115px] top-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left -rotate-45 pointer-events-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 992,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute option-caption left-[185px] top-[-85px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                            offset: textOffset,
                                                            children: [
                                                                "ALLOW A.I. TO SCAN",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 1001,
                                                                    columnNumber: 51
                                                                }, this),
                                                                "YOUR FACE"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 1000,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 997,
                                                        columnNumber: 25
                                                    }, this),
                                                    (permissionOpen || permissionOpacity > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        role: "dialog",
                                                        inert: !permissionOpen,
                                                        style: {
                                                            opacity: permissionOpacity
                                                        },
                                                        "aria-labelledby": "camera-inquiry-title",
                                                        className: "absolute left-[calc(100%+24px)] top-1/2 -translate-y-1/2 z-30 w-[min(340px,45vw)] bg-[#292929] text-white cursor-default shadow-md max-sm:left-1/2 max-sm:top-[calc(100%+16px)] max-sm:translate-y-0 max-sm:w-[85vw] max-sm:-translate-x-1/2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                id: "camera-inquiry-title",
                                                                className: "min-h-[92px] px-4 py-4 text-[13px] font-semibold",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                                    offset: textOffset,
                                                                    children: "ALLOW A.I. TO ACCESS YOUR CAMERA"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 1016,
                                                                    columnNumber: 37
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 1015,
                                                                columnNumber: 33
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-end border-t border-white/40 text-[12px] font-medium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: closeCamera,
                                                                        className: "px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline",
                                                                        children: "DENY"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1019,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: ()=>void startCamera(),
                                                                        className: "px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline",
                                                                        children: "ALLOW"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1020,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 1018,
                                                                columnNumber: 33
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1008,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 963,
                                                columnNumber: 21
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
                                            ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none",
                                                    spacing: 9,
                                                    dotSize: 4.5,
                                                    color: "#000",
                                                    radius: 0,
                                                    scale: scale,
                                                    style: {
                                                        opacity,
                                                        rotate: `${130 + degrees * speed}deg`
                                                    }
                                                }, speed, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1030,
                                                    columnNumber: 25
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 962,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid place-items-center",
                                        style: {
                                            opacity: 1 - 0.8 * permissionOpacity
                                        },
                                        inert: cameraStage === "permission",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer",
                                                onMouseEnter: ()=>setGalleryHovered(true),
                                                onMouseLeave: ()=>setGalleryHovered(false),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "relative col-start-1 row-start-1 z-10 size-[150px] cursor-pointer text-left",
                                                        onMouseEnter: ()=>setGalleryHovered(true),
                                                        onMouseLeave: ()=>setGalleryHovered(false),
                                                        onClick: handleGalleryClick,
                                                        disabled: isPreparing || cameraOpen,
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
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
                                                            lineNumber: 1059,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1051,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute max-lg:hidden left-[20px] bottom-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left rotate-[135deg] pointer-events-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1074,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute option-caption right-[190px] bottom-[-75px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                            offset: textOffset,
                                                            children: [
                                                                "ALLOW A.I. TO",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 1083,
                                                                    columnNumber: 46
                                                                }, this),
                                                                "ACCESS GALLERY"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 1082,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1079,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1046,
                                                columnNumber: 21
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
                                            ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none",
                                                    spacing: 9,
                                                    dotSize: 4.5,
                                                    color: "#000",
                                                    radius: 0,
                                                    scale: scale,
                                                    style: {
                                                        opacity,
                                                        rotate: `${25 + degrees * speed}deg`
                                                    }
                                                }, speed, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1093,
                                                    columnNumber: 25
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1045,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 961,
                                columnNumber: 13
                            }, this),
                            !cameraOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                text: "BACK",
                                color: "#1A1B1C",
                                onClick: ()=>{
                                    setHovered(null);
                                    handleBack();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1111,
                                columnNumber: 17
                            }, this),
                            phase === 2 && imageBase64 && !isPreparing && !cameraOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                hovered: hovered,
                                setHovered: setHovered,
                                useDottedBorderBox: false,
                                text: "PROCEED",
                                onClick: ()=>{
                                    setHovered(null);
                                    requestImageAnalysis();
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1125,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 960,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "status",
                        className: "sr-only",
                        children: imageBase64 ? "Image ready for analysis." : ""
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1138,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "image/*",
                        onChange: handleGallerySelect,
                        className: "hidden"
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1143,
                        columnNumber: 9
                    }, this),
                    imageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        className: "absolute max-lg:w-[90%] max-lg:text-center bottom-20 left-1/2 -translate-x-1/2 text-sm text-red-500",
                        children: imageError
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1152,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 843,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                "aria-live": "polite",
                className: "fixed left-2 right-2 top-2 z-[99999] max-h-44 overflow-hidden whitespace-pre-wrap break-words rounded bg-black/90 p-2 text-[9px] leading-3 text-white shadow-xl pointer-events-none",
                children: touchDebugLines.join("\\n") || "Touch diagnostics: waiting for events..."
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 1162,
                columnNumber: 5
            }, this),
            phase === 2 && showCameraScreen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                ref: cameraScreenRef,
                className: "fixed inset-0 z-[200] overflow-hidden bg-white font-roobert select-none",
                inert: isExiting,
                "aria-busy": isExiting,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        children: `
                [data-camera-diamond] button {
                    text-shadow: none;
                    filter: brightness(0) var(--camera-invert, invert(1))
                        drop-shadow(0 0 1px var(--camera-halo, #000000));
                }
            `
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1173,
                        columnNumber: 13
                    }, this),
                    cameraStage !== "captured" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: videoRef,
                        autoPlay: true,
                        playsInline: true,
                        muted: true,
                        "aria-hidden": cameraStage === "loading",
                        onPlaying: (event)=>{
                            const video = event.currentTarget;
                            if (video.srcObject === streamRef.current && streamRef.current && video.videoWidth > 0) {
                                if (cameraStage === "loading") {
                                    runAfterTextExit(()=>setCameraStage("live"), false, true);
                                }
                            }
                        },
                        className: `absolute inset-0 size-full object-cover -scale-x-100 ${cameraStage === "loading" || capturePending ? "opacity-0" : ""}`
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1182,
                        columnNumber: 17
                    }, this),
                    cameraStage === "loading" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                role: "status",
                                "aria-live": "polite",
                                className: "absolute inset-0 grid place-items-center bg-white text-[#1A1B1C]",
                                children: [
                                    [
                                        {
                                            speed: 1.1,
                                            opacity: 0.5,
                                            scale: 0.70
                                        },
                                        {
                                            speed: 1.25,
                                            opacity: 0.35,
                                            scale: 0.85
                                        },
                                        {
                                            speed: 1.4,
                                            opacity: 0.20,
                                            scale: 1
                                        }
                                    ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            className: "testing-loading-frame col-start-1 row-start-1 size-[min(50dvh,75dvw)] max-sm:size-[min(65dvh,95dvw)] pointer-events-none",
                                            spacing: 9,
                                            dotSize: 3,
                                            color: "#A0AEC0",
                                            radius: 0,
                                            scale: scale,
                                            style: {
                                                opacity,
                                                rotate: `${130 + degrees * speed}deg`
                                            }
                                        }, speed, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 1208,
                                            columnNumber: 29
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-start-1 row-start-1 z-10 relative grid place-items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                src: camera,
                                                width: 120,
                                                height: 120,
                                                alt: "",
                                                className: "size-[min(15dvh,120px)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1220,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "absolute top-full mt-5 whitespace-nowrap text-[13px] font-medium",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: "SETTING UP CAMERA ..."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1221,
                                                    columnNumber: 109
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1221,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1219,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraTips, {
                                        offset: textOffset
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1223,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1202,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                text: "BACK",
                                direction: "left",
                                onClick: handleCameraBack,
                                adaptiveContrast: false
                            }, "setup-back", false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1225,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1201,
                        columnNumber: 17
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            (cameraStage === "captured" || capturePending) && imageDataUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: imageDataUrl,
                                alt: "Your captured photo",
                                "data-camera-photo": "",
                                fill: true,
                                unoptimized: true,
                                className: "object-cover"
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1230,
                                columnNumber: 25
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 pointer-events-none bg-linear-to-b from-black/25 via-transparent to-black/30"
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1241,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.65)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-5 left-8 flex items-center gap-4 text-[12px] font-semibold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                offset: textOffset,
                                                children: "SKINSTRIC"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1244,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-normal",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: [
                                                        "[ ",
                                                        cameraStage === "captured" ? "ANALYSIS" : "INTRO",
                                                        " ]"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1245,
                                                    columnNumber: 59
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1245,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1243,
                                        columnNumber: 25
                                    }, this),
                                    cameraStage === "live" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleCapture,
                                                "data-camera-contrast": "",
                                                style: cameraControlStyle,
                                                className: "absolute right-8 top-1/2 -translate-y-1/2 max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-[30%] max-sm:translate-y-0 max-sm:mx-auto max-sm:w-fit max-sm:flex-col-reverse flex items-center gap-4 text-[12px] font-semibold cursor-pointer focus-visible:outline focus-visible:outline-offset-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                        offset: textOffset,
                                                        children: "TAKE PICTURE"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1257,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "size-16 rounded-full border border-current grid place-items-center",
                                                        style: {
                                                            backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)"
                                                        },
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "size-12 rounded-full border border-current grid place-items-center",
                                                            style: {
                                                                backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)"
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "23",
                                                                height: "23",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "1.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1261,
                                                                        columnNumber: 49
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                        cx: "12",
                                                                        cy: "13",
                                                                        r: "4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1262,
                                                                        columnNumber: 49
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 1260,
                                                                columnNumber: 45
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 1259,
                                                            columnNumber: 41
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1258,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1250,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "BACK",
                                                direction: "left",
                                                onClick: handleCameraBack
                                            }, "live-back", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1267,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1249,
                                        columnNumber: 29
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                role: "status",
                                                className: "absolute top-[28%] inset-x-0 text-center text-[14px] font-semibold",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: "GREAT SHOT!"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1271,
                                                    columnNumber: 129
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1271,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "RETAKE",
                                                direction: "left",
                                                onClick: handleRetake
                                            }, "captured-retake", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1272,
                                                columnNumber: 33
                                            }, this),
                                            imageBase64 && !isPreparing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "PROCEED",
                                                direction: "right",
                                                onClick: requestImageAnalysis
                                            }, "captured-proceed", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1274,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1270,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraTips, {
                                        captured: cameraStage === "captured",
                                        offset: textOffset
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1278,
                                        columnNumber: 25
                                    }, this),
                                    imageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "alert",
                                        className: "absolute bottom-24 inset-x-4 text-center text-sm bg-black/70 rounded px-3 py-2 mx-auto w-fit",
                                        children: imageError
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1279,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1242,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1228,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 1171,
                columnNumber: 9
            }, this),
            phase === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "fixed inset-0 z-[200] grid place-items-center bg-white font-roobert select-none overflow-hidden",
                role: "status",
                "aria-live": "polite",
                children: [
                    [
                        {
                            speed: 1.1,
                            opacity: 0.55,
                            scale: 0.70
                        },
                        {
                            speed: 1.25,
                            opacity: 0.35,
                            scale: 0.85
                        },
                        {
                            speed: 1.4,
                            opacity: 0.20,
                            scale: 1.00
                        }
                    ].map(({ speed, opacity, scale })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            className: "testing-analysis-frame col-start-1 row-start-1 size-[min(45dvh,75dvw)] max-sm:size-[min(60dvh,95dvw)] pointer-events-none",
                            spacing: 9,
                            dotSize: 4,
                            color: "#A0AEC0",
                            radius: 0,
                            scale: scale,
                            style: {
                                opacity,
                                rotate: `${130 + degrees * speed}deg`
                            }
                        }, speed, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 1294,
                            columnNumber: 17
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-start-1 row-start-1 z-10 text-[14px] font-medium tracking-tight text-[#1A1B1C] whitespace-nowrap",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                            offset: textOffset,
                            children: "PREPARING YOUR ANALYSIS ..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 1306,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1305,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 1288,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 841,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/DiscoverDiamond.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DiscoverDiamond
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function DiscoverDiamond({ hovered, setHovered, onClick, useDottedBorderBox = true, text }) {
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "discover",
        endCoords: [
            0.8,
            0.39
        ]
    });
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "test",
        endCoords: [
            1
        ]
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            useDottedBorderBox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid pointer-events-none",
                style: {
                    transform: `translateX(${-push * 75}%)`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#999999",
                        radius: 0,
                        scale: 1
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                        lineNumber: 40,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                        lineNumber: 49,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                        lineNumber: 61,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 34,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute flex flex-row items-center select-none ${useDottedBorderBox ? "left-13 max-lg:left-5 top-1/2 -translate-y-1/2" : "left-13 max-lg:left-5 bottom-10 max-lg:z-[100] max-lg:pointer-events-auto"}`,
                style: {
                    transform: `translateX(${-push * 175}%)`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "relative flex flex-row items-center gap-5 max-lg:gap-3 max-lg:min-h-11 max-lg:min-w-11 touch-manipulation pointer-events-auto discover--container cursor-pointer",
                    onPointerEnter: (event)=>{
                        if (event.pointerType === "mouse") setHovered("discover");
                    },
                    onPointerLeave: ()=>setHovered(null),
                    onFocus: (event)=>{
                        if (event.currentTarget.matches(":focus-visible")) setHovered("discover");
                    },
                    onBlur: ()=>setHovered(null),
                    onClick: onClick,
                    type: "button",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative size-8 shrink-0 grid place-items-center pointer-events-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
                                    style: {
                                        scale: 1 + x
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[8px] border-r-black -rotate-45",
                                        style: {
                                            scale: 1 - y
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                                        lineNumber: 105,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                                    lineNumber: 99,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "col-start-1 row-start-1 size-8 rotate-45",
                                    spacing: 4,
                                    dotSize: 1.5,
                                    color: "#999999",
                                    radius: 0,
                                    scale: 1 + x * 0.4,
                                    style: {
                                        opacity: x
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                                    lineNumber: 113,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                            lineNumber: 97,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
                            style: {
                                transform: `translateX(${x * 30}px)`
                            },
                            children: text
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                            lineNumber: 125,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                    lineNumber: 84,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 75,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
        lineNumber: 32,
        columnNumber: 9
    }, this);
}
}),"[project]/src/components/ui/DottedBorderBox.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DottedBorderBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
function DottedBorderBox({ children, className = "", spacing = 14, dotSize = 3, color = "currentColor", radius = 16, useDisplayHeight = false, width, height, scale = 1, style }) {
    const boxRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [dimensions, setDimensions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        width: 0,
        height: 0
    });
    // Observe the actual container dimensions
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const box = boxRef.current;
        if (!box) return;
        const observer = new ResizeObserver(()=>{
            const width = box.clientWidth;
            const height = box.clientHeight;
            setDimensions((previous)=>{
                if (previous.width === width && previous.height === height) {
                    return previous;
                }
                return {
                    width,
                    height
                };
            });
        });
        observer.observe(box);
        return ()=>observer.disconnect();
    }, []);
    // Recalculate geometry only when necessary
    const dots = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>calculateDots(dimensions, spacing, dotSize, radius), [
        dimensions,
        spacing,
        dotSize,
        radius
    ]);
    function resolveDimension(value) {
        if (value === undefined) return undefined;
        if (useDisplayHeight) {
            if (value < 0 || value > 1) {
                throw new RangeError("Display-relative dimensions must be between 0 and 1.");
            }
            return `${value * 100}vh`;
        }
        return `${value}px`;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: boxRef,
        className: `relative ${className}`,
        style: {
            width: resolveDimension(width),
            height: resolveDimension(height),
            scale: scale,
            transformOrigin: "center",
            ...style
        },
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "pointer-events-none absolute inset-0 h-full w-full",
                "aria-hidden": "true",
                children: dots.map((dot, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: dot.x,
                        cy: dot.y,
                        r: dotSize / 2,
                        fill: color
                    }, index, false, {
                        fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
                        lineNumber: 230,
                        columnNumber: 21
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
                lineNumber: 225,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DottedBorderBox.tsx",
        lineNumber: 212,
        columnNumber: 9
    }, this);
}
}),"[project]/src/components/ui/TestDiamond.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TestDiamond
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
function TestDiamond({ hovered, setHovered, onClick, useDottedBorderBox = true, text }) {
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "test",
        endCoords: [
            0.8,
            0.39
        ]
    });
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 500,
        reverse: hovered !== "discover",
        endCoords: [
            1
        ]
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            useDottedBorderBox && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid pointer-events-none",
                style: {
                    transform: `translateX(${push * 75}%)`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#999999",
                        radius: 0,
                        scale: 1
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TestDiamond.tsx",
                        lineNumber: 40,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                        lineNumber: 49,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                        lineNumber: 61,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/TestDiamond.tsx",
                lineNumber: 34,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute flex flex-row items-center select-none ${useDottedBorderBox ? "right-13 max-lg:right-5 top-1/2 -translate-y-1/2" : "right-13 max-lg:right-5 bottom-10 max-lg:z-[100] max-lg:pointer-events-auto"}`,
                style: {
                    transform: `translateX(${push * 175}%)`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "relative flex flex-row items-center gap-5 max-lg:gap-3 max-lg:min-h-11 max-lg:min-w-11 touch-manipulation pointer-events-auto test--container cursor-pointer",
                    onPointerEnter: (event)=>{
                        if (event.pointerType === "mouse") setHovered("test");
                    },
                    onPointerLeave: ()=>setHovered(null),
                    onFocus: (event)=>{
                        if (event.currentTarget.matches(":focus-visible")) setHovered("test");
                    },
                    onBlur: ()=>setHovered(null),
                    onClick: onClick,
                    type: "button",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
                            style: {
                                transform: `translateX(${-x * 30}px)`
                            },
                            children: text
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/TestDiamond.tsx",
                            lineNumber: 97,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative size-8 shrink-0 grid place-items-center pointer-events-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
                                    style: {
                                        scale: 1 + x
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-black -rotate-45",
                                        style: {
                                            scale: 1 - y
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                        lineNumber: 114,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                    lineNumber: 108,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "col-start-1 row-start-1 size-8 rotate-45",
                                    spacing: 4,
                                    dotSize: 1.5,
                                    color: "#999999",
                                    radius: 0,
                                    scale: 1 + x * 0.4,
                                    style: {
                                        opacity: x
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                    lineNumber: 122,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/TestDiamond.tsx",
                            lineNumber: 106,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                    lineNumber: 84,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/TestDiamond.tsx",
                lineNumber: 75,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/TestDiamond.tsx",
        lineNumber: 32,
        columnNumber: 9
    }, this);
}
})];})()

//# sourceMappingURL=src_14qo9v_hhaq--._.js.map