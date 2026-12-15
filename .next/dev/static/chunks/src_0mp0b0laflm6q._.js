(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/src/app/page.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function Home() {
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(32);
    if ($[0] !== "494bd7d6672c281745c0324ebf2fd3bdad4cf2f63a0651966a0bcad86d284e13") {
        for(let $i = 0; $i < 32; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "494bd7d6672c281745c0324ebf2fd3bdad4cf2f63a0651966a0bcad86d284e13";
    }
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const t0 = hovered !== "discover";
    let t1;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = [
            30
        ];
        $[1] = t1;
    } else {
        t1 = $[1];
    }
    let t2;
    if ($[2] !== t0) {
        t2 = {
            type: "easeOut",
            reverseType: "easeOut",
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
    const [discoverOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t2);
    const t3 = hovered !== "test";
    let t4;
    if ($[4] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = [
            -30
        ];
        $[4] = t4;
    } else {
        t4 = $[4];
    }
    let t5;
    if ($[5] !== t3) {
        t5 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 800,
            reverse: t3,
            endCoords: t4,
            strength: 5
        };
        $[5] = t3;
        $[6] = t5;
    } else {
        t5 = $[6];
    }
    const [testOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t5);
    const t6 = hovered !== "discover";
    let t7;
    if ($[7] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = [
            50
        ];
        $[7] = t7;
    } else {
        t7 = $[7];
    }
    let t8;
    if ($[8] !== t6) {
        t8 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 800,
            reverse: t6,
            endCoords: t7
        };
        $[8] = t6;
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    const [alignRight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t8);
    const t9 = hovered !== "test";
    let t10;
    if ($[10] === Symbol.for("react.memo_cache_sentinel")) {
        t10 = [
            -50
        ];
        $[10] = t10;
    } else {
        t10 = $[10];
    }
    let t11;
    if ($[11] !== t9) {
        t11 = {
            type: "easeOut",
            reverseType: "easeOut",
            duration: 800,
            reverse: t9,
            endCoords: t10
        };
        $[11] = t9;
        $[12] = t11;
    } else {
        t11 = $[12];
    }
    const [alignLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t11);
    const alignment = 50 + alignRight + alignLeft;
    let t12;
    if ($[13] !== hovered) {
        t12 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            hovered: hovered,
            setHovered: setHovered,
            onClick: _HomeDiscoverDiamondOnClick
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 116,
            columnNumber: 11
        }, this);
        $[13] = hovered;
        $[14] = t12;
    } else {
        t12 = $[14];
    }
    const t13 = `translateX(${discoverOffset + testOffset}vw)`;
    let t14;
    if ($[15] !== t13) {
        t14 = {
            transform: t13
        };
        $[15] = t13;
        $[16] = t14;
    } else {
        t14 = $[16];
    }
    let t15;
    if ($[17] === Symbol.for("react.memo_cache_sentinel")) {
        t15 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block",
            children: "Sophisticated"
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 135,
            columnNumber: 11
        }, this);
        $[17] = t15;
    } else {
        t15 = $[17];
    }
    const t16 = `${alignment}%`;
    const t17 = `translateX(${-alignment}%)`;
    let t18;
    if ($[18] !== t16 || $[19] !== t17) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "relative block w-max",
            style: {
                left: t16,
                transform: t17
            },
            children: "skincare"
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 144,
            columnNumber: 11
        }, this);
        $[18] = t16;
        $[19] = t17;
        $[20] = t18;
    } else {
        t18 = $[20];
    }
    let t19;
    if ($[21] !== t14 || $[22] !== t18) {
        t19 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "\n                  absolute\n                  left-1/2\n                  top-1/2\n                  -translate-x-1/2\n                  -translate-y-1/2\n                  font-normal\n                  text-[6.6667vw]\n                  leading-[0.9375]\n                  tracking-[-0.07em]\n                  text-[#1A1B1C]\n                  select-none\n                  whitespace-nowrap\n                  pointer-events-none\n                  w-max\n              ",
            style: t14,
            children: [
                t15,
                t18
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 156,
            columnNumber: 11
        }, this);
        $[21] = t14;
        $[22] = t18;
        $[23] = t19;
    } else {
        t19 = $[23];
    }
    let t20;
    if ($[24] !== hovered) {
        t20 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            hovered: hovered,
            setHovered: setHovered,
            onClick: _HomeTestDiamondOnClick
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 165,
            columnNumber: 11
        }, this);
        $[24] = hovered;
        $[25] = t20;
    } else {
        t20 = $[25];
    }
    let t21;
    if ($[26] === Symbol.for("react.memo_cache_sentinel")) {
        t21 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 173,
            columnNumber: 11
        }, this);
        $[26] = t21;
    } else {
        t21 = $[26];
    }
    let t22;
    if ($[27] === Symbol.for("react.memo_cache_sentinel")) {
        t22 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
            className: "\n                absolute\n                left-0\n                bottom-0\n                p-8\n                font-medium\n                text-[14px]\n                text-gray-700\n                leading-6\n                select-none\n            ",
            children: [
                "SKINSTRIC DEVELOPED AN A.I. THAT CREATES A",
                t21,
                "HIGHLY-PERSONALIZED ROUTINE TAILORED TO",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 180,
                    columnNumber: 372
                }, this),
                "WHAT YOUR SKIN NEEDS."
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 180,
            columnNumber: 11
        }, this);
        $[27] = t22;
    } else {
        t22 = $[27];
    }
    let t23;
    if ($[28] !== t12 || $[29] !== t19 || $[30] !== t20) {
        t23 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "relative min-h-dvh w-full overflow-hidden font-roobert",
            children: [
                t12,
                t19,
                t20,
                t22
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 187,
            columnNumber: 11
        }, this);
        $[28] = t12;
        $[29] = t19;
        $[30] = t20;
        $[31] = t23;
    } else {
        t23 = $[31];
    }
    return t23;
}
_s(Home, "xWs37U5WoRaTfDB4r4/+Optb0A4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Home;
function _HomeTestDiamondOnClick() {
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"].push("/test");
}
function _HomeDiscoverDiamondOnClick() {}
var _c;
__turbopack_context__.k.register(_c, "Home");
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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(60);
    if ($[0] !== "e28598fe48c9688f4d83e2603f1613fc1b645ecde53d72f507fba7d5e209613f") {
        for(let $i = 0; $i < 60; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "e28598fe48c9688f4d83e2603f1613fc1b645ecde53d72f507fba7d5e209613f";
    }
    const { hovered, setHovered, onClick } = t0;
    const t1 = hovered !== "discover";
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            0.8,
            0.39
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
            duration: 500,
            reverse: t1,
            endCoords: t2
        };
        $[2] = t1;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t3);
    const t4 = hovered !== "test";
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
            duration: 500,
            reverse: t4,
            endCoords: t5
        };
        $[5] = t4;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t6);
    const t7 = `translateX(${-push * 75}%)`;
    let t8;
    if ($[7] !== t7) {
        t8 = {
            transform: t7
        };
        $[7] = t7;
        $[8] = t8;
    } else {
        t8 = $[8];
    }
    let t9;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#999999",
            radius: 0,
            scale: 1
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    const t10 = 1 + x / 8;
    const t11 = `${x * 100}%`;
    let t12;
    if ($[10] !== t11) {
        t12 = {
            opacity: t11
        };
        $[10] = t11;
        $[11] = t12;
    } else {
        t12 = $[11];
    }
    let t13;
    if ($[12] !== t10 || $[13] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#bbbbbb",
            radius: 0,
            scale: t10,
            style: t12
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 98,
            columnNumber: 11
        }, this);
        $[12] = t10;
        $[13] = t12;
        $[14] = t13;
    } else {
        t13 = $[14];
    }
    const t14 = 1 + x / 4;
    const t15 = `${x * 100}%`;
    let t16;
    if ($[15] !== t15) {
        t16 = {
            opacity: t15
        };
        $[15] = t15;
        $[16] = t16;
    } else {
        t16 = $[16];
    }
    let t17;
    if ($[17] !== t14 || $[18] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#dddddd",
            radius: 0,
            scale: t14,
            style: t16
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 119,
            columnNumber: 11
        }, this);
        $[17] = t14;
        $[18] = t16;
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    let t18;
    if ($[20] !== t13 || $[21] !== t17 || $[22] !== t8) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid",
            style: t8,
            children: [
                t9,
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[20] = t13;
        $[21] = t17;
        $[22] = t8;
        $[23] = t18;
    } else {
        t18 = $[23];
    }
    const t19 = `translateX(${-push * 175}%)`;
    let t20;
    if ($[24] !== t19) {
        t20 = {
            transform: t19
        };
        $[24] = t19;
        $[25] = t20;
    } else {
        t20 = $[25];
    }
    let t21;
    let t22;
    let t23;
    let t24;
    if ($[26] !== setHovered) {
        t21 = ({
            "DiscoverDiamond[<button>.onMouseEnter]": ()=>setHovered("discover")
        })["DiscoverDiamond[<button>.onMouseEnter]"];
        t22 = ({
            "DiscoverDiamond[<button>.onMouseLeave]": ()=>setHovered(null)
        })["DiscoverDiamond[<button>.onMouseLeave]"];
        t23 = ({
            "DiscoverDiamond[<button>.onFocus]": ()=>setHovered("discover")
        })["DiscoverDiamond[<button>.onFocus]"];
        t24 = ({
            "DiscoverDiamond[<button>.onBlur]": ()=>setHovered(null)
        })["DiscoverDiamond[<button>.onBlur]"];
        $[26] = setHovered;
        $[27] = t21;
        $[28] = t22;
        $[29] = t23;
        $[30] = t24;
    } else {
        t21 = $[27];
        t22 = $[28];
        t23 = $[29];
        t24 = $[30];
    }
    const t25 = `scale(${1 + x})`;
    let t26;
    if ($[31] !== t25) {
        t26 = {
            transform: t25
        };
        $[31] = t25;
        $[32] = t26;
    } else {
        t26 = $[32];
    }
    const t27 = `scale(${1 - y})`;
    let t28;
    if ($[33] !== t27) {
        t28 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                            w-0 h-0\n                            border-t-[5px] border-t-transparent\n                            border-b-[5px] border-b-transparent\n                            border-r-[8px] border-r-black\n                            -rotate-45",
            style: {
                transform: t27
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 189,
            columnNumber: 11
        }, this);
        $[33] = t27;
        $[34] = t28;
    } else {
        t28 = $[34];
    }
    let t29;
    if ($[35] !== t26 || $[36] !== t28) {
        t29 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "size-8 border absolute border-black rotate-45 flex items-center justify-center",
            style: t26,
            children: t28
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 199,
            columnNumber: 11
        }, this);
        $[35] = t26;
        $[36] = t28;
        $[37] = t29;
    } else {
        t29 = $[37];
    }
    const t30 = 1 + x * 0.4;
    const t31 = `${x * 100}%`;
    let t32;
    if ($[38] !== t31) {
        t32 = {
            opacity: t31
        };
        $[38] = t31;
        $[39] = t32;
    } else {
        t32 = $[39];
    }
    let t33;
    if ($[40] !== t30 || $[41] !== t32) {
        t33 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "size-[32px] absolute shrink-0 aspect-square rotate-45",
            spacing: 4,
            dotSize: 1.5,
            color: "#999999",
            radius: 0,
            scale: t30,
            style: t32
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 220,
            columnNumber: 11
        }, this);
        $[40] = t30;
        $[41] = t32;
        $[42] = t33;
    } else {
        t33 = $[42];
    }
    const t34 = `translateX(${x * 30}px)`;
    let t35;
    if ($[43] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px]",
            style: {
                transform: t34
            },
            children: "DISCOVER A.I."
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 230,
            columnNumber: 11
        }, this);
        $[43] = t34;
        $[44] = t35;
    } else {
        t35 = $[44];
    }
    let t36;
    if ($[45] !== onClick || $[46] !== t21 || $[47] !== t22 || $[48] !== t23 || $[49] !== t24 || $[50] !== t29 || $[51] !== t33 || $[52] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "flex flex-row items-center gap-5 discover--container cursor-pointer",
            onMouseEnter: t21,
            onMouseLeave: t22,
            onFocus: t23,
            onBlur: t24,
            onClick: onClick,
            type: "button",
            children: [
                t29,
                t33,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[45] = onClick;
        $[46] = t21;
        $[47] = t22;
        $[48] = t23;
        $[49] = t24;
        $[50] = t29;
        $[51] = t33;
        $[52] = t35;
        $[53] = t36;
    } else {
        t36 = $[53];
    }
    let t37;
    if ($[54] !== t20 || $[55] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute left-13 h-full items-center flex flex-row select-none",
            style: t20,
            children: t36
        }, void 0, false, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 255,
            columnNumber: 11
        }, this);
        $[54] = t20;
        $[55] = t36;
        $[56] = t37;
    } else {
        t37 = $[56];
    }
    let t38;
    if ($[57] !== t18 || $[58] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t18,
                t37
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
            lineNumber: 264,
            columnNumber: 11
        }, this);
        $[57] = t18;
        $[58] = t37;
        $[59] = t38;
    } else {
        t38 = $[59];
    }
    return t38;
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
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(62);
    if ($[0] !== "2a44b6082c8b4be03ad03ea7dd82e37b61219a57c44bc2953890a77430455581") {
        for(let $i = 0; $i < 62; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "2a44b6082c8b4be03ad03ea7dd82e37b61219a57c44bc2953890a77430455581";
    }
    const { hovered, setHovered, onClick } = t0;
    const t1 = hovered !== "test";
    let t2;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t2 = [
            0.8,
            0.39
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
            duration: 500,
            reverse: t1,
            endCoords: t2
        };
        $[2] = t1;
        $[3] = t3;
    } else {
        t3 = $[3];
    }
    const [x, y] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t3);
    const t4 = hovered !== "discover";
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
            duration: 500,
            reverse: t4,
            endCoords: t5
        };
        $[5] = t4;
        $[6] = t6;
    } else {
        t6 = $[6];
    }
    const [push] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(t6);
    const t7 = `translateX(${push * 75}%)`;
    let t8;
    if ($[7] !== t7) {
        t8 = {
            transform: t7
        };
        $[7] = t7;
        $[8] = t8;
    } else {
        t8 = $[8];
    }
    let t9;
    if ($[9] === Symbol.for("react.memo_cache_sentinel")) {
        t9 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#999999",
            radius: 0,
            scale: 1
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 79,
            columnNumber: 10
        }, this);
        $[9] = t9;
    } else {
        t9 = $[9];
    }
    const t10 = 1 + x / 8;
    const t11 = `${x * 100}%`;
    let t12;
    if ($[10] !== t11) {
        t12 = {
            opacity: t11
        };
        $[10] = t11;
        $[11] = t12;
    } else {
        t12 = $[11];
    }
    let t13;
    if ($[12] !== t10 || $[13] !== t12) {
        t13 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#bbbbbb",
            radius: 0,
            scale: t10,
            style: t12
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 98,
            columnNumber: 11
        }, this);
        $[12] = t10;
        $[13] = t12;
        $[14] = t13;
    } else {
        t13 = $[14];
    }
    const t14 = 1 + x / 4;
    const t15 = `${x * 100}%`;
    let t16;
    if ($[15] !== t15) {
        t16 = {
            opacity: t15
        };
        $[15] = t15;
        $[16] = t16;
    } else {
        t16 = $[16];
    }
    let t17;
    if ($[17] !== t14 || $[18] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
            spacing: 8,
            dotSize: 2.5,
            color: "#dddddd",
            radius: 0,
            scale: t14,
            style: t16
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 119,
            columnNumber: 11
        }, this);
        $[17] = t14;
        $[18] = t16;
        $[19] = t17;
    } else {
        t17 = $[19];
    }
    let t18;
    if ($[20] !== t13 || $[21] !== t17 || $[22] !== t8) {
        t18 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid",
            style: t8,
            children: [
                t9,
                t13,
                t17
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 128,
            columnNumber: 11
        }, this);
        $[20] = t13;
        $[21] = t17;
        $[22] = t8;
        $[23] = t18;
    } else {
        t18 = $[23];
    }
    const t19 = `translateX(${push * 175}%)`;
    let t20;
    if ($[24] !== t19) {
        t20 = {
            transform: t19
        };
        $[24] = t19;
        $[25] = t20;
    } else {
        t20 = $[25];
    }
    let t21;
    let t22;
    let t23;
    let t24;
    if ($[26] !== setHovered) {
        t21 = ({
            "TestDiamond[<button>.onMouseEnter]": ()=>setHovered("test")
        })["TestDiamond[<button>.onMouseEnter]"];
        t22 = ({
            "TestDiamond[<button>.onMouseLeave]": ()=>setHovered(null)
        })["TestDiamond[<button>.onMouseLeave]"];
        t23 = ({
            "TestDiamond[<button>.onFocus]": ()=>setHovered("test")
        })["TestDiamond[<button>.onFocus]"];
        t24 = ({
            "TestDiamond[<button>.onBlur]": ()=>setHovered(null)
        })["TestDiamond[<button>.onBlur]"];
        $[26] = setHovered;
        $[27] = t21;
        $[28] = t22;
        $[29] = t23;
        $[30] = t24;
    } else {
        t21 = $[27];
        t22 = $[28];
        t23 = $[29];
        t24 = $[30];
    }
    const t25 = `translateX(${-x * 30}px)`;
    let t26;
    if ($[31] !== t25) {
        t26 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-gray-500 tracking-tight font-semibold text-[12.5px]",
            style: {
                transform: t25
            },
            children: "TAKE TEST"
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 178,
            columnNumber: 11
        }, this);
        $[31] = t25;
        $[32] = t26;
    } else {
        t26 = $[32];
    }
    const t27 = `scale(${1 + x})`;
    let t28;
    if ($[33] !== t27) {
        t28 = {
            transform: t27
        };
        $[33] = t27;
        $[34] = t28;
    } else {
        t28 = $[34];
    }
    const t29 = `scale(${1 - y})`;
    let t30;
    if ($[35] !== t29) {
        t30 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "\n                                    w-0 h-0\n                                    border-t-[5px] border-t-transparent\n                                    border-b-[5px] border-b-transparent\n                                    border-l-[8px] border-l-black\n                                    -rotate-45\n                                ",
            style: {
                transform: t29
            }
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 200,
            columnNumber: 11
        }, this);
        $[35] = t29;
        $[36] = t30;
    } else {
        t30 = $[36];
    }
    let t31;
    if ($[37] !== t28 || $[38] !== t30) {
        t31 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
            style: t28,
            children: t30
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 210,
            columnNumber: 11
        }, this);
        $[37] = t28;
        $[38] = t30;
        $[39] = t31;
    } else {
        t31 = $[39];
    }
    const t32 = 1 + x * 0.4;
    const t33 = `${x * 100}%`;
    let t34;
    if ($[40] !== t33) {
        t34 = {
            opacity: t33
        };
        $[40] = t33;
        $[41] = t34;
    } else {
        t34 = $[41];
    }
    let t35;
    if ($[42] !== t32 || $[43] !== t34) {
        t35 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
            className: "col-start-1 row-start-1 size-8 shrink-0 aspect-square rotate-45",
            spacing: 4,
            dotSize: 1.5,
            color: "#999999",
            radius: 0,
            scale: t32,
            style: t34
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 231,
            columnNumber: 11
        }, this);
        $[42] = t32;
        $[43] = t34;
        $[44] = t35;
    } else {
        t35 = $[44];
    }
    let t36;
    if ($[45] !== t31 || $[46] !== t35) {
        t36 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative size-8 shrink-0 grid place-items-center",
            children: [
                t31,
                t35
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 240,
            columnNumber: 11
        }, this);
        $[45] = t31;
        $[46] = t35;
        $[47] = t36;
    } else {
        t36 = $[47];
    }
    let t37;
    if ($[48] !== onClick || $[49] !== t21 || $[50] !== t22 || $[51] !== t23 || $[52] !== t24 || $[53] !== t26 || $[54] !== t36) {
        t37 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            className: "flex flex-row items-center gap-5 test--container cursor-pointer",
            onMouseEnter: t21,
            onMouseLeave: t22,
            onFocus: t23,
            onBlur: t24,
            onClick: onClick,
            type: "button",
            children: [
                t26,
                t36
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 249,
            columnNumber: 11
        }, this);
        $[48] = onClick;
        $[49] = t21;
        $[50] = t22;
        $[51] = t23;
        $[52] = t24;
        $[53] = t26;
        $[54] = t36;
        $[55] = t37;
    } else {
        t37 = $[55];
    }
    let t38;
    if ($[56] !== t20 || $[57] !== t37) {
        t38 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "absolute right-13 h-full items-center flex flex-row select-none",
            style: t20,
            children: t37
        }, void 0, false, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 263,
            columnNumber: 11
        }, this);
        $[56] = t20;
        $[57] = t37;
        $[58] = t38;
    } else {
        t38 = $[58];
    }
    let t39;
    if ($[59] !== t18 || $[60] !== t38) {
        t39 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                t18,
                t38
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ui/TestDiamond.tsx",
            lineNumber: 272,
            columnNumber: 11
        }, this);
        $[59] = t18;
        $[60] = t38;
        $[61] = t39;
    } else {
        t39 = $[61];
    }
    return t39;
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

//# sourceMappingURL=src_0mp0b0laflm6q._.js.map