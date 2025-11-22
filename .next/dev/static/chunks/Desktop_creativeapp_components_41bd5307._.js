(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/creativeapp/components/SparkleEffect.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const MAX_PARTICLES = 260;
const PARTICLE_SPAWN_DELAY = 60; // in ms
const TRAIL_DECAY = 0.12;
const DEFAULT_FOCUS = {
    x: 0.5,
    y: 0.12
};
const COLOR_PALETTE = [
    {
        hue: 32,
        saturation: 95,
        lightness: 68
    },
    {
        hue: 200,
        saturation: 85,
        lightness: 62
    },
    {
        hue: 265,
        saturation: 80,
        lightness: 70
    },
    {
        hue: 330,
        saturation: 90,
        lightness: 68
    }
];
const SparkleEffect = ({ focus })=>{
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reflectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const focusRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(DEFAULT_FOCUS);
    focusRef.current = focus ?? DEFAULT_FOCUS;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SparkleEffect.useEffect": ()=>{
            const container = containerRef.current;
            const canvas = canvasRef.current;
            const reflection = reflectionRef.current;
            if (!container || !canvas || !reflection) return;
            const ctx = canvas.getContext("2d");
            const reflectionCtx = reflection.getContext("2d");
            if (!ctx || !reflectionCtx) return;
            let viewWidth = 0;
            let viewHeight = 0;
            let frameId = 0;
            let lastSpawn = performance.now();
            const particles = [];
            const resize = {
                "SparkleEffect.useEffect.resize": ()=>{
                    const rect = container.getBoundingClientRect();
                    viewWidth = rect.width;
                    viewHeight = rect.height;
                    const dpr = window.devicePixelRatio || 1;
                    const updateCanvas = {
                        "SparkleEffect.useEffect.resize.updateCanvas": (currentCanvas, context)=>{
                            currentCanvas.width = rect.width * dpr;
                            currentCanvas.height = rect.height * dpr;
                            currentCanvas.style.width = `${rect.width}px`;
                            currentCanvas.style.height = `${rect.height}px`;
                            context.setTransform(1, 0, 0, 1, 0, 0);
                            context.scale(dpr, dpr);
                        }
                    }["SparkleEffect.useEffect.resize.updateCanvas"];
                    updateCanvas(canvas, ctx);
                    updateCanvas(reflection, reflectionCtx);
                }
            }["SparkleEffect.useEffect.resize"];
            resize();
            const handleResize = {
                "SparkleEffect.useEffect.handleResize": ()=>resize()
            }["SparkleEffect.useEffect.handleResize"];
            window.addEventListener("resize", handleResize);
            const observer = new ResizeObserver({
                "SparkleEffect.useEffect": ()=>resize()
            }["SparkleEffect.useEffect"]);
            observer.observe(container);
            const spawnParticle = {
                "SparkleEffect.useEffect.spawnParticle": ()=>{
                    if (!viewWidth || !viewHeight) return;
                    const { x: focusX, y: focusY } = focusRef.current;
                    const jitterX = (Math.random() - 0.5) * 60;
                    const jitterY = (Math.random() - 0.5) * 30;
                    const palette = COLOR_PALETTE[Math.floor(Math.random() * COLOR_PALETTE.length)];
                    const initialX = focusX * viewWidth + jitterX;
                    const initialY = focusY * viewHeight + jitterY;
                    particles.push({
                        x: initialX,
                        y: initialY,
                        vx: (Math.random() - 0.5) * 1.4,
                        vy: Math.random() * 0.6 + 0.8,
                        size: Math.random() * 2.5 + 1.5,
                        life: 0,
                        maxLife: Math.random() * 170 + 110,
                        hue: palette.hue + Math.random() * 10 - 5,
                        saturation: palette.saturation,
                        lightness: palette.lightness
                    });
                }
            }["SparkleEffect.useEffect.spawnParticle"];
            const updateParticles = {
                "SparkleEffect.useEffect.updateParticles": ()=>{
                    const now = performance.now();
                    if (particles.length < MAX_PARTICLES && now - lastSpawn > PARTICLE_SPAWN_DELAY) {
                        spawnParticle();
                        spawnParticle();
                        spawnParticle();
                        lastSpawn = now;
                    }
                    ctx.globalCompositeOperation = "source-over";
                    ctx.fillStyle = `rgba(0,0,0,${TRAIL_DECAY})`;
                    ctx.fillRect(0, 0, viewWidth, viewHeight);
                    reflectionCtx.globalCompositeOperation = "source-over";
                    reflectionCtx.fillStyle = `rgba(0,0,0,${TRAIL_DECAY})`;
                    reflectionCtx.fillRect(0, 0, viewWidth, viewHeight);
                    ctx.globalCompositeOperation = "lighter";
                    reflectionCtx.globalCompositeOperation = "lighter";
                    for(let i = particles.length - 1; i >= 0; i--){
                        const particle = particles[i];
                        particle.life += 1;
                        particle.x += particle.vx;
                        particle.y += particle.vy;
                        particle.vy += 0.015;
                        const opacity = 1 - particle.life / particle.maxLife;
                        if (opacity <= 0.02 || particle.y > viewHeight + 80) {
                            particles.splice(i, 1);
                            continue;
                        }
                        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size * 4);
                        const innerHue = (particle.hue + particle.life * 0.25) % 360;
                        const outerHue = (particle.hue + 45) % 360;
                        gradient.addColorStop(0, `hsla(${innerHue}, 100%, 95%, ${opacity})`);
                        gradient.addColorStop(0.35, `hsla(${particle.hue}, ${particle.saturation}%, ${particle.lightness}%, ${opacity})`);
                        gradient.addColorStop(0.65, `hsla(${outerHue}, ${Math.min(100, particle.saturation + 10)}%, ${Math.min(90, particle.lightness + 15)}%, ${opacity * 0.8})`);
                        gradient.addColorStop(1, "transparent");
                        ctx.fillStyle = gradient;
                        ctx.beginPath();
                        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                        ctx.fill();
                        reflectionCtx.fillStyle = gradient;
                        reflectionCtx.beginPath();
                        reflectionCtx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                        reflectionCtx.fill();
                    }
                    frameId = requestAnimationFrame(updateParticles);
                }
            }["SparkleEffect.useEffect.updateParticles"];
            frameId = requestAnimationFrame(updateParticles);
            return ({
                "SparkleEffect.useEffect": ()=>{
                    cancelAnimationFrame(frameId);
                    window.removeEventListener("resize", handleResize);
                    observer.disconnect();
                }
            })["SparkleEffect.useEffect"];
        }
    }["SparkleEffect.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "pointer-events-none absolute inset-0 z-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                className: "absolute inset-0 h-full w-full"
            }, void 0, false, {
                fileName: "[project]/Desktop/creativeapp/components/SparkleEffect.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: reflectionRef,
                className: "absolute inset-0 h-full w-full opacity-45",
                style: {
                    transform: "scaleY(-1)",
                    filter: "blur(12px)"
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/creativeapp/components/SparkleEffect.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/creativeapp/components/SparkleEffect.tsx",
        lineNumber: 178,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(SparkleEffect, "gA0SDP7MzZaOtYsvDHze65SrEEw=");
_c = SparkleEffect;
const __TURBOPACK__default__export__ = SparkleEffect;
var _c;
__turbopack_context__.k.register(_c, "SparkleEffect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/creativeapp/components/HeroLogoMark.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeroLogoMark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const stroke = "#03152b";
const accent = "#ff9c1c";
const accentGlow = "#ffd35c";
const canvas = "#fff7ec";
const midnight = "#020c1c";
const deepIndigo = "#0b2f58";
const ink = "#07182d";
function HeroLogoMark(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 320 360",
        fill: "none",
        role: "img",
        "aria-label": "Creative Spark Mobile Apps mark",
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "320",
                height: "360",
                rx: "48",
                fill: "transparent"
            }, void 0, false, {
                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                filter: "url(#shadow)",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "70",
                        y: "20",
                        width: "180",
                        height: "320",
                        rx: "36",
                        fill: stroke
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "90",
                        y: "60",
                        width: "140",
                        height: "220",
                        rx: "28",
                        fill: canvas
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "142",
                        y: "34",
                        width: "36",
                        height: "8",
                        rx: "4",
                        fill: canvas,
                        opacity: "0.4"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "160",
                        cy: "296",
                        r: "12",
                        fill: canvas,
                        opacity: "0.5"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        transform: "translate(108 90)",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                width: "120",
                                height: "150",
                                rx: "34",
                                fill: midnight
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "10",
                                y: "10",
                                width: "100",
                                height: "130",
                                rx: "32",
                                fill: deepIndigo,
                                stroke: canvas,
                                strokeWidth: "6"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "28",
                                y: "32",
                                width: "64",
                                height: "84",
                                rx: "20",
                                fill: "url(#screenFill)"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 45,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                x: "56",
                                y: "122",
                                width: "18",
                                height: "8",
                                rx: "4",
                                fill: "#ffe6c0",
                                opacity: "0.95"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M70 46l6-18 6 26 26 6-22 10 8 22-20-12-18 18 4-24-22-6 20-8-6-22 16 18 12-6z",
                                fill: accent,
                                stroke: accentGlow,
                                strokeWidth: "3",
                                strokeLinejoin: "round",
                                filter: "url(#starGlow)"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M78 40l40 40-34 34-40-40z",
                                fill: "#133a6a",
                                stroke: ink,
                                strokeWidth: "4",
                                strokeLinejoin: "round"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M118 78l-12-12-34 34 12 12c6 6 18-2 24-8l12-12c6-6 14-18 8-24z",
                                fill: "#040c18"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M44 72l-12 30 30-12z",
                                fill: accent,
                                stroke: ink,
                                strokeWidth: "4",
                                strokeLinejoin: "round"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 66,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M90 46l10 10-8 8-10-10z",
                                fill: "#fff8ef",
                                opacity: "0.92"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 73,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "160",
                y: "330",
                textAnchor: "middle",
                fill: "#ffffff",
                fontSize: "32",
                fontWeight: "600",
                children: "Creative Spark"
            }, void 0, false, {
                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                x: "160",
                y: "360",
                textAnchor: "middle",
                fill: "#ffffff",
                fontSize: "18",
                letterSpacing: "0.3em",
                style: {
                    textTransform: "uppercase"
                },
                children: "Mobile Apps"
            }, void 0, false, {
                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                        id: "shadow",
                        x: "40",
                        y: "0",
                        width: "240",
                        height: "360",
                        colorInterpolationFilters: "sRGB",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feDropShadow", {
                            dx: "0",
                            dy: "20",
                            stdDeviation: "20",
                            floodOpacity: "0.35"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 95,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                        id: "starGlow",
                        x: "-40",
                        y: "-40",
                        width: "200",
                        height: "200",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                in: "SourceGraphic",
                                stdDeviation: "2",
                                result: "blur"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                        in: "blur"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                        lineNumber: 101,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                        in: "SourceGraphic"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                        lineNumber: 102,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: "screenFill",
                        x1: "0",
                        x2: "0",
                        y1: "0",
                        y2: "1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0%",
                                stopColor: "#fffef7"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 106,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "55%",
                                stopColor: "#ffe6bf"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 107,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "100%",
                                stopColor: "#ffd18b"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/creativeapp/components/HeroLogoMark.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = HeroLogoMark;
var _c;
__turbopack_context__.k.register(_c, "HeroLogoMark");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Desktop/creativeapp/components/Hero.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/framer-motion/dist/es/value/use-motion-template.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/framer-motion/dist/es/value/use-spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$components$2f$SparkleEffect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/components/SparkleEffect.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$components$2f$HeroLogoMark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/creativeapp/components/HeroLogoMark.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const highlights = [
    {
        title: "Launch Window",
        value: "2s",
        detail: "average cold start",
        pulse: "41%"
    },
    {
        title: "Live Regions",
        value: "28",
        detail: "global edge nodes",
        pulse: "68%"
    },
    {
        title: "Growth",
        value: "+320%",
        detail: "user engagement increase",
        pulse: "92%"
    }
];
const logoVariants = {
    rest: {
        rotate: 0,
        scale: 1
    }
};
function Hero() {
    _s();
    const [sparkleFocus, setSparkleFocus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const pointerX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const pointerY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const tiltX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerY, [
        -0.6,
        0.6
    ], [
        28,
        -28
    ]), {
        stiffness: 120,
        damping: 16,
        mass: 0.18
    });
    const tiltY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerX, [
        -0.6,
        0.6
    ], [
        -28,
        28
    ]), {
        stiffness: 120,
        damping: 16,
        mass: 0.18
    });
    const sphereX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerX, [
        -0.6,
        0.6
    ], [
        -24,
        24
    ]), {
        stiffness: 110,
        damping: 14,
        mass: 0.18
    });
    const sphereY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerY, [
        -0.6,
        0.6
    ], [
        -24,
        24
    ]), {
        stiffness: 110,
        damping: 14,
        mass: 0.18
    });
    const glowX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerX, [
        -0.6,
        0.6
    ], [
        "15%",
        "85%"
    ]);
    const glowY = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerY, [
        -0.6,
        0.6
    ], [
        "15%",
        "85%"
    ]);
    const globeSurface = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.9), rgba(59,130,246,0.35) 35%, rgba(8,47,73,0.95) 85%), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 18px), repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 18px)`;
    const sheenGradient = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.5), transparent 55%)`;
    const orbitGlow = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$template$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionTemplate"]`radial-gradient(circle at ${glowX} ${glowY}, rgba(56,189,248,0.35), transparent 70%)`;
    const logoSpin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(pointerX, [
        -0.6,
        0.6
    ], [
        -35,
        35
    ]), {
        stiffness: 150,
        damping: 18,
        mass: 0.18
    });
    const handlePointerMove = (event)=>{
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        pointerX.set(Math.max(-0.6, Math.min(0.6, x)));
        pointerY.set(Math.max(-0.6, Math.min(0.6, y)));
        const normalizedX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        const normalizedY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        setSparkleFocus({
            x: normalizedX,
            y: normalizedY
        });
    };
    const handlePointerLeave = ()=>{
        pointerX.set(0);
        pointerY.set(0);
        setSparkleFocus(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative overflow-hidden bg-slate-950 text-white pt-24 pb-20 lg:pt-28",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none absolute inset-0 opacity-70",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -top-16 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-purple-600/30 blur-[160px]"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute bottom-0 right-[-20%] h-[320px] w-[320px] rounded-full bg-cyan-500/20 blur-[160px]"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12),_transparent_55%)]"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 max-w-screen-xl px-4 mx-auto grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "order-2 lg:order-1 space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm uppercase tracking-[0.4em] text-white/70",
                                        children: "Creative Spark Mobile Apps"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 90,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-base text-white/160"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 93,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].h1, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.75
                                },
                                className: "text-4xl font-extrabold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl",
                                children: [
                                    "Building exciting ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-transparent bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text",
                                        children: "mobile experiences"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 108,
                                        columnNumber: 31
                                    }, this),
                                    " that feel alive."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                                initial: {
                                    opacity: 0,
                                    y: 10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.75,
                                    delay: 0.2
                                },
                                className: "max-w-2xl text-lg text-slate-100/80",
                                children: "We combine excellent interaction design with distributed product infrastructure to release apps that look forward. Leapfrog traditional launches with a toolkit crafted for creative teams."
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                lineNumber: 112,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 12
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.7,
                                    delay: 0.35
                                },
                                className: "flex flex-col gap-4 sm:flex-row sm:items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "#apps",
                                        className: "inline-flex items-center justify-center rounded-3xl border border-transparent bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-[0_10px_40px_rgba(50,0,255,0.35)] transition hover:scale-[1.02]",
                                        children: [
                                            "Explore the studio",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "w-4 h-4 ml-3"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                lineNumber: 132,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 127,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "#contact",
                                        className: "inline-flex items-center justify-center rounded-3xl border border-white/40 bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20",
                                        children: "Schedule a demo"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 134,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                lineNumber: 121,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    y: 12
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    duration: 0.4,
                                    delay: 0.1
                                },
                                className: "grid gap-4 sm:grid-cols-3",
                                children: highlights.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-white/10 bg-white/5 p-4 text-sm",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs uppercase tracking-[0.4em] text-white/60",
                                                children: item.title
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                lineNumber: 153,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-2xl font-bold text-white",
                                                children: item.value
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                lineNumber: 154,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-white/60",
                                                children: item.detail
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                lineNumber: 155,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, item.title, true, {
                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                        lineNumber: 149,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 24
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: 0.65,
                            delay: 0.15
                        },
                        className: "order-1 lg:order-2 flex justify-center lg:justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full max-w-[580px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-none absolute inset-0 -z-10 rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.55),_transparent_75%)] blur-[150px] opacity-80",
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pointer-events-none absolute -inset-6 -z-20 rounded-full blur-[220px] bg-[conic-gradient(from_120deg,_rgba(255,96,246,0.35),_rgba(59,130,246,0.4),_rgba(16,185,129,0.35),_rgba(255,196,45,0.3),_rgba(255,96,246,0.35))]",
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                    className: "relative mx-auto flex h-[560px] w-[560px] items-center justify-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-[#050b1f]/90 via-[#0b112e]/85 to-[#070b17]/90 p-12 shadow-[0_100px_220px_rgba(15,23,42,0.85)]",
                                    variants: logoVariants,
                                    initial: "rest",
                                    animate: "rest",
                                    style: {
                                        rotateX: tiltX,
                                        rotateY: tiltY,
                                        transformStyle: "preserve-3d"
                                    },
                                    onMouseMove: handlePointerMove,
                                    onMouseLeave: handlePointerLeave,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$components$2f$SparkleEffect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            focus: sparkleFocus ?? undefined
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                            lineNumber: 184,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pointer-events-none absolute inset-4 rounded-full border border-red-400/70",
                                            style: {
                                                boxShadow: "0 0 45px rgba(248,113,113,0.65), 0 0 120px rgba(248,113,113,0.4), inset 0 0 25px rgba(248,113,113,0.45)",
                                                backdropFilter: "blur(2px)"
                                            },
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                            lineNumber: 185,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "pointer-events-none absolute inset-8 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(129,140,248,0.4),_transparent_65%)] opacity-60",
                                            "aria-hidden": true
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                            lineNumber: 194,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative z-10 flex h-[400px] w-[400px] items-center justify-center rounded-full bg-gradient-to-b from-slate-950/95 via-slate-900/70 to-slate-950/95 p-12 shadow-[inset_0_-55px_90px_rgba(2,6,23,0.92),inset_0_28px_70px_rgba(148,197,255,0.32)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pointer-events-none absolute inset-[18%] rounded-full border border-cyan-300/20 opacity-70 blur-sm",
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                    lineNumber: 196,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    className: "relative z-20 flex h-[360px] w-[210px] items-center justify-center rounded-[44px] border border-white/25 bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-slate-900/90 p-7 shadow-[0_55px_125px_rgba(15,23,42,0.9)]",
                                                    style: {
                                                        backgroundImage: globeSurface,
                                                        x: sphereX,
                                                        y: sphereY,
                                                        rotateY: logoSpin,
                                                        transformStyle: "preserve-3d"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "relative h-full w-full rounded-[40px] bg-gradient-to-b from-slate-800/70 via-slate-900/80 to-black overflow-hidden",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-x-14 top-4 h-[5px] rounded-full bg-white/40",
                                                                "aria-hidden": true
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                                lineNumber: 208,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute right-3 top-24 h-12 w-1 rounded-full bg-white/30",
                                                                "aria-hidden": true
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                                lineNumber: 209,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "absolute inset-4 rounded-[32px] bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.25),_transparent_65%)] opacity-60",
                                                                "aria-hidden": true
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                                lineNumber: 210,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "relative z-10 flex h-full w-full items-center justify-center p-4",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$components$2f$HeroLogoMark$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                    className: "h-full w-full drop-shadow-[0_55px_110px_rgba(15,23,42,0.7)] saturate-[1.7] brightness-110 contrast-125"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                                    lineNumber: 212,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                                lineNumber: 211,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                        lineNumber: 207,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pointer-events-none absolute inset-0 rounded-full border border-white/10 opacity-25",
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                    lineNumber: 216,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "pointer-events-none absolute inset-[6%] rounded-full border border-white/5 opacity-25",
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                                    lineNumber: 175,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                        lineNumber: 160,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/creativeapp/components/Hero.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(Hero, "m4yD5ApH3pgN53ddOvLez28oHSE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$creativeapp$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"]
    ];
});
_c = Hero;
var _c;
__turbopack_context__.k.register(_c, "Hero");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=Desktop_creativeapp_components_41bd5307._.js.map