(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/analysis/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AnalysisPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/AnalysisContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LayoutContext.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DottedBorderBox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DemographicCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DemographicCard.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DemographicsPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DemographicsPanel.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DetailsPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DetailsPanel.tsx [app-client] (ecmascript)");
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
;
;
// A stationary mask clips the translated content without changing its layout.
function TextReveal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18";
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
                fileName: "[project]/src/app/analysis/page.tsx",
                lineNumber: 49,
                columnNumber: 50
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/analysis/page.tsx",
            lineNumber: 49,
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
// A block-level version is used for compound UI that contains its own layout.
function ContentReveal(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(6);
    if ($[0] !== "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18") {
        for(let $i = 0; $i < 6; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18";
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
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: t2,
                children: children
            }, void 0, false, {
                fileName: "[project]/src/app/analysis/page.tsx",
                lineNumber: 85,
                columnNumber: 43
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/analysis/page.tsx",
            lineNumber: 85,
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
_c1 = ContentReveal;
function AnalysisPage() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(76);
    if ($[0] !== "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18") {
        for(let $i = 0; $i < 76; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "bdb0b975a2935f7977544f85bf9e636ce952137caa893b1a9c75ffbc6270ba18";
    }
    const [selectedCard, setSelectedCard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("RACE");
    const { analysisData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"])();
    const { setPageTitle } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayout"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("ANALYSIS");
    const [textVisible, setTextVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isExiting, setIsExiting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pendingExitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const leavingPageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const t0 = !textVisible;
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            1
        ];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== t0) {
        t2 = {
            type: "easeOut",
            reverseType: "easeIn",
            duration: 800,
            reverse: t0,
            endCoords: t1,
            strength: 5
        };
        $[2] = t0;
        $[3] = t2;
    } else {
        t2 = $[3];
    }
    const [routeAnim] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t2);
    const textOffset = (1 - Math.min(1, Math.max(0, routeAnim))) * 110;
    let t3;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t3 = ({
            "AnalysisPage[runAfterTextExit]": (action, t4)=>{
                const leavePage = t4 === undefined ? false : t4;
                if (pendingExitRef.current || leavingPageRef.current) {
                    return false;
                }
                pendingExitRef.current = {
                    action,
                    leavePage
                };
                setIsExiting(true);
                setTextVisible(false);
                return true;
            }
        })["AnalysisPage[runAfterTextExit]"];
        $[4] = t3;
    } else {
        t3 = $[4];
    }
    const runAfterTextExit = t3;
    let t4;
    let t5;
    if ($[5] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = ({
            "AnalysisPage[useEffect()]": ()=>{
                const frame = requestAnimationFrame({
                    "AnalysisPage[useEffect() > requestAnimationFrame()]": ()=>{
                        if (!pendingExitRef.current && !leavingPageRef.current) {
                            setTextVisible(true);
                        }
                    }
                }["AnalysisPage[useEffect() > requestAnimationFrame()]"]);
                return ()=>cancelAnimationFrame(frame);
            }
        })["AnalysisPage[useEffect()]"];
        t5 = [];
        $[5] = t4;
        $[6] = t5;
    } else {
        t4 = $[5];
        t5 = $[6];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t4, t5);
    let t6;
    if ($[7] !== routeAnim || $[8] !== textVisible) {
        t6 = ({
            "AnalysisPage[useEffect()]": ()=>{
                const pending = pendingExitRef.current;
                if (!pending) {
                    return;
                }
                if (textVisible) {
                    return;
                }
                if (routeAnim > 0.001) {
                    return;
                }
                pendingExitRef.current = null;
                if (pending.leavePage) {
                    leavingPageRef.current = true;
                } else {
                    setIsExiting(false);
                    setTextVisible(true);
                }
                pending.action();
            }
        })["AnalysisPage[useEffect()]"];
        $[7] = routeAnim;
        $[8] = textVisible;
        $[9] = t6;
    } else {
        t6 = $[9];
    }
    let t7;
    if ($[10] !== isExiting || $[11] !== routeAnim || $[12] !== textVisible) {
        t7 = [
            routeAnim,
            textVisible,
            isExiting
        ];
        $[10] = isExiting;
        $[11] = routeAnim;
        $[12] = textVisible;
        $[13] = t7;
    } else {
        t7 = $[13];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t6, t7);
    let t8;
    let t9;
    if ($[14] !== setPageTitle) {
        t8 = ({
            "AnalysisPage[useEffect()]": ()=>{
                setPageTitle("ANALYSIS");
            }
        })["AnalysisPage[useEffect()]"];
        t9 = [
            setPageTitle
        ];
        $[14] = setPageTitle;
        $[15] = t8;
        $[16] = t9;
    } else {
        t8 = $[15];
        t9 = $[16];
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])(t8, t9);
    let t10;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = {
            type: "continuous",
            speed: 2
        };
        $[17] = t10;
    } else {
        t10 = $[17];
    }
    const [degrees] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t10);
    const demographicScores = {
        RACE: analysisData?.race,
        AGE: analysisData?.age,
        SEX: analysisData?.gender
    };
    let t11;
    if ($[18] === Symbol.for("react.memo_cache_sentinel")) {
        t11 = {};
        $[18] = t11;
    } else {
        t11 = $[18];
    }
    const [selectedDetails, setSelectedDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t11);
    const getSelectedDetail = function getSelectedDetail(category) {
        const scores = demographicScores[category];
        const override = selectedDetails[category];
        if (override !== undefined && scores?.[override] !== undefined) {
            return override;
        }
        return Object.entries(scores ?? {}).sort(_AnalysisPageGetSelectedDetailAnonymous)[0]?.[0];
    };
    const selectedScores = demographicScores[selectedCard];
    const selectedDetail = getSelectedDetail(selectedCard);
    const selectedPrediction = selectedDetail?.toUpperCase() ?? "UNKNOWN";
    const selectedPercentage = Math.round(100 * (selectedDetail !== undefined ? selectedScores?.[selectedDetail] ?? 0 : 0));
    let t12;
    if ($[19] !== selectedCard) {
        t12 = function handleDetailSelection(label) {
            setSelectedDetails({
                "AnalysisPage[handleDetailSelection > setSelectedDetails()]": (previous)=>({
                        ...previous,
                        [selectedCard]: label
                    })
            }["AnalysisPage[handleDetailSelection > setSelectedDetails()]"]);
        };
        $[19] = selectedCard;
        $[20] = t12;
    } else {
        t12 = $[20];
    }
    const handleDetailSelection = t12;
    let t13;
    if ($[21] !== isExiting) {
        t13 = function handleDemographics() {
            if (isExiting) {
                return;
            }
            setHovered(null);
            runAfterTextExit({
                "AnalysisPage[handleDemographics > runAfterTextExit()]": ()=>setPhase("DEMOGRAPHICS")
            }["AnalysisPage[handleDemographics > runAfterTextExit()]"]);
        };
        $[21] = isExiting;
        $[22] = t13;
    } else {
        t13 = $[22];
    }
    const handleDemographics = t13;
    let t14;
    if ($[23] !== isExiting || $[24] !== router) {
        t14 = function handleBackToTesting() {
            if (isExiting) {
                return;
            }
            setHovered(null);
            runAfterTextExit({
                "AnalysisPage[handleBackToTesting > runAfterTextExit()]": ()=>router.push("/testing")
            }["AnalysisPage[handleBackToTesting > runAfterTextExit()]"], true);
        };
        $[23] = isExiting;
        $[24] = router;
        $[25] = t14;
    } else {
        t14 = $[25];
    }
    const handleBackToTesting = t14;
    switch(phase){
        case "ANALYSIS":
            {
                let t15;
                if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
                    t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-semibold",
                        children: "A.I. ANALYSIS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 336,
                        columnNumber: 17
                    }, this);
                    $[26] = t15;
                } else {
                    t15 = $[26];
                }
                let t16;
                if ($[27] !== textOffset) {
                    t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t15
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 343,
                        columnNumber: 17
                    }, this);
                    $[27] = textOffset;
                    $[28] = t16;
                } else {
                    t16 = $[28];
                }
                let t17;
                if ($[29] === Symbol.for("react.memo_cache_sentinel")) {
                    t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-normal",
                        children: "A.I. HAS ESTIMATED THE FOLLOWING."
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 351,
                        columnNumber: 17
                    }, this);
                    $[29] = t17;
                } else {
                    t17 = $[29];
                }
                let t18;
                if ($[30] !== textOffset) {
                    t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t17
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 358,
                        columnNumber: 17
                    }, this);
                    $[30] = textOffset;
                    $[31] = t18;
                } else {
                    t18 = $[31];
                }
                let t19;
                if ($[32] === Symbol.for("react.memo_cache_sentinel")) {
                    t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-normal",
                        children: "FIX ESTIMATED INFORMATION IF NEEDED."
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 366,
                        columnNumber: 17
                    }, this);
                    $[32] = t19;
                } else {
                    t19 = $[32];
                }
                let t20;
                if ($[33] !== textOffset) {
                    t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t19
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 373,
                        columnNumber: 17
                    }, this);
                    $[33] = textOffset;
                    $[34] = t20;
                } else {
                    t20 = $[34];
                }
                let t21;
                if ($[35] !== t16 || $[36] !== t18 || $[37] !== t20) {
                    t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-8 top-20 z-20 text-[14px] tracking-tight",
                        children: [
                            t16,
                            t18,
                            t20
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 381,
                        columnNumber: 17
                    }, this);
                    $[35] = t16;
                    $[36] = t18;
                    $[37] = t20;
                    $[38] = t21;
                } else {
                    t21 = $[38];
                }
                let t22;
                if ($[39] !== analysisData || $[40] !== degrees || $[41] !== handleDemographics || $[42] !== textOffset) {
                    t22 = analysisData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 grid place-items-center pointer-events-none",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "\n                                    col-start-1 row-start-1\n                                    grid grid-cols-2 grid-rows-2\n                                    size-[min(35dvh,65dvw)]\n                                    gap-2 z-10 rotate-45\n                                    pointer-events-auto\n                                ",
                                children: [
                                    {
                                        text: "DEMOGRAPHICS"
                                    },
                                    {
                                        text: "COSMETIC\nCONCERNS"
                                    },
                                    {
                                        text: "SKIN TYPE\nDETAILS"
                                    },
                                    {
                                        text: "WEATHER"
                                    }
                                ].map({
                                    "AnalysisPage[(anonymous)()]": (t23)=>{
                                        const { text } = t23;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "\n                                            bg-gray-100\n                                            w-full h-full\n                                            flex items-center justify-center\n                                            text-center\n                                            whitespace-pre-line\n                                            text-[14px]\n                                            font-semibold\n                                            cursor-pointer\n                                            hover:bg-gray-200\n                                            transition-colors\n                                        ",
                                            onClick: text === "DEMOGRAPHICS" ? handleDemographics : undefined,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "-rotate-45",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                                                    offset: textOffset,
                                                    children: text
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/analysis/page.tsx",
                                                    lineNumber: 404,
                                                    columnNumber: 830
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/analysis/page.tsx",
                                                lineNumber: 404,
                                                columnNumber: 801
                                            }, this)
                                        }, text, false, {
                                            fileName: "[project]/src/app/analysis/page.tsx",
                                            lineNumber: 404,
                                            columnNumber: 26
                                        }, this);
                                    }
                                }["AnalysisPage[(anonymous)()]"])
                            }, void 0, false, {
                                fileName: "[project]/src/app/analysis/page.tsx",
                                lineNumber: 391,
                                columnNumber: 110
                            }, this),
                            [
                                {
                                    speed: 1.1,
                                    opacity: 0.5,
                                    scale: 0.9
                                },
                                {
                                    speed: 1.25,
                                    opacity: 0.25,
                                    scale: 0.95
                                },
                                {
                                    speed: 1.4,
                                    opacity: 0.1,
                                    scale: 1
                                }
                            ].map({
                                "AnalysisPage[(anonymous)()]": (t24)=>{
                                    const { speed, opacity, scale } = t24;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        className: "col-start-1 row-start-1 size-[65dvh] pointer-events-none",
                                        spacing: 8,
                                        dotSize: 2.5,
                                        color: "#000",
                                        radius: 0,
                                        scale: scale,
                                        style: {
                                            opacity,
                                            rotate: `${45 + degrees * speed}deg`
                                        }
                                    }, speed, false, {
                                        fileName: "[project]/src/app/analysis/page.tsx",
                                        lineNumber: 425,
                                        columnNumber: 24
                                    }, this);
                                }
                            }["AnalysisPage[(anonymous)()]"])
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 391,
                        columnNumber: 32
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                            offset: textOffset,
                            children: "NO ANALYSIS DATA AVAILABLE"
                        }, void 0, false, {
                            fileName: "[project]/src/app/analysis/page.tsx",
                            lineNumber: 430,
                            columnNumber: 61
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 430,
                        columnNumber: 56
                    }, this);
                    $[39] = analysisData;
                    $[40] = degrees;
                    $[41] = handleDemographics;
                    $[42] = textOffset;
                    $[43] = t22;
                } else {
                    t22 = $[43];
                }
                let t23;
                if ($[44] !== handleBackToTesting || $[45] !== hovered) {
                    t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        hovered: hovered,
                        setHovered: setHovered,
                        useDottedBorderBox: false,
                        text: "BACK",
                        onClick: handleBackToTesting
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 441,
                        columnNumber: 17
                    }, this);
                    $[44] = handleBackToTesting;
                    $[45] = hovered;
                    $[46] = t23;
                } else {
                    t23 = $[46];
                }
                let t24;
                if ($[47] !== analysisData || $[48] !== hovered) {
                    t24 = analysisData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        hovered: hovered,
                        setHovered: setHovered,
                        useDottedBorderBox: false,
                        text: "GET SUMMARY",
                        onClick: {
                            "AnalysisPage[<TestDiamond>.onClick]": ()=>{
                                setHovered(null);
                            }
                        }["AnalysisPage[<TestDiamond>.onClick]"]
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 450,
                        columnNumber: 33
                    }, this);
                    $[47] = analysisData;
                    $[48] = hovered;
                    $[49] = t24;
                } else {
                    t24 = $[49];
                }
                let t25;
                if ($[50] !== t23 || $[51] !== t24) {
                    t25 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 z-30 pointer-events-none",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "pointer-events-auto",
                            children: [
                                t23,
                                t24
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/analysis/page.tsx",
                            lineNumber: 463,
                            columnNumber: 76
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 463,
                        columnNumber: 17
                    }, this);
                    $[50] = t23;
                    $[51] = t24;
                    $[52] = t25;
                } else {
                    t25 = $[52];
                }
                let t26;
                if ($[53] !== isExiting || $[54] !== t21 || $[55] !== t22 || $[56] !== t25) {
                    t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "relative min-h-dvh w-full grid place-items-center font-roobert overflow-hidden select-none",
                        "aria-busy": isExiting,
                        inert: isExiting,
                        children: [
                            t21,
                            t22,
                            t25
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 472,
                        columnNumber: 17
                    }, this);
                    $[53] = isExiting;
                    $[54] = t21;
                    $[55] = t22;
                    $[56] = t25;
                    $[57] = t26;
                } else {
                    t26 = $[57];
                }
                return t26;
            }
        case "DEMOGRAPHICS":
            {
                let t15;
                if ($[58] === Symbol.for("react.memo_cache_sentinel")) {
                    t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-semibold",
                        children: "A.I. ANALYSIS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 487,
                        columnNumber: 17
                    }, this);
                    $[58] = t15;
                } else {
                    t15 = $[58];
                }
                let t16;
                if ($[59] !== textOffset) {
                    t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t15
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 494,
                        columnNumber: 17
                    }, this);
                    $[59] = textOffset;
                    $[60] = t16;
                } else {
                    t16 = $[60];
                }
                let t17;
                if ($[61] === Symbol.for("react.memo_cache_sentinel")) {
                    t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-normal text-[52px] translate-x-[-4px]",
                        children: "DEMOGRAPHICS"
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 502,
                        columnNumber: 17
                    }, this);
                    $[61] = t17;
                } else {
                    t17 = $[61];
                }
                let t18;
                if ($[62] !== textOffset) {
                    t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t17
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 509,
                        columnNumber: 17
                    }, this);
                    $[62] = textOffset;
                    $[63] = t18;
                } else {
                    t18 = $[63];
                }
                let t19;
                if ($[64] === Symbol.for("react.memo_cache_sentinel")) {
                    t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block font-normal text-[15px] translate-x-[-1px]",
                        children: "PREDICTED RACE & AGE"
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 517,
                        columnNumber: 17
                    }, this);
                    $[64] = t19;
                } else {
                    t19 = $[64];
                }
                let t20;
                if ($[65] !== textOffset) {
                    t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TextReveal, {
                        offset: textOffset,
                        children: t19
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 524,
                        columnNumber: 17
                    }, this);
                    $[65] = textOffset;
                    $[66] = t20;
                } else {
                    t20 = $[66];
                }
                let t21;
                if ($[67] === Symbol.for("react.memo_cache_sentinel")) {
                    t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-20"
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 532,
                        columnNumber: 17
                    }, this);
                    $[67] = t21;
                } else {
                    t21 = $[67];
                }
                let t22;
                if ($[68] !== selectedPercentage || $[69] !== selectedPrediction) {
                    t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DemographicsPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        selectedPrediction: selectedPrediction,
                        selectedPercentage: selectedPercentage
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 539,
                        columnNumber: 17
                    }, this);
                    $[68] = selectedPercentage;
                    $[69] = selectedPrediction;
                    $[70] = t22;
                } else {
                    t22 = $[70];
                }
                let t23;
                if ($[71] !== handleDetailSelection || $[72] !== selectedCard || $[73] !== selectedDetail || $[74] !== selectedScores) {
                    t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DetailsPanel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        category: selectedCard,
                        scores: selectedScores,
                        selectedDetail: selectedDetail,
                        onSelect: handleDetailSelection
                    }, void 0, false, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 548,
                        columnNumber: 17
                    }, this);
                    $[71] = handleDetailSelection;
                    $[72] = selectedCard;
                    $[73] = selectedDetail;
                    $[74] = selectedScores;
                    $[75] = t23;
                } else {
                    t23 = $[75];
                }
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                    className: "relative min-h-dvh w-full grid place-items-center font-roobert overflow-hidden select-none",
                    "aria-busy": isExiting,
                    inert: isExiting,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute left-8 top-20 z-20 text-[14px] tracking-tight",
                        children: [
                            t16,
                            t18,
                            t20,
                            t21,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ContentReveal, {
                                offset: textOffset,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative flex flex-row gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-2",
                                            children: [
                                                "RACE",
                                                "AGE",
                                                "SEX"
                                            ].map({
                                                "AnalysisPage[(anonymous)()]": (category_0)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DemographicCard$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        topText: getSelectedDetail(category_0)?.toUpperCase() ?? "UNKNOWN",
                                                        bottomText: category_0,
                                                        selected: selectedCard === category_0,
                                                        onClick: {
                                                            "AnalysisPage[(anonymous)() > <DemographicCard>.onClick]": ()=>setSelectedCard(category_0)
                                                        }["AnalysisPage[(anonymous)() > <DemographicCard>.onClick]"]
                                                    }, category_0, false, {
                                                        fileName: "[project]/src/app/analysis/page.tsx",
                                                        lineNumber: 558,
                                                        columnNumber: 66
                                                    }, this)
                                            }["AnalysisPage[(anonymous)()]"])
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/analysis/page.tsx",
                                            lineNumber: 557,
                                            columnNumber: 338
                                        }, this),
                                        t22,
                                        t23
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/analysis/page.tsx",
                                    lineNumber: 557,
                                    columnNumber: 292
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/analysis/page.tsx",
                                lineNumber: 557,
                                columnNumber: 257
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/analysis/page.tsx",
                        lineNumber: 557,
                        columnNumber: 165
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/analysis/page.tsx",
                    lineNumber: 557,
                    columnNumber: 16
                }, this);
            }
    }
    return null;
}
_s(AnalysisPage, "P4H74mkCpvMEpzs4ppG3zRKwu1U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$AnalysisContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAnalysis"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LayoutContext$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayout"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c2 = AnalysisPage;
function _AnalysisPageGetSelectedDetailAnonymous(t0, t1) {
    const [, a] = t0;
    const [, b] = t1;
    return b - a;
}
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "TextReveal");
__turbopack_context__.k.register(_c1, "ContentReveal");
__turbopack_context__.k.register(_c2, "AnalysisPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/ConfidenceCircle.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ConfidenceCircle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ConfidenceCircle(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "81cd92706ab390c7a87c44242c6c4a460262b6d14cecd4428444fd7069eae6d9") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "81cd92706ab390c7a87c44242c6c4a460262b6d14cecd4428444fd7069eae6d9";
    }
    const { percentage, size: t1, strokeWidth: t2 } = t0;
    const size = t1 === undefined ? 200 : t1;
    const strokeWidth = t2 === undefined ? 4 : t2;
    const radius = (size - strokeWidth) / 2;
    const target = Math.min(100, Math.max(0, percentage));
    let t3;
    if ($[1] !== target) {
        t3 = {
            from: 0,
            to: target,
            start: 0,
            end: 1
        };
        $[1] = target;
        $[2] = t3;
    } else {
        t3 = $[2];
    }
    const [transition, setTransition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(t3);
    const t4 = transition.end === 0;
    let t5;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [
            1
        ];
        $[3] = t5;
    } else {
        t5 = $[3];
    }
    let t6;
    if ($[4] !== t4) {
        t6 = {
            type: "ease",
            reverseType: "ease",
            duration: 500,
            reverse: t4,
            endCoords: t5,
            strength: 6
        };
        $[4] = t4;
        $[5] = t6;
    } else {
        t6 = $[5];
    }
    const [position] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t6);
    const progress = Math.min(1, Math.max(0, (position - transition.start) / (transition.end - transition.start)));
    const animatedPercentage = transition.from + (transition.to - transition.from) * progress;
    if (target !== transition.to) {
        setTransition({
            from: animatedPercentage,
            to: target,
            start: position,
            end: position >= 0.5 ? 0 : 1
        });
    }
    const t7 = `0 0 ${size} ${size}`;
    const t8 = size / 2;
    const t9 = size / 2;
    let t10;
    if ($[6] !== radius || $[7] !== strokeWidth || $[8] !== t8 || $[9] !== t9) {
        t10 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: t8,
            cy: t9,
            r: radius,
            fill: "none",
            stroke: "#E5E7EB",
            strokeWidth: strokeWidth
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ConfidenceCircle.tsx",
            lineNumber: 81,
            columnNumber: 11
        }, this);
        $[6] = radius;
        $[7] = strokeWidth;
        $[8] = t8;
        $[9] = t9;
        $[10] = t10;
    } else {
        t10 = $[10];
    }
    const t11 = size / 2;
    const t12 = size / 2;
    const t13 = `${animatedPercentage} 100`;
    const t14 = `rotate(-90 ${size / 2} ${size / 2})`;
    let t15;
    if ($[11] !== radius || $[12] !== strokeWidth || $[13] !== t11 || $[14] !== t12 || $[15] !== t13 || $[16] !== t14) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
            cx: t11,
            cy: t12,
            r: radius,
            fill: "none",
            stroke: "#1A1B1C",
            strokeWidth: strokeWidth,
            pathLength: 100,
            strokeDasharray: t13,
            transform: t14
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ConfidenceCircle.tsx",
            lineNumber: 96,
            columnNumber: 11
        }, this);
        $[11] = radius;
        $[12] = strokeWidth;
        $[13] = t11;
        $[14] = t12;
        $[15] = t13;
        $[16] = t14;
        $[17] = t15;
    } else {
        t15 = $[17];
    }
    let t16;
    if ($[18] !== size || $[19] !== t10 || $[20] !== t15 || $[21] !== t7) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                width: size,
                height: size,
                viewBox: t7,
                children: [
                    t10,
                    t15
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/ConfidenceCircle.tsx",
                lineNumber: 109,
                columnNumber: 37
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/ConfidenceCircle.tsx",
            lineNumber: 109,
            columnNumber: 11
        }, this);
        $[18] = size;
        $[19] = t10;
        $[20] = t15;
        $[21] = t7;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    return t16;
}
_s(ConfidenceCircle, "D3QGpAI4NLo5lbXUhp8MpKjYjyE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = ConfidenceCircle;
var _c;
__turbopack_context__.k.register(_c, "ConfidenceCircle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DemographicCard.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DemographicCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function DemographicCard(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(21);
    if ($[0] !== "b5abd799887d92aa46591513a71a7d1a0aba37e3968ed53db89b8a45e2cfdda2") {
        for(let $i = 0; $i < 21; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "b5abd799887d92aa46591513a71a7d1a0aba37e3968ed53db89b8a45e2cfdda2";
    }
    const { topText, bottomText, selected, onClick } = t0;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const t1 = !selected;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            1
        ];
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    let t3;
    if ($[2] !== t1) {
        t3 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 300,
            reverse: t1,
            endCoords: t2,
            strength: 3
        };
        $[2] = t1;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const [opacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t3);
    const t4 = !hovered;
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [
            0.025
        ];
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    let t6;
    if ($[5] !== t4) {
        t6 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 300,
            reverse: t4,
            endCoords: t5,
            strength: 4
        };
        $[5] = t4;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const [opacityHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t6);
    let t7;
    let t8;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "DemographicCard[<div>.onMouseEnter]": ()=>{
                setHovered(true);
            }
        })["DemographicCard[<div>.onMouseEnter]"];
        t8 = ({
            "DemographicCard[<div>.onMouseLeave]": ()=>{
                setHovered(false);
            }
        })["DemographicCard[<div>.onMouseLeave]"];
        $[7] = t7;
        $[8] = t8;
    } else {
        t7 = $[7];
        t8 = $[8];
    }
    const t9 = `rgba(15, 15, 15, ${selected ? 0.05 + opacity + opacityHover : hovered ? 0.05 + opacityHover : 0.05 + opacity + opacityHover})`;
    const t10 = `rgb(${selected ? 255 : 15}, ${selected ? 255 : 15}, ${selected ? 255 : 15})`;
    let t11;
    if ($[9] !== t10 || $[10] !== t9) {
        t11 = {
            backgroundColor: t9,
            color: t10
        };
        $[9] = t10;
        $[10] = t9;
        $[11] = t11;
    } else {
        t11 = $[11];
    }
    let t12;
    if ($[12] !== topText) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: topText
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicCard.tsx",
            lineNumber: 108,
            columnNumber: 11
        }, this);
        $[12] = topText;
        $[13] = t12;
    } else {
        t12 = $[13];
    }
    let t13;
    if ($[14] !== bottomText) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: bottomText
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicCard.tsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[14] = bottomText;
        $[15] = t13;
    } else {
        t13 = $[15];
    }
    let t14;
    if ($[16] !== onClick || $[17] !== t11 || $[18] !== t12 || $[19] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                flex flex-col justify-between\n                w-[12dvw] h-[12dvh]\n                px-4 py-3 font-semibold\n                border-t-[1.5px] border-t-black\n                cursor-pointer\n            ",
            onMouseEnter: t7,
            onMouseLeave: t8,
            onClick: onClick,
            style: t11,
            children: [
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DemographicCard.tsx",
            lineNumber: 124,
            columnNumber: 11
        }, this);
        $[16] = onClick;
        $[17] = t11;
        $[18] = t12;
        $[19] = t13;
        $[20] = t14;
    } else {
        t14 = $[20];
    }
    return t14;
}
_s(DemographicCard, "rUsJ+2SIWmiIqws72of8Q4KJIh4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = DemographicCard;
var _c;
__turbopack_context__.k.register(_c, "DemographicCard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DemographicsPanel.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DemographicsPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ConfidenceCircle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/ConfidenceCircle.tsx [app-client] (ecmascript)");
;
;
;
function DemographicsPanel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(13);
    if ($[0] !== "3fc0466600a12ac51d178627d7eb2eb5b18c9fb3276ce802bfee3a0d03e80393") {
        for(let $i = 0; $i < 13; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "3fc0466600a12ac51d178627d7eb2eb5b18c9fb3276ce802bfee3a0d03e80393";
    }
    const { selectedPrediction, selectedPercentage } = t0;
    let t1;
    if ($[1] !== selectedPrediction) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: selectedPrediction
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 21,
            columnNumber: 10
        }, this);
        $[1] = selectedPrediction;
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    let t2;
    let t3;
    if ($[3] !== selectedPercentage) {
        t2 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$ConfidenceCircle$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            percentage: selectedPercentage,
            size: 300,
            strokeWidth: 5
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 30,
            columnNumber: 10
        }, this);
        t3 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: selectedPercentage
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 31,
            columnNumber: 10
        }, this);
        $[3] = selectedPercentage;
        $[4] = t2;
        $[5] = t3;
    } else {
        t2 = $[4];
        t3 = $[5];
    }
    let t4;
    if ($[6] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "scale-x-[0.8] text-[26px] translate-y-[-7px]",
            children: "%"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 41,
            columnNumber: 10
        }, this);
        $[6] = t4;
    } else {
        t4 = $[6];
    }
    let t5;
    if ($[7] !== t2 || $[8] !== t3) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "self-end flex flex-row gap-1 h-[36dvh] w-[36dvh] items-center justify-center",
            children: [
                t2,
                t3,
                t4
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 48,
            columnNumber: 10
        }, this);
        $[7] = t2;
        $[8] = t3;
        $[9] = t5;
    } else {
        t5 = $[9];
    }
    let t6;
    if ($[10] !== t1 || $[11] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-[55dvw] h-[55dvh] bg-gray-100",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-row justify-between w-full h-full px-5 py-6 font-semibold text-[36px] text-gray-800 border-t-[1.5px] border-black",
                children: [
                    t1,
                    t5
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
                lineNumber: 57,
                columnNumber: 59
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DemographicsPanel.tsx",
            lineNumber: 57,
            columnNumber: 10
        }, this);
        $[10] = t1;
        $[11] = t5;
        $[12] = t6;
    } else {
        t6 = $[12];
    }
    return t6;
}
_c = DemographicsPanel;
var _c;
__turbopack_context__.k.register(_c, "DemographicsPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/ui/DetailsPanel.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DetailsPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function DetailsRow(t0) {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(29);
    if ($[0] !== "98e5966e5c76c5ed99daf9f02c4809f5cb163153fd2306c59d471e18a075401d") {
        for(let $i = 0; $i < 29; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "98e5966e5c76c5ed99daf9f02c4809f5cb163153fd2306c59d471e18a075401d";
    }
    const { label, confidence, selected, onClick } = t0;
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const t1 = !hovered || selected;
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            0.08
        ];
        $[1] = t2;
    } else {
        t2 = $[1];
    }
    let t3;
    if ($[2] !== t1) {
        t3 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 300,
            reverse: t1,
            endCoords: t2,
            strength: 4
        };
        $[2] = t1;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const [hoverOpacity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t3);
    const t4 = !selected;
    let t5;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = [
            1
        ];
        $[4] = t5;
    } else {
        t5 = $[4];
    }
    let t6;
    if ($[5] !== t4) {
        t6 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 300,
            reverse: t4,
            endCoords: t5,
            strength: 4
        };
        $[5] = t4;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const [selectionProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t6);
    const backgroundOpacity = selectionProgress + hoverOpacity * (1 - selectionProgress);
    const red = 31 + 224 * selectionProgress;
    const green = 41 + 214 * selectionProgress;
    const blue = 55 + 200 * selectionProgress;
    let t7;
    let t8;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = ({
            "DetailsRow[<button>.onMouseEnter]": ()=>setHovered(true)
        })["DetailsRow[<button>.onMouseEnter]"];
        t8 = ({
            "DetailsRow[<button>.onMouseLeave]": ()=>setHovered(false)
        })["DetailsRow[<button>.onMouseLeave]"];
        $[7] = t7;
        $[8] = t8;
    } else {
        t7 = $[7];
        t8 = $[8];
    }
    const t9 = `rgba(15, 15, 15, ${backgroundOpacity})`;
    const t10 = `rgb(${red}, ${green}, ${blue})`;
    let t11;
    if ($[9] !== t10 || $[10] !== t9) {
        t11 = {
            backgroundColor: t9,
            color: t10
        };
        $[9] = t10;
        $[10] = t9;
        $[11] = t11;
    } else {
        t11 = $[11];
    }
    let t12;
    if ($[12] !== selectionProgress) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                    size-[8px] rotate-45\n                    border border-current\n                    grid place-items-center\n                    shrink-0\n                ",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "size-[4px] bg-current",
                style: {
                    opacity: selectionProgress,
                    scale: selectionProgress
                }
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DetailsPanel.tsx",
                lineNumber: 116,
                columnNumber: 209
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[12] = selectionProgress;
        $[13] = t12;
    } else {
        t12 = $[13];
    }
    let t13;
    if ($[14] !== label) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "capitalize",
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 127,
            columnNumber: 11
        }, this);
        $[14] = label;
        $[15] = t13;
    } else {
        t13 = $[15];
    }
    let t14;
    if ($[16] !== t12 || $[17] !== t13) {
        t14 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3",
            children: [
                t12,
                t13
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[16] = t12;
        $[17] = t13;
        $[18] = t14;
    } else {
        t14 = $[18];
    }
    let t15;
    if ($[19] !== confidence) {
        t15 = Math.round(confidence * 100);
        $[19] = confidence;
        $[20] = t15;
    } else {
        t15 = $[20];
    }
    let t16;
    if ($[21] !== t15) {
        t16 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            children: [
                t15,
                " %"
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 152,
            columnNumber: 11
        }, this);
        $[21] = t15;
        $[22] = t16;
    } else {
        t16 = $[22];
    }
    let t17;
    if ($[23] !== onClick || $[24] !== selected || $[25] !== t11 || $[26] !== t14 || $[27] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            "aria-pressed": selected,
            className: "\n                flex flex-row justify-between\n                items-center px-4 py-3\n                text-[14px] cursor-pointer\n                w-full text-left\n            ",
            onMouseEnter: t7,
            onMouseLeave: t8,
            onClick: onClick,
            style: t11,
            children: [
                t14,
                t16
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 160,
            columnNumber: 11
        }, this);
        $[23] = onClick;
        $[24] = selected;
        $[25] = t11;
        $[26] = t14;
        $[27] = t16;
        $[28] = t17;
    } else {
        t17 = $[28];
    }
    return t17;
}
_s(DetailsRow, "Gp6tM3kQiIQRJ2aYKRhXv0Rs/B8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = DetailsRow;
function DetailsPanel(t0) {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(25);
    if ($[0] !== "98e5966e5c76c5ed99daf9f02c4809f5cb163153fd2306c59d471e18a075401d") {
        for(let $i = 0; $i < 25; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "98e5966e5c76c5ed99daf9f02c4809f5cb163153fd2306c59d471e18a075401d";
    }
    const { category, scores, selectedDetail, onSelect } = t0;
    let t1;
    let t2;
    let t3;
    let t4;
    if ($[1] !== category || $[2] !== onSelect || $[3] !== scores || $[4] !== selectedDetail) {
        const entries = Object.entries(scores ?? {}).sort(_DetailsPanelAnonymous);
        t3 = "\n            w-[28dvw] h-[55dvh]\n            bg-gray-100\n            border-t-[1.5px] border-black\n            flex flex-col\n        ";
        let t5;
        if ($[9] !== category) {
            t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: category
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DetailsPanel.tsx",
                lineNumber: 195,
                columnNumber: 12
            }, this);
            $[9] = category;
            $[10] = t5;
        } else {
            t5 = $[10];
        }
        let t6;
        if ($[11] === Symbol.for("react.memo_cache_sentinel")) {
            t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: "A.I. CONFIDENCE"
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DetailsPanel.tsx",
                lineNumber: 203,
                columnNumber: 12
            }, this);
            $[11] = t6;
        } else {
            t6 = $[11];
        }
        if ($[12] !== t5) {
            t4 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between px-4 py-3 text-[14px]",
                children: [
                    t5,
                    t6
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DetailsPanel.tsx",
                lineNumber: 209,
                columnNumber: 12
            }, this);
            $[12] = t5;
            $[13] = t4;
        } else {
            t4 = $[13];
        }
        t1 = "flex flex-col overflow-y-auto";
        let t7;
        if ($[14] !== category || $[15] !== onSelect || $[16] !== selectedDetail) {
            t7 = ({
                "DetailsPanel[entries.map()]": (t8)=>{
                    const [label, confidence] = t8;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailsRow, {
                        label: label,
                        confidence: confidence,
                        selected: selectedDetail === label,
                        onClick: {
                            "DetailsPanel[entries.map() > <DetailsRow>.onClick]": ()=>onSelect(label)
                        }["DetailsPanel[entries.map() > <DetailsRow>.onClick]"]
                    }, `${category}-${label}`, false, {
                        fileName: "[project]/src/components/ui/DetailsPanel.tsx",
                        lineNumber: 221,
                        columnNumber: 18
                    }, this);
                }
            })["DetailsPanel[entries.map()]"];
            $[14] = category;
            $[15] = onSelect;
            $[16] = selectedDetail;
            $[17] = t7;
        } else {
            t7 = $[17];
        }
        t2 = entries.map(t7);
        $[1] = category;
        $[2] = onSelect;
        $[3] = scores;
        $[4] = selectedDetail;
        $[5] = t1;
        $[6] = t2;
        $[7] = t3;
        $[8] = t4;
    } else {
        t1 = $[5];
        t2 = $[6];
        t3 = $[7];
        t4 = $[8];
    }
    let t5;
    if ($[18] !== t1 || $[19] !== t2) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t1,
            children: t2
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 250,
            columnNumber: 10
        }, this);
        $[18] = t1;
        $[19] = t2;
        $[20] = t5;
    } else {
        t5 = $[20];
    }
    let t6;
    if ($[21] !== t3 || $[22] !== t4 || $[23] !== t5) {
        t6 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t3,
            children: [
                t4,
                t5
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DetailsPanel.tsx",
            lineNumber: 259,
            columnNumber: 10
        }, this);
        $[21] = t3;
        $[22] = t4;
        $[23] = t5;
        $[24] = t6;
    } else {
        t6 = $[24];
    }
    return t6;
}
_c1 = DetailsPanel;
function _DetailsPanelAnonymous(t0, t1) {
    const [, a] = t0;
    const [, b] = t1;
    return b - a;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "DetailsRow");
__turbopack_context__.k.register(_c1, "DetailsPanel");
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
    if ($[0] !== "d7946e6c8b1dac1a5a0d224d152abc449be853b05f6b10851e8de266e9c72ba6") {
        for(let $i = 0; $i < 53; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d7946e6c8b1dac1a5a0d224d152abc449be853b05f6b10851e8de266e9c72ba6";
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
            lineNumber: 142,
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
            lineNumber: 152,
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
            lineNumber: 172,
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
            lineNumber: 181,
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
            lineNumber: 201,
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
            className: "relative flex flex-row items-center gap-5 discover--container cursor-pointer",
            onMouseEnter: t12,
            onMouseLeave: t13,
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
            lineNumber: 210,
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
            lineNumber: 224,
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
            lineNumber: 234,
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
    if ($[0] !== "d1fdd9f7805840fa02616428c0424aa7d49f166da152a39336f636e5ad4c79f4") {
        for(let $i = 0; $i < 53; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "d1fdd9f7805840fa02616428c0424aa7d49f166da152a39336f636e5ad4c79f4";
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
    let t18;
    if ($[20] !== t17 || $[21] !== text) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px] pointer-events-none",
            style: t17,
            children: text
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 141,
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
            className: "\n                                    w-0 h-0\n                                    border-t-[5px] border-t-transparent\n                                    border-b-[5px] border-b-transparent\n                                    border-l-[8px] border-l-black\n                                    -rotate-45\n                                ",
            style: {
                scale: t21
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 162,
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
            lineNumber: 172,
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
            lineNumber: 192,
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
            lineNumber: 201,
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
            className: "relative flex flex-row items-center gap-5 test--container cursor-pointer",
            onMouseEnter: t12,
            onMouseLeave: t13,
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
            lineNumber: 210,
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
            lineNumber: 224,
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
            lineNumber: 234,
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

//# sourceMappingURL=src_13voaomqxd4yb._.js.map