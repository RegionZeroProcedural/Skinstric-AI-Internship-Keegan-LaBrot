(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/testing/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TestingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LayoutContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AnalysisContext.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
function TextReveal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd";
    }
    const { offset, children } = t0;
    const t1 = `translateY(${offset}%)`;
    let t2;
    if ($[1] !== t1) {
        t2 = {
            transform: t1
        };
        $[1] = t1;
        $[2] = t2;
    } else {
        t2 = $[2];
    }
    let t3;
    if ($[3] !== children || $[4] !== t2) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block",
                style: t2,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 44,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 44,
            columnNumber: 10
        }, this);
        $[3] = children;
        $[4] = t2;
        $[5] = t3;
    } else {
        t3 = $[5];
    }
    return t3;
}
_c = TextReveal;
function CameraTips(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd";
    }
    const { captured: t1, offset } = t0;
    const captured = t1 === undefined ? false : t1;
    const t2 = `absolute bottom-[12%] max-sm:bottom-24 inset-x-4 flex flex-col items-center gap-4 text-center text-[11px] tracking-tight ${captured ? "text-white" : "text-current"}`;
    let t3;
    if ($[1] !== offset) {
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                offset: offset,
                children: "TO GET BETTER RESULTS MAKE SURE TO HAVE"
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 69,
                columnNumber: 13
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 69,
            columnNumber: 10
        }, this);
        $[1] = offset;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            "NEUTRAL EXPRESSION",
            "FRONTAL POSE",
            "ADEQUATE LIGHTING"
        ];
        $[3] = t4;
    } else {
        t4 = $[3];
    }
    let t5;
    if ($[4] !== captured || $[5] !== offset) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap justify-center gap-x-6 gap-y-2",
            children: t4.map({
                "CameraTips[(anonymous)()]": (tip)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                className: `size-[6px] rotate-45 border border-current ${captured ? "bg-current" : ""}`
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 85,
                                columnNumber: 97
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                offset: offset,
                                children: tip
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 85,
                                columnNumber: 213
                            }, this)
                        ]
                    }, tip, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 85,
                        columnNumber: 45
                    }, this)
            }["CameraTips[(anonymous)()]"])
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 84,
            columnNumber: 10
        }, this);
        $[4] = captured;
        $[5] = offset;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    let t6;
    if ($[7] !== t2 || $[8] !== t3 || $[9] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t2,
            children: [
                t3,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 95,
            columnNumber: 10
        }, this);
        $[7] = t2;
        $[8] = t3;
        $[9] = t5;
        $[10] = t6;
    } else {
        t6 = $[10];
    }
    return t6;
}
_c1 = CameraTips;
// All parts of an adaptive control inherit the same foreground color.
// A small opposite-color halo helps on busy or mixed-brightness backgrounds.
const cameraControlStyle = {
    color: "var(--camera-ink, #FFFFFF)",
    textShadow: "none",
    filter: "drop-shadow(0 0 1px var(--camera-halo, #000000)) drop-shadow(0 0 1px var(--camera-halo, #000000))"
};
// Reuse the original diamond components without reproducing their markup or animation.
// Each camera button gets independent hover state so the other button stays in place.
function CameraDiamond(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(11);
    if ($[0] !== "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd") {
        for(let $i = 0; $i < 11; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "dac8a8b9bfe04f46a9358f9617cdf1d21d151805f5d709e530c6abefae4758fd";
    }
    const { direction, text, onClick, adaptiveContrast: t1 } = t0;
    const adaptiveContrast = t1 === undefined ? true : t1;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const Diamond = direction === "left" ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"];
    const t2 = adaptiveContrast ? "" : undefined;
    let t3;
    if ($[1] !== onClick) {
        t3 = ({
            "CameraDiamond[<Diamond>.onClick]": ()=>{
                setHovered(null);
                onClick();
            }
        })["CameraDiamond[<Diamond>.onClick]"];
        $[1] = onClick;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    let t4;
    if ($[3] !== Diamond || $[4] !== hovered || $[5] !== t3 || $[6] !== text) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Diamond, {
            hovered: hovered,
            setHovered: setHovered,
            useDottedBorderBox: false,
            text: text,
            onClick: t3
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 149,
            columnNumber: 10
        }, this);
        $[3] = Diamond;
        $[4] = hovered;
        $[5] = t3;
        $[6] = text;
        $[7] = t4;
    } else {
        t4 = $[7];
    }
    let t5;
    if ($[8] !== t2 || $[9] !== t4) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "contents",
            "data-camera-diamond": t2,
            children: t4
        }, void 0, false, {
            fileName: "[project]/src/app/testing/page.tsx",
            lineNumber: 160,
            columnNumber: 10
        }, this);
        $[8] = t2;
        $[9] = t4;
        $[10] = t5;
    } else {
        t5 = $[10];
    }
    return t5;
}
_s(CameraDiamond, "mEhKvegbaT+HE5gyL2KiZdVDWeQ=");
_c2 = CameraDiamond;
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
    _s1();
    // Keep the API result in the shared provider, not this route's local state.
    const { setAnalysisData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"])();
    const [isAnalyzing, setIsAnalyzing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isNavigating, startNavigation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"])();
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const isPreparing = phase === 3 || isAnalyzing || isNavigating;
    const analysisRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // The same normalized reveal drives every text mask on this page.
    // Only one transition may be pending, including rapid double clicks.
    const [textVisible, setTextVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isExiting, setIsExiting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cameraStage, setCameraStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const permissionOpen = cameraStage === "permission" && !isExiting;
    const [permissionOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 300,
        reverse: !permissionOpen,
        endCoords: [
            1
        ],
        strength: 4
    });
    const pendingExitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const leavingPageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const [routeAnim] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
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
    const [touchDebugLines, setTouchDebugLines] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const addTouchDebug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TestingPage.useCallback[addTouchDebug]": (message)=>{
            const stamp = new Date().toLocaleTimeString();
            setTouchDebugLines({
                "TestingPage.useCallback[addTouchDebug]": (previous)=>[
                        ...previous.slice(-7),
                        `${stamp} ${message}`
                    ]
            }["TestingPage.useCallback[addTouchDebug]"]);
        }
    }["TestingPage.useCallback[addTouchDebug]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            const describeElement = {
                "TestingPage.useEffect.describeElement": (element)=>{
                    if (!element) return "none";
                    const button = element.closest("button");
                    const label = button?.textContent?.trim().replace(/\s+/g, " ");
                    return `${element.tagName.toLowerCase()}.${String(element.className || "").toString().split(/\s+/).filter(Boolean).slice(0, 2).join(".")}` + (button ? ` button="${label}"` : " no-button");
                }
            }["TestingPage.useEffect.describeElement"];
            const logPoint = {
                "TestingPage.useEffect.logPoint": (kind, x, y, target)=>{
                    const eventElement = target instanceof Element ? target : null;
                    const pointElement = document.elementFromPoint(x, y);
                    const main = document.querySelector("main.testing");
                    addTouchDebug(`${kind} x=${Math.round(x)} y=${Math.round(y)} ` + `event:${describeElement(eventElement)} ` + `hit:${describeElement(pointElement)} ` + `inert=${main?.hasAttribute("inert") ?? "no-main"} ` + `phase=${phase} stage=${stage} exiting=${isExiting} ` + `submitting=${isSubmitting} preparing=${isPreparing}`);
                }
            }["TestingPage.useEffect.logPoint"];
            const onPointerDown = {
                "TestingPage.useEffect.onPointerDown": (event)=>{
                    logPoint(`pointerdown/${event.pointerType}`, event.clientX, event.clientY, event.target);
                }
            }["TestingPage.useEffect.onPointerDown"];
            const onPointerUp = {
                "TestingPage.useEffect.onPointerUp": (event_0)=>{
                    logPoint(`pointerup/${event_0.pointerType}`, event_0.clientX, event_0.clientY, event_0.target);
                }
            }["TestingPage.useEffect.onPointerUp"];
            const onTouchStart = {
                "TestingPage.useEffect.onTouchStart": (event_1)=>{
                    const touch = event_1.changedTouches[0];
                    if (touch) logPoint("touchstart", touch.clientX, touch.clientY, event_1.target);
                }
            }["TestingPage.useEffect.onTouchStart"];
            const onClick = {
                "TestingPage.useEffect.onClick": (event_2)=>{
                    logPoint(`click/detail-${event_2.detail}`, event_2.clientX, event_2.clientY, event_2.target);
                }
            }["TestingPage.useEffect.onClick"];
            document.addEventListener("pointerdown", onPointerDown, true);
            document.addEventListener("pointerup", onPointerUp, true);
            document.addEventListener("touchstart", onTouchStart, true);
            document.addEventListener("click", onClick, true);
            return ({
                "TestingPage.useEffect": ()=>{
                    document.removeEventListener("pointerdown", onPointerDown, true);
                    document.removeEventListener("pointerup", onPointerUp, true);
                    document.removeEventListener("touchstart", onTouchStart, true);
                    document.removeEventListener("click", onClick, true);
                }
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], [
        phase,
        stage,
        isExiting,
        isSubmitting,
        isPreparing,
        addTouchDebug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            addTouchDebug(`RENDER phase=${phase} stage=${stage}`);
        }
    }["TestingPage.useEffect"], [
        phase,
        stage,
        addTouchDebug
    ]);
    const runAfterTextExit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TestingPage.useCallback[runAfterTextExit]": (action, leavePage = false, _finishEntrance = false)=>{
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
        }
    }["TestingPage.useCallback[runAfterTextExit]"], []);
    // Camera failures must be able to interrupt a pending visual transition.
    const cancelTextExit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TestingPage.useCallback[cancelTextExit]": ()=>{
            pendingExitRef.current = null;
            setIsExiting(false);
            setTextVisible(true);
        }
    }["TestingPage.useCallback[cancelTextExit]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            const frame = requestAnimationFrame({
                "TestingPage.useEffect.frame": ()=>{
                    if (!pendingExitRef.current && !leavingPageRef.current) setTextVisible(true);
                }
            }["TestingPage.useEffect.frame"]);
            return ({
                "TestingPage.useEffect": ()=>cancelAnimationFrame(frame)
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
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
        }
    }["TestingPage.useEffect"], [
        routeAnim,
        textVisible,
        isExiting,
        permissionOpacity
    ]);
    const [imageDataUrl, setImageDataUrl] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [imageError, setImageError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [cameraStream, setCameraStream] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Freeze the captured frame while the live-screen labels exit.
    const [capturePending, setCapturePending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const cameraOpen = cameraStage !== "idle";
    const showCameraScreen = cameraStage === "loading" || cameraStage === "live" || cameraStage === "captured";
    const hasVideo = phase === 2 && showCameraScreen && cameraStage !== "captured";
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraScreenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const streamRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraRequestRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const galleryReadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Sample the displayed camera/photo behind each control independently.
    // One small offscreen canvas is shared by every button, with no React
    // state updates or changes to the actual captured image.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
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
            }, {
                "TestingPage.useEffect.linear": (_, value)=>{
                    const channel = value / 255;
                    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
                }
            }["TestingPage.useEffect.linear"]);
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
                    screen.querySelectorAll("[data-camera-contrast], [data-camera-diamond] button").forEach({
                        "TestingPage.useEffect.sampleContrast": (control)=>{
                            const rect = control.getBoundingClientRect();
                            // Include the rotating/scaling diamond and moving label.
                            const left = Math.max(0, Math.floor((rect.left - bounds.left - 12) * scaleX));
                            const top = Math.max(0, Math.floor((rect.top - bounds.top - 12) * scaleY));
                            const right = Math.min(width, Math.ceil((rect.right - bounds.left + 12) * scaleX));
                            const bottom = Math.min(height, Math.ceil((rect.bottom - bounds.top + 12) * scaleY));
                            let total = 0;
                            let count = 0;
                            for(let y_0 = top; y_0 < bottom; y_0++){
                                for(let x_0 = left; x_0 < right; x_0++){
                                    const i = (y_0 * width + x_0) * 4;
                                    total += 0.2126 * linear[pixels[i]] + 0.7152 * linear[pixels[i + 1]] + 0.0722 * linear[pixels[i + 2]];
                                    count++;
                                }
                            }
                            if (!count) return;
                            const luminance = total / count;
                            const previous_0 = control.style.getPropertyValue("--camera-ink");
                            // Hysteresis avoids flickering at the black/white boundary.
                            const threshold = previous_0 === "#000000" ? 0.16 : previous_0 === "#FFFFFF" ? 0.20 : 0.18;
                            const darkInk = luminance >= threshold;
                            const ink = darkInk ? "#000000" : "#FFFFFF";
                            if (ink !== previous_0) {
                                control.style.setProperty("--camera-ink", ink);
                                control.style.setProperty("--camera-halo", darkInk ? "#FFFFFF" : "#000000");
                                control.style.setProperty("--camera-invert", darkInk ? "invert(0)" : "invert(1)");
                            }
                        }
                    }["TestingPage.useEffect.sampleContrast"]);
                } catch  {
                    // During a frame change or unavailable image, retain the last
                    // sampled color (or the white/black-halo default).
                    context.resetTransform();
                }
            }
            sampleContrast();
            const timer = window.setInterval(sampleContrast, 125);
            return ({
                "TestingPage.useEffect": ()=>window.clearInterval(timer)
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], [
        phase,
        cameraStage,
        imageDataUrl,
        capturePending
    ]);
    // Extract the raw Base64 string without the data URL prefix.
    const imageBase64 = imageDataUrl ? imageDataUrl.split(",")[1] : null;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [location, setLocation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [stage, setStage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("name");
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const degrees = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        type: "continuous",
        speed: isPreparing || cameraStage === "loading" ? 8 : 2 // Degrees per second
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
        } catch (error_0) {
            if (request.signal.aborted) return;
            console.error(error_0);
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
    const stopCamera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TestingPage.useCallback[stopCamera]": ()=>{
            // Invalidate any pending getUserMedia request or playback promise.
            cameraRequestRef.current++;
            const stream = streamRef.current;
            streamRef.current = null;
            stream?.getTracks().forEach({
                "TestingPage.useCallback[stopCamera]": (track)=>track.stop()
            }["TestingPage.useCallback[stopCamera]"]);
            if (videoRef.current) videoRef.current.srcObject = null;
            setCameraStream(null);
        }
    }["TestingPage.useCallback[stopCamera]"], []);
    const closeCamera = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "TestingPage.useCallback[closeCamera]": ()=>{
            stopCamera();
            cancelTextExit();
            setCapturePending(false);
            setCameraStage("idle");
            setCameraHovered(false);
            setGalleryHovered(false);
        }
    }["TestingPage.useCallback[closeCamera]"], [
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
            const stream_0 = await navigator.mediaDevices.getUserMedia({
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
                stream_0.getTracks().forEach((track_0)=>track_0.stop());
                return;
            }
            streamRef.current = stream_0;
            setCameraStream(stream_0);
        } catch (error_1) {
            if (requestId !== cameraRequestRef.current) return;
            closeCamera();
            console.error(error_1);
            setImageError("Unable to access the camera. Please check your browser permissions and try again.");
        }
    }
    // Attach the stream after React has mounted the video element.
    // Keep the setup screen visible until the video is actually playing.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            const video_0 = videoRef.current;
            if (!cameraStream || !video_0 || streamRef.current !== cameraStream) return;
            let cancelled = false;
            const handleVideoFailure = {
                "TestingPage.useEffect.handleVideoFailure": ()=>{
                    if (cancelled || streamRef.current !== cameraStream) return;
                    closeCamera();
                    setImageError("The camera stopped or could not start. Please try again.");
                }
            }["TestingPage.useEffect.handleVideoFailure"];
            const tracks = cameraStream.getVideoTracks();
            tracks.forEach({
                "TestingPage.useEffect": (track_1)=>track_1.addEventListener("ended", handleVideoFailure)
            }["TestingPage.useEffect"]);
            video_0.addEventListener("error", handleVideoFailure);
            video_0.srcObject = cameraStream;
            void video_0.play().catch(handleVideoFailure);
            return ({
                "TestingPage.useEffect": ()=>{
                    cancelled = true;
                    tracks.forEach({
                        "TestingPage.useEffect": (track_2)=>track_2.removeEventListener("ended", handleVideoFailure)
                    }["TestingPage.useEffect"]);
                    video_0.removeEventListener("error", handleVideoFailure);
                    if (video_0.srcObject === cameraStream) video_0.srcObject = null;
                }
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], [
        cameraStream,
        closeCamera,
        hasVideo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TestingPage.useEffect": ()=>{
            return ({
                "TestingPage.useEffect": ()=>{
                    analysisRequestRef.current?.abort();
                    analysisRequestRef.current = null;
                    cameraRequestRef.current++;
                    galleryReadRef.current++;
                    streamRef.current?.getTracks().forEach({
                        "TestingPage.useEffect": (track_3)=>track_3.stop()
                    }["TestingPage.useEffect"]);
                    streamRef.current = null;
                }
            })["TestingPage.useEffect"];
        }
    }["TestingPage.useEffect"], []);
    function handleCapture() {
        const video_1 = videoRef.current;
        if (cameraStage !== "live" || isExiting || pendingExitRef.current || !video_1 || !video_1.videoWidth || !video_1.videoHeight) return;
        const canvas_0 = document.createElement("canvas");
        canvas_0.width = video_1.videoWidth;
        canvas_0.height = video_1.videoHeight;
        const context_0 = canvas_0.getContext("2d");
        if (!context_0) {
            setImageError("Unable to capture the image.");
            return;
        }
        try {
            // Match the mirrored front-camera preview in the captured photo.
            context_0.translate(canvas_0.width, 0);
            context_0.scale(-1, 1);
            context_0.drawImage(video_1, 0, 0, canvas_0.width, canvas_0.height);
            const dataUrl = canvas_0.toDataURL("image/jpeg", 0.9);
            setImageDataUrl(dataUrl);
            setImageError("");
            setCapturePending(true);
            stopCamera();
            runAfterTextExit(()=>{
                setCameraStage("captured");
                setCapturePending(false);
            });
        } catch (error_2) {
            console.error(error_2);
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
        runAfterTextExit(()=>setPhase((previous_1)=>previous_1 - 1));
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
            runAfterTextExit(()=>{
                setStage("complete");
                setIsSubmitting(false);
            });
        } catch (error_3) {
            console.error(error_3);
            setError("Unable to submit your information. Please try again.");
            setIsSubmitting(false);
        }
    }
    async function handleSubmit(e_0) {
        e_0.preventDefault();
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
            (phase === 1 || phase === 2 && !showCameraScreen) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "relative testing min-h-dvh w-full overflow-hidden font-roobert flex select-none",
                "aria-busy": isPreparing || isExiting,
                inert: isPreparing || isExiting,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-8 max-lg:left-5 top-20 text-[16px] font-semibold",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                            offset: textOffset,
                            children: "TO START ANALYSIS"
                        }, void 0, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 799,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 798,
                        columnNumber: 13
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
                                        lineNumber: 819,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 802,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "max-lg:w-[90%] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-gray-500 text-[20px]",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                            offset: textOffset,
                                            children: isSubmitting ? "PROCESSING" : stage === "complete" ? "SUCCESS" : "CLICK TO TYPE"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 826,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 825,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                        offset: textOffset,
                                        children: stage !== "complete" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            "aria-label": stage === "name" ? "Your name" : "Your location",
                                            placeholder: stage === "name" ? "Introduce Yourself" : "Where are you from?",
                                            autoFocus: true,
                                            disabled: isSubmitting || isExiting,
                                            value: stage === "name" ? name : location,
                                            onChange: (e_1)=>{
                                                if (stage === "name") {
                                                    setName(e_1.target.value);
                                                } else {
                                                    setLocation(e_1.target.value);
                                                }
                                            },
                                            className: "w-full text-center placeholder-gray-900 tracking-tighter font-normal text-[70px] max-lg:text-[clamp(28px,8vw,60px)] outline-none caret-black bg-transparent select-text"
                                        }, stage, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 832,
                                            columnNumber: 45
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-[70px] max-lg:text-[clamp(28px,8vw,60px)] tracking-tighter whitespace-nowrap",
                                            children: "Thank you!"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 838,
                                            columnNumber: 201
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 831,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "h-px w-[30dvw] max-lg:w-5/6 bg-black"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 843,
                                        columnNumber: 17
                                    }, this),
                                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "alert",
                                        className: "mt-4 text-sm text-red-500",
                                        children: error
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 845,
                                        columnNumber: 27
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 824,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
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
                                lineNumber: 851,
                                columnNumber: 13
                            }, this),
                            stage === "complete" && !isSubmitting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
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
                                lineNumber: 856,
                                columnNumber: 55
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 801,
                        columnNumber: 28
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "image-options flex flex-row w-full px-40 max-md:px-6 max-sm:flex-col max-sm:justify-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 grid place-items-center justify-between w-full max-sm:justify-center",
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
                                                        disabled: isPreparing || cameraOpen,
                                                        "aria-expanded": permissionOpen,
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
                                                            lineNumber: 866,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 865,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute max-lg:hidden left-[115px] top-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left -rotate-45 pointer-events-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 874,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute option-caption left-[185px] top-[-85px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                            offset: textOffset,
                                                            children: [
                                                                "ALLOW A.I. TO SCAN",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 879,
                                                                    columnNumber: 51
                                                                }, this),
                                                                "YOUR FACE"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 878,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 877,
                                                        columnNumber: 25
                                                    }, this),
                                                    (permissionOpen || permissionOpacity > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        role: "dialog",
                                                        inert: !permissionOpen,
                                                        style: {
                                                            opacity: permissionOpacity
                                                        },
                                                        "aria-labelledby": "camera-inquiry-title",
                                                        className: "absolute left-[calc(100%+24px)] top-1/2 -translate-y-1/2 z-30 w-[min(340px,45vw)] bg-[#292929] text-white cursor-default shadow-md max-sm:left-1/2 max-sm:top-[calc(100%+16px)] max-sm:translate-y-0 max-sm:w-[85vw] max-sm:-translate-x-1/2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                id: "camera-inquiry-title",
                                                                className: "min-h-[92px] px-4 py-4 text-[13px] font-semibold",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                                    offset: textOffset,
                                                                    children: "ALLOW A.I. TO ACCESS YOUR CAMERA"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 889,
                                                                    columnNumber: 37
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 888,
                                                                columnNumber: 33
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-end border-t border-white/40 text-[12px] font-medium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: closeCamera,
                                                                        className: "px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline",
                                                                        children: "DENY"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 892,
                                                                        columnNumber: 37
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        type: "button",
                                                                        onClick: ()=>void startCamera(),
                                                                        className: "px-5 py-3 cursor-pointer hover:bg-white/10 focus-visible:outline",
                                                                        children: "ALLOW"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 893,
                                                                        columnNumber: 37
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 891,
                                                                columnNumber: 33
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 885,
                                                        columnNumber: 71
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 864,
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
                                            ].map(({ speed: speed_0, opacity: opacity_0, scale: scale_0 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none",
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
                                                    lineNumber: 913,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 863,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid place-items-center",
                                        style: {
                                            opacity: 1 - 0.8 * permissionOpacity
                                        },
                                        inert: cameraStage === "permission",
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
                                                        disabled: isPreparing || cameraOpen,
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
                                                            lineNumber: 923,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 922,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute max-lg:hidden left-[20px] bottom-[20px] w-[90px] h-px bg-[#1A1B1C] origin-left rotate-[135deg] pointer-events-none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 931,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "absolute option-caption right-[190px] bottom-[-75px] text-[14px] font-normal leading-6 tracking-tight whitespace-nowrap text-[#1A1B1C] pointer-events-none",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                            offset: textOffset,
                                                            children: [
                                                                "ALLOW A.I. TO",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                                    lineNumber: 936,
                                                                    columnNumber: 46
                                                                }, this),
                                                                "ACCESS GALLERY"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 935,
                                                            columnNumber: 29
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 934,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 921,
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
                                            ].map(({ speed: speed_1, opacity: opacity_1, scale: scale_1 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    className: "testing-option-frame col-start-1 row-start-1 size-[min(65dvh,75vw)] pointer-events-none",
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
                                                    lineNumber: 957,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 918,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 862,
                                columnNumber: 13
                            }, this),
                            !cameraOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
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
                                lineNumber: 964,
                                columnNumber: 29
                            }, this),
                            phase === 2 && imageBase64 && !isPreparing && !cameraOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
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
                                lineNumber: 969,
                                columnNumber: 75
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 861,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        role: "status",
                        className: "sr-only",
                        children: imageBase64 ? "Image ready for analysis." : ""
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 974,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "image/*",
                        onChange: handleGallerySelect,
                        className: "hidden"
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 979,
                        columnNumber: 9
                    }, this),
                    imageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "alert",
                        className: "absolute max-lg:w-[90%] max-lg:text-center bottom-20 left-1/2 -translate-x-1/2 text-sm text-red-500",
                        children: imageError
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 981,
                        columnNumber: 24
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 797,
                columnNumber: 59
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                "aria-live": "polite",
                className: "fixed left-2 right-2 top-2 z-[99999] max-h-44 overflow-hidden whitespace-pre-wrap break-words rounded bg-black/90 p-2 text-[9px] leading-3 text-white shadow-xl pointer-events-none",
                children: touchDebugLines.join("\\n") || "Touch diagnostics: waiting for events..."
            }, void 0, false, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 986,
                columnNumber: 5
            }, this),
            phase === 2 && showCameraScreen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                ref: cameraScreenRef,
                className: "fixed inset-0 z-[200] overflow-hidden bg-white font-roobert select-none",
                inert: isExiting,
                "aria-busy": isExiting,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        children: `
                [data-camera-diamond] button {
                    text-shadow: none;
                    filter: brightness(0) var(--camera-invert, invert(1))
                        drop-shadow(0 0 1px var(--camera-halo, #000000));
                }
            `
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 993,
                        columnNumber: 13
                    }, this),
                    cameraStage !== "captured" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: videoRef,
                        autoPlay: true,
                        playsInline: true,
                        muted: true,
                        "aria-hidden": cameraStage === "loading",
                        onPlaying: (event_3)=>{
                            const video_2 = event_3.currentTarget;
                            if (video_2.srcObject === streamRef.current && streamRef.current && video_2.videoWidth > 0) {
                                if (cameraStage === "loading") {
                                    runAfterTextExit(()=>setCameraStage("live"), false, true);
                                }
                            }
                        },
                        className: `absolute inset-0 size-full object-cover -scale-x-100 ${cameraStage === "loading" || capturePending ? "opacity-0" : ""}`
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1001,
                        columnNumber: 44
                    }, this),
                    cameraStage === "loading" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    ].map(({ speed: speed_2, opacity: opacity_2, scale: scale_2 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            className: "testing-loading-frame col-start-1 row-start-1 size-[min(50dvh,75dvw)] max-sm:size-[min(65dvh,95dvw)] pointer-events-none",
                                            spacing: 9,
                                            dotSize: 3,
                                            color: "#A0AEC0",
                                            radius: 0,
                                            scale: scale_2,
                                            style: {
                                                opacity: opacity_2,
                                                rotate: `${130 + degrees * speed_2}deg`
                                            }
                                        }, speed_2, false, {
                                            fileName: "[project]/src/app/testing/page.tsx",
                                            lineNumber: 1028,
                                            columnNumber: 17
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-start-1 row-start-1 z-10 relative grid place-items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                                src: camera,
                                                width: 120,
                                                height: 120,
                                                alt: "",
                                                className: "size-[min(15dvh,120px)]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1033,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "absolute top-full mt-5 whitespace-nowrap text-[13px] font-medium",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: "SETTING UP CAMERA ..."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1034,
                                                    columnNumber: 109
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1034,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1032,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraTips, {
                                        offset: textOffset
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1036,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1011,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                text: "BACK",
                                direction: "left",
                                onClick: handleCameraBack,
                                adaptiveContrast: false
                            }, "setup-back", false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1038,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1010,
                        columnNumber: 42
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            (cameraStage === "captured" || capturePending) && imageDataUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: imageDataUrl,
                                alt: "Your captured photo",
                                "data-camera-photo": "",
                                fill: true,
                                unoptimized: true,
                                className: "object-cover"
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1040,
                                columnNumber: 88
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 pointer-events-none bg-linear-to-b from-black/25 via-transparent to-black/30"
                            }, void 0, false, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1043,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.65)]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-5 left-8 flex items-center gap-4 text-[12px] font-semibold",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                offset: textOffset,
                                                children: "SKINSTRIC"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1046,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-normal",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: [
                                                        "[ ",
                                                        cameraStage === "captured" ? "ANALYSIS" : "INTRO",
                                                        " ]"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1047,
                                                    columnNumber: 59
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1047,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1045,
                                        columnNumber: 25
                                    }, this),
                                    cameraStage === "live" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: handleCapture,
                                                "data-camera-contrast": "",
                                                style: cameraControlStyle,
                                                className: "absolute right-8 top-1/2 -translate-y-1/2 max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-[30%] max-sm:translate-y-0 max-sm:mx-auto max-sm:w-fit max-sm:flex-col-reverse flex items-center gap-4 text-[12px] font-semibold cursor-pointer focus-visible:outline focus-visible:outline-offset-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                        offset: textOffset,
                                                        children: "TAKE PICTURE"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1052,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "size-16 rounded-full border border-current grid place-items-center",
                                                        style: {
                                                            backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)"
                                                        },
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "size-12 rounded-full border border-current grid place-items-center",
                                                            style: {
                                                                backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)"
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                width: "23",
                                                                height: "23",
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "1.5",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                        d: "M4 7h4l2-3h4l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1060,
                                                                        columnNumber: 49
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                        cx: "12",
                                                                        cy: "13",
                                                                        r: "4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                                        lineNumber: 1061,
                                                                        columnNumber: 49
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/testing/page.tsx",
                                                                lineNumber: 1059,
                                                                columnNumber: 45
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/testing/page.tsx",
                                                            lineNumber: 1056,
                                                            columnNumber: 41
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/testing/page.tsx",
                                                        lineNumber: 1053,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1051,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "BACK",
                                                direction: "left",
                                                onClick: handleCameraBack
                                            }, "live-back", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1066,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1050,
                                        columnNumber: 51
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                role: "status",
                                                className: "absolute top-[28%] inset-x-0 text-center text-[14px] font-semibold",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: "GREAT SHOT!"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/testing/page.tsx",
                                                    lineNumber: 1068,
                                                    columnNumber: 129
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1068,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "RETAKE",
                                                direction: "left",
                                                onClick: handleRetake
                                            }, "captured-retake", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1069,
                                                columnNumber: 33
                                            }, this),
                                            imageBase64 && !isPreparing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraDiamond, {
                                                text: "PROCEED",
                                                direction: "right",
                                                onClick: requestImageAnalysis
                                            }, "captured-proceed", false, {
                                                fileName: "[project]/src/app/testing/page.tsx",
                                                lineNumber: 1070,
                                                columnNumber: 65
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1067,
                                        columnNumber: 35
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CameraTips, {
                                        captured: cameraStage === "captured",
                                        offset: textOffset
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1072,
                                        columnNumber: 25
                                    }, this),
                                    imageError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        role: "alert",
                                        className: "absolute bottom-24 inset-x-4 text-center text-sm bg-black/70 rounded px-3 py-2 mx-auto w-fit",
                                        children: imageError
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/testing/page.tsx",
                                        lineNumber: 1073,
                                        columnNumber: 40
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/testing/page.tsx",
                                lineNumber: 1044,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1039,
                        columnNumber: 23
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 991,
                columnNumber: 41
            }, this),
            phase === 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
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
                    ].map(({ speed: speed_3, opacity: opacity_3, scale: scale_3 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            className: "testing-analysis-frame col-start-1 row-start-1 size-[min(45dvh,75dvw)] max-sm:size-[min(60dvh,95dvw)] pointer-events-none",
                            spacing: 9,
                            dotSize: 4,
                            color: "#A0AEC0",
                            radius: 0,
                            scale: scale_3,
                            style: {
                                opacity: opacity_3,
                                rotate: `${130 + degrees * speed_3}deg`
                            }
                        }, speed_3, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 1096,
                            columnNumber: 13
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-start-1 row-start-1 z-10 text-[14px] font-medium tracking-tight text-[#1A1B1C] whitespace-nowrap",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                            offset: textOffset,
                            children: "PREPARING YOUR ANALYSIS ..."
                        }, void 0, false, {
                            fileName: "[project]/src/app/testing/page.tsx",
                            lineNumber: 1101,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/testing/page.tsx",
                        lineNumber: 1100,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/testing/page.tsx",
                lineNumber: 1079,
                columnNumber: 21
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/testing/page.tsx",
        lineNumber: 796,
        columnNumber: 10
    }, this);
}
_s1(TestingPage, "qBLfldMgi/DQRrslen19rHyyH5s=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransition"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayout"]
    ];
});
_c3 = TestingPage;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "TextReveal");
__turbopack_context__.k.register(_c1, "CameraTips");
__turbopack_context__.k.register(_c2, "CameraDiamond");
__turbopack_context__.k.register(_c3, "TestingPage");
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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(53);
    if ($[0] !== "5d8f3f75f59c35554856b73d438b08e0a6eb26c16998909208a825dc018d004d") {
        for(let $i = 0; $i < 53; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "5d8f3f75f59c35554856b73d438b08e0a6eb26c16998909208a825dc018d004d";
    }
    const { hovered, setHovered, onClick, useDottedBorderBox: t1, text } = t0;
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
                    lineNumber: 73,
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
                    lineNumber: 73,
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
                    lineNumber: 75,
                    columnNumber: 12
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 71,
            columnNumber: 32
        }, this);
        $[7] = push;
        $[8] = useDottedBorderBox;
        $[9] = x;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    const t9 = `absolute flex flex-row items-center select-none ${useDottedBorderBox ? "left-13 max-lg:left-5 top-1/2 -translate-y-1/2" : "left-13 max-lg:left-5 bottom-10 max-lg:z-[100] max-lg:pointer-events-auto"}`;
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
            "DiscoverDiamond[<button>.onPointerEnter]": (event)=>{
                if (event.pointerType === "mouse") {
                    setHovered("discover");
                }
            }
        })["DiscoverDiamond[<button>.onPointerEnter]"];
        t13 = ({
            "DiscoverDiamond[<button>.onPointerLeave]": ()=>setHovered(null)
        })["DiscoverDiamond[<button>.onPointerLeave]"];
        t14 = ({
            "DiscoverDiamond[<button>.onFocus]": (event_0)=>{
                if (event_0.currentTarget.matches(":focus-visible")) {
                    setHovered("discover");
                }
            }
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
            className: "w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-r-[8px] border-r-black -rotate-45",
            style: {
                scale: t18
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 147,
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
            lineNumber: 157,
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
            lineNumber: 177,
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
            lineNumber: 186,
            columnNumber: 11
        }, this);
        $[30] = t20;
        $[31] = t23;
        $[32] = t24;
    } else {
        t24 = $[32];
    }
    const t25 = `translateX(${x * 30}px)`;
    let t26;
    if ($[33] !== t25) {
        t26 = {
            transform: t25
        };
        $[33] = t25;
        $[34] = t26;
    } else {
        t26 = $[34];
    }
    let t27;
    if ($[35] !== t26 || $[36] !== text) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
            style: t26,
            children: text
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 206,
            columnNumber: 11
        }, this);
        $[35] = t26;
        $[36] = text;
        $[37] = t27;
    } else {
        t27 = $[37];
    }
    let t28;
    if ($[38] !== onClick || $[39] !== t12 || $[40] !== t13 || $[41] !== t14 || $[42] !== t15 || $[43] !== t24 || $[44] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "relative flex flex-row items-center gap-5 max-lg:gap-3 max-lg:min-h-11 max-lg:min-w-11 touch-manipulation pointer-events-auto discover--container cursor-pointer",
            onPointerEnter: t12,
            onPointerLeave: t13,
            onFocus: t14,
            onBlur: t15,
            onClick: onClick,
            type: "button",
            children: [
                t24,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[38] = onClick;
        $[39] = t12;
        $[40] = t13;
        $[41] = t14;
        $[42] = t15;
        $[43] = t24;
        $[44] = t27;
        $[45] = t28;
    } else {
        t28 = $[45];
    }
    let t29;
    if ($[46] !== t11 || $[47] !== t28 || $[48] !== t9) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            style: t11,
            children: t28
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 229,
            columnNumber: 11
        }, this);
        $[46] = t11;
        $[47] = t28;
        $[48] = t9;
        $[49] = t29;
    } else {
        t29 = $[49];
    }
    let t30;
    if ($[50] !== t29 || $[51] !== t8) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t8,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[50] = t29;
        $[51] = t8;
        $[52] = t30;
    } else {
        t30 = $[52];
    }
    return t30;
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
    if ($[0] !== "76279dd537a39dd037668ac6b84ba2af6286a9abee3cc4f5f4deb377b041322e") {
        for(let $i = 0; $i < 53; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "76279dd537a39dd037668ac6b84ba2af6286a9abee3cc4f5f4deb377b041322e";
    }
    const { hovered, setHovered, onClick, useDottedBorderBox: t1, text } = t0;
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
                    lineNumber: 73,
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
                    lineNumber: 73,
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
                    lineNumber: 75,
                    columnNumber: 12
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 71,
            columnNumber: 32
        }, this);
        $[7] = push;
        $[8] = useDottedBorderBox;
        $[9] = x;
        $[10] = t8;
    } else {
        t8 = $[10];
    }
    const t9 = `absolute flex flex-row items-center select-none ${useDottedBorderBox ? "right-13 max-lg:right-5 top-1/2 -translate-y-1/2" : "right-13 max-lg:right-5 bottom-10 max-lg:z-[100] max-lg:pointer-events-auto"}`;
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
            "TestDiamond[<button>.onPointerEnter]": (event)=>{
                if (event.pointerType === "mouse") {
                    setHovered("test");
                }
            }
        })["TestDiamond[<button>.onPointerEnter]"];
        t13 = ({
            "TestDiamond[<button>.onPointerLeave]": ()=>setHovered(null)
        })["TestDiamond[<button>.onPointerLeave]"];
        t14 = ({
            "TestDiamond[<button>.onFocus]": (event_0)=>{
                if (event_0.currentTarget.matches(":focus-visible")) {
                    setHovered("test");
                }
            }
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
    let t18;
    if ($[20] !== t17 || $[21] !== text) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
            style: t17,
            children: text
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 146,
            columnNumber: 11
        }, this);
        $[20] = t17;
        $[21] = text;
        $[22] = t18;
    } else {
        t18 = $[22];
    }
    const t19 = 1 + x;
    let t20;
    if ($[23] !== t19) {
        t20 = {
            scale: t19
        };
        $[23] = t19;
        $[24] = t20;
    } else {
        t20 = $[24];
    }
    const t21 = 1 - y;
    let t22;
    if ($[25] !== t21) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-black -rotate-45",
            style: {
                scale: t21
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 167,
            columnNumber: 11
        }, this);
        $[25] = t21;
        $[26] = t22;
    } else {
        t22 = $[26];
    }
    let t23;
    if ($[27] !== t20 || $[28] !== t22) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
            style: t20,
            children: t22
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 177,
            columnNumber: 11
        }, this);
        $[27] = t20;
        $[28] = t22;
        $[29] = t23;
    } else {
        t23 = $[29];
    }
    const t24 = 1 + x * 0.4;
    let t25;
    if ($[30] !== x) {
        t25 = {
            opacity: x
        };
        $[30] = x;
        $[31] = t25;
    } else {
        t25 = $[31];
    }
    let t26;
    if ($[32] !== t24 || $[33] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-8 rotate-45",
            spacing: 4,
            dotSize: 1.5,
            color: "#999999",
            radius: 0,
            scale: t24,
            style: t25
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 197,
            columnNumber: 11
        }, this);
        $[32] = t24;
        $[33] = t25;
        $[34] = t26;
    } else {
        t26 = $[34];
    }
    let t27;
    if ($[35] !== t23 || $[36] !== t26) {
        t27 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative size-8 shrink-0 grid place-items-center pointer-events-none",
            children: [
                t23,
                t26
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 206,
            columnNumber: 11
        }, this);
        $[35] = t23;
        $[36] = t26;
        $[37] = t27;
    } else {
        t27 = $[37];
    }
    let t28;
    if ($[38] !== onClick || $[39] !== t12 || $[40] !== t13 || $[41] !== t14 || $[42] !== t15 || $[43] !== t18 || $[44] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "relative flex flex-row items-center gap-5 max-lg:gap-3 max-lg:min-h-11 max-lg:min-w-11 touch-manipulation pointer-events-auto test--container cursor-pointer",
            onPointerEnter: t12,
            onPointerLeave: t13,
            onFocus: t14,
            onBlur: t15,
            onClick: onClick,
            type: "button",
            children: [
                t18,
                t27
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 215,
            columnNumber: 11
        }, this);
        $[38] = onClick;
        $[39] = t12;
        $[40] = t13;
        $[41] = t14;
        $[42] = t15;
        $[43] = t18;
        $[44] = t27;
        $[45] = t28;
    } else {
        t28 = $[45];
    }
    let t29;
    if ($[46] !== t11 || $[47] !== t28 || $[48] !== t9) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t9,
            style: t11,
            children: t28
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 229,
            columnNumber: 11
        }, this);
        $[46] = t11;
        $[47] = t28;
        $[48] = t9;
        $[49] = t29;
    } else {
        t29 = $[49];
    }
    let t30;
    if ($[50] !== t29 || $[51] !== t8) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t8,
                t29
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 239,
            columnNumber: 11
        }, this);
        $[50] = t29;
        $[51] = t8;
        $[52] = t30;
    } else {
        t30 = $[52];
    }
    return t30;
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
})]);})()

//# sourceMappingURL=src_113r4_rvmk8is._.js.map