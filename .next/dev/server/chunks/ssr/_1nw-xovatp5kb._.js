(()=>{"use strict";module.exports=["[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)",((__turbopack_context__, module, exports) => {


module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime;
}),"[project]/src/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/DiscoverDiamond.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/TestDiamond.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/animation controller/AnimationController.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
function Home() {
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [discoverOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "discover",
        endCoords: [
            30
        ],
        strength: 5
    });
    const [testOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "test",
        endCoords: [
            -30
        ],
        strength: 5
    });
    const [alignRight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "discover",
        endCoords: [
            50
        ]
    });
    const [alignLeft] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$animation__controller$2f$AnimationController$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])({
        type: "easeOut",
        reverseType: "easeOut",
        duration: 800,
        reverse: hovered !== "test",
        endCoords: [
            -50
        ]
    });
    const alignment = 50 + alignRight + alignLeft;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative min-h-dvh w-full overflow-hidden font-roobert",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DiscoverDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                hovered: hovered,
                setHovered: setHovered
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 52,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "\n                  absolute\n                  left-1/2\n                  top-1/2\n                  -translate-x-1/2\n                  -translate-y-1/2\n                  font-normal\n                  text-[6.6667vw]\n                  leading-[0.9375]\n                  tracking-[-0.07em]\n                  text-[#1A1B1C]\n                  select-none\n                  whitespace-nowrap\n                  pointer-events-none\n                  w-max\n              ",
                style: {
                    transform: `translateX(${discoverOffset + testOffset}vw)`
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "block",
                        children: "Sophisticated"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 78,
                        columnNumber: 15
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "relative block w-max",
                        style: {
                            left: `${alignment}%`,
                            transform: `translateX(${-alignment}%)`
                        },
                        children: "skincare"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 82,
                        columnNumber: 15
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 57,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$TestDiamond$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                hovered: hovered,
                setHovered: setHovered
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 93,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                className: "\n                absolute\n                left-0\n                bottom-0\n                p-8\n                font-medium\n                text-[14px]\n                text-gray-700\n                leading-6\n                select-none\n            ",
                children: [
                    "SKINSTRIC DEVELOPED AN A.I. THAT CREATES A",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 109,
                        columnNumber: 59
                    }, this),
                    "HIGHLY-PERSONALIZED ROUTINE TAILORED TO",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 110,
                        columnNumber: 56
                    }, this),
                    "WHAT YOUR SKIN NEEDS."
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 98,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 50,
        columnNumber: 9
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
function DiscoverDiamond({ hovered, setHovered }) {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 grid",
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
                        lineNumber: 34,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#bbbbbb",
                        radius: 0,
                        scale: 1 + x / 8,
                        style: {
                            opacity: `${x * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                        lineNumber: 43,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#dddddd",
                        radius: 0,
                        scale: 1 + x / 4,
                        style: {
                            opacity: `${x * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                        lineNumber: 55,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 30,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-13 h-full items-center flex flex-row select-none",
                style: {
                    transform: `translateX(${-push * 175}%)`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "flex flex-row items-center gap-5 discover--container cursor-pointer",
                    onMouseEnter: ()=>setHovered("discover"),
                    onMouseLeave: ()=>setHovered(null),
                    onFocus: ()=>setHovered("discover"),
                    onBlur: ()=>setHovered(null),
                    type: "button",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "size-8 border absolute border-black rotate-45 flex items-center justify-center",
                            style: {
                                transform: `scale(${1 + x})`
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "\n                            w-0 h-0\n                            border-t-[5px] border-t-transparent\n                            border-b-[5px] border-b-transparent\n                            border-r-[8px] border-r-black\n                            -rotate-45",
                                style: {
                                    transform: `scale(${1 - y})`
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                                lineNumber: 83,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                            lineNumber: 79,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            className: "size-[32px] absolute shrink-0 aspect-square rotate-45",
                            spacing: 4,
                            dotSize: 1.5,
                            color: "#999999",
                            radius: 0,
                            scale: 1 + x * 0.4,
                            style: {
                                opacity: `${x * 100}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                            lineNumber: 95,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-gray-500 tracking-tight font-semibold text-[12.5px]",
                            style: {
                                transform: `translateX(${x * 30}px)`
                            },
                            children: "DISCOVER A.I."
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                            lineNumber: 107,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                    lineNumber: 71,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
                lineNumber: 67,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/DiscoverDiamond.tsx",
        lineNumber: 29,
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
function TestDiamond({ hovered, setHovered }) {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid",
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
                        lineNumber: 36,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#bbbbbb",
                        radius: 0,
                        scale: 1 + x / 8,
                        style: {
                            opacity: `${x * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TestDiamond.tsx",
                        lineNumber: 45,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        className: "col-start-1 row-start-1 size-[min(48dvh,60dvw)] rotate-45",
                        spacing: 8,
                        dotSize: 2.5,
                        color: "#dddddd",
                        radius: 0,
                        scale: 1 + x / 4,
                        style: {
                            opacity: `${x * 100}%`
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/ui/TestDiamond.tsx",
                        lineNumber: 57,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ui/TestDiamond.tsx",
                lineNumber: 30,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-13 h-full items-center flex flex-row select-none",
                style: {
                    transform: `translateX(${push * 175}%)`
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "flex flex-row items-center gap-5 test--container cursor-pointer",
                    onMouseEnter: ()=>setHovered("test"),
                    onMouseLeave: ()=>setHovered(null),
                    onFocus: ()=>setHovered("test"),
                    onBlur: ()=>setHovered(null),
                    type: "button",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-gray-500 tracking-tight font-semibold text-[12.5px]",
                            style: {
                                transform: `translateX(${-x * 30}px)`
                            },
                            children: "TAKE TEST"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ui/TestDiamond.tsx",
                            lineNumber: 84,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative size-8 shrink-0 grid place-items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-start-1 row-start-1 size-8 border border-black rotate-45 flex items-center justify-center",
                                    style: {
                                        transform: `scale(${1 + x})`
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "\n                                    w-0 h-0\n                                    border-t-[5px] border-t-transparent\n                                    border-b-[5px] border-b-transparent\n                                    border-l-[8px] border-l-black\n                                    -rotate-45\n                                ",
                                        style: {
                                            transform: `scale(${1 - y})`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                        lineNumber: 100,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                    lineNumber: 94,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$DottedBorderBox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    className: "col-start-1 row-start-1 size-8 shrink-0 aspect-square rotate-45",
                                    spacing: 4,
                                    dotSize: 1.5,
                                    color: "#999999",
                                    radius: 0,
                                    scale: 1 + x * 0.4,
                                    style: {
                                        opacity: `${x * 100}%`
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                                    lineNumber: 114,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/ui/TestDiamond.tsx",
                            lineNumber: 93,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/ui/TestDiamond.tsx",
                    lineNumber: 76,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/ui/TestDiamond.tsx",
                lineNumber: 70,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ui/TestDiamond.tsx",
        lineNumber: 29,
        columnNumber: 9
    }, this);
}
}),"[project]/src/lib/animation controller/AnimationController.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>useAnimationController
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
function clamp01(value) {
    return Math.max(0, Math.min(1, value));
}
// Exponential acceleration.
function easeIn(progress, intensity) {
    return Math.expm1(intensity * progress) / Math.expm1(intensity);
}
// Exponential deceleration.
// Mathematically mirrors easeIn.
function easeOut(progress, intensity) {
    return Math.expm1(-intensity * progress) / Math.expm1(-intensity);
}
// Calculate the eased progress of an animation segment.
function easeProgress(progress, type, strength) {
    progress = clamp01(progress);
    // Guarantee exact endpoints.
    if (progress === 0 || progress === 1) {
        return progress;
    }
    // A strength of 1 produces linear movement.
    const intensity = strength - 1;
    if (intensity <= 0 || type === "linear") {
        return progress;
    }
    switch(type){
        case "easeIn":
            return easeIn(progress, intensity);
        case "easeOut":
            return easeOut(progress, intensity);
        case "ease":
            return progress < 0.5 ? easeIn(progress * 2, intensity) / 2 : 0.5 + easeOut((progress - 0.5) * 2, intensity) / 2;
        default:
            return progress;
    }
}
// Interpolate between two arbitrary positions.
function lerp(start, end, progress) {
    return start + (end - start) * progress;
}
// Calculate elapsed progress independently of frame rate.
function sampleProgress(timeline, now) {
    if (timeline.duration <= 0) {
        return 1;
    }
    const elapsed = Math.max(0, now - timeline.startTime);
    return clamp01(elapsed / timeline.duration);
}
// Calculate the visible position of the animation.
function samplePosition(timeline, now) {
    const progress = sampleProgress(timeline, now);
    const easedProgress = easeProgress(progress, timeline.easing, timeline.strength);
    return lerp(timeline.startPosition, timeline.targetPosition, easedProgress);
}
function useAnimationController({ type, reverseType, duration, reverse, endCoords, strength = 4 }) {
    const [position, setPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    // Preserve the most recently calculated position.
    const positionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Select easing based on movement direction.
    const easing = reverse ? reverseType : type;
    // Validate animation configuration.
    const safeStrength = Number.isFinite(strength) ? Math.min(8, Math.max(1, strength)) : 4;
    const safeDuration = Number.isFinite(duration) ? Math.max(0, duration) : 0;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const startPosition = positionRef.current;
        const targetPosition = reverse ? 0 : 1;
        // Skip animations that have already reached their target.
        if (startPosition === targetPosition) {
            return;
        }
        // Establish a fresh timeline from the current position.
        // This prevents positional popping during reversals.
        const segment = {
            startTime: performance.now(),
            startPosition,
            targetPosition,
            duration: safeDuration,
            easing,
            strength: safeStrength
        };
        let frameId;
        function tick(time) {
            const progress = sampleProgress(segment, time);
            const finished = progress >= 1;
            const nextPosition = finished ? targetPosition : samplePosition(segment, time);
            // Preserve position for interrupted animations.
            positionRef.current = nextPosition;
            setPosition(nextPosition);
            if (!finished) {
                frameId = requestAnimationFrame(tick);
            }
        }
        frameId = requestAnimationFrame(tick);
        // Cancel the previous timeline when configuration changes
        // or the component unmounts.
        return ()=>cancelAnimationFrame(frameId);
    }, [
        reverse,
        safeDuration,
        easing,
        safeStrength
    ]);
    // Apply normalized position to every animated value.
    return endCoords.map((coordinate)=>coordinate * position);
}
})];})()

//# sourceMappingURL=_1nw-xovatp5kb._.js.map