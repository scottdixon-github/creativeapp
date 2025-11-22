"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  motion,
  type Variants,
  useAnimation,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { type MouseEvent, useEffect, useState } from "react";
import SparkleEffect from "./SparkleEffect";
import HandGraphic from "./HandGraphic";

const phoneImageFiles = [
  "/ChatGPT Image Oct 21, 2025, 12_41_43 PM.png",
  "/CreativeSpark.png",
  "/paxton.png",
  "/sparkcreative.png",
] as const;

const phoneImages = phoneImageFiles.map((src) => encodeURI(src));

const cloudLayers = [
  { id: "cloud-1", top: "18%", left: "-8%", width: 260, height: 110, opacity: 0.45, duration: 22 },
  { id: "cloud-2", top: "38%", left: "20%", width: 220, height: 90, opacity: 0.35, duration: 18 },
  { id: "cloud-3", top: "55%", left: "-15%", width: 280, height: 120, opacity: 0.3, duration: 26 },
  { id: "cloud-4", top: "30%", left: "45%", width: 240, height: 95, opacity: 0.4, duration: 20 },
] as const;

const createDanceKeyframes = () => {
  const steps = 3 + Math.floor(Math.random() * 3);
  const frames = {
    rotateZ: [0],
    rotateX: [0],
    rotateY: [0],
    x: [0],
    y: [0],
    scale: [1],
  };

  for (let i = 0; i < steps; i++) {
    frames.rotateZ.push(Number((Math.random() * 10 - 5).toFixed(2)));
    frames.rotateX.push(Number((Math.random() * 6 - 3).toFixed(2)));
    frames.rotateY.push(Number((Math.random() * 8 - 4).toFixed(2)));
    frames.x.push(Number((Math.random() * 30 - 15).toFixed(2)));
    frames.y.push(Number((Math.random() * 30 - 15).toFixed(2)));
    frames.scale.push(Number((1 + (Math.random() * 0.08 - 0.04)).toFixed(3)));
  }

  frames.rotateZ.push(0);
  frames.rotateX.push(0);
  frames.rotateY.push(0);
  frames.x.push(0);
  frames.y.push(0);
  frames.scale.push(1);

  return frames;
};

const highlights = [
  { title: "Launch Window", value: "2s", detail: "average cold start", pulse: "41%" },
  { title: "Live Regions", value: "28", detail: "global edge nodes", pulse: "68%" },
  { title: "Growth", value: "+320%", detail: "user engagement increase", pulse: "92%" },
];

const logoVariants: Variants = {
  rest: { rotate: 0, scale: 1 },
};

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const phoneDanceControls = useAnimation();
  const tiltX = useSpring(useTransform(pointerY, [-0.6, 0.6], [40, -40]), {
    stiffness: 120,
    damping: 16,
    mass: 0.18,
  });
  const tiltY = useSpring(useTransform(pointerX, [-0.6, 0.6], [-40, 40]), {
    stiffness: 120,
    damping: 16,
    mass: 0.18,
  });
  const sphereX = useSpring(useTransform(pointerX, [-0.6, 0.6], [-36, 36]), {
    stiffness: 110,
    damping: 14,
    mass: 0.18,
  });
  const sphereY = useSpring(useTransform(pointerY, [-0.6, 0.6], [-36, 36]), {
    stiffness: 110,
    damping: 14,
    mass: 0.18,
  });
  const glowX = useTransform(pointerX, [-0.6, 0.6], ["10%", "90%"]); 
  const glowY = useTransform(pointerY, [-0.6, 0.6], ["10%", "90%"]); 
  const globeSurface = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.9), rgba(59,130,246,0.35) 35%, rgba(8,47,73,0.95) 85%), repeating-linear-gradient(90deg, rgba(255,255,255,0.08) 0, rgba(255,255,255,0.08) 2px, transparent 2px, transparent 18px), repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 2px, transparent 2px, transparent 18px)`;
  const sheenGradient = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(255,255,255,0.5), transparent 55%)`;
  const orbitGlow = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgba(56,189,248,0.35), transparent 70%)`;
  const logoSpin = useSpring(useTransform(pointerX, [-0.6, 0.6], [-50, 50]), {
    stiffness: 150,
    damping: 18,
    mass: 0.18,
  });

  const handlePointerMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(Math.max(-0.6, Math.min(0.6, x)));
    pointerY.set(Math.max(-0.6, Math.min(0.6, y)));
  };

  useEffect(() => {
    if (phoneImages.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % phoneImages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loopDance = async () => {
      while (isMounted) {
        const keyframes = createDanceKeyframes();
        const duration = 4.5 + Math.random() * 3.5;
        await phoneDanceControls.start({
          ...keyframes,
          transition: {
            duration,
            ease: "easeInOut",
          },
        });
      }
    };

    loopDance();

    return () => {
      isMounted = false;
      phoneDanceControls.stop();
    };
  }, [phoneDanceControls]);

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-24 pb-20 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-16 left-1/2 h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[160px] sm:blur-[200px]" />
        <div className="absolute bottom-0 right-[-30%] h-[220px] w-[220px] sm:h-[320px] sm:w-[320px] rounded-full bg-cyan-500/10 blur-[180px] sm:blur-[220px]" />
      </div>
      <div className="relative z-10 max-w-screen-xl px-4 sm:px-6 lg:px-8 mx-auto grid gap-10 lg:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="order-2 lg:order-1 space-y-5 sm:space-y-6 text-center lg:text-left">
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.4em] text-white/70">
              Creative Spark Mobile Apps
            </p>
            <p className="text-base text-white/160">
              
            </p>
          </div>
          
            
            
         

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Building exciting <span className="text-transparent bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text">mobile experiences</span> that feel alive.
          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2 }}
            className="max-w-2xl text-base text-slate-100/80 sm:text-lg"
          >
            We combine excellent interaction design with distributed product infrastructure to release apps that look forward. Leapfrog traditional launches with a toolkit crafted for creative teams.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Link
              href="#apps"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-3xl border border-transparent bg-gradient-to-r from-violet-500 to-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-[0_10px_40px_rgba(50,0,255,0.35)] transition hover:scale-[1.02]"
            >
              Explore the studio
              <ArrowRight className="w-4 h-4 ml-3" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-3xl border border-white/40 bg-white/10 px-6 py-3 text-base font-semibold text-white hover:bg-white/20"
            >
              Schedule a demo
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="grid gap-3 sm:gap-4 grid-cols-2 sm:grid-cols-3"
          >
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5 text-sm"
              >
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">{item.title}</p>
                <p className="text-2xl font-bold text-white">{item.value}</p>
                <p className="text-xs text-white/60">{item.detail}</p>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[520px] lg:max-w-[640px] px-2 sm:px-0">
            <div
              className="pointer-events-none absolute inset-4 sm:inset-0 -z-10 rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.55),_transparent_75%)] blur-[120px] sm:blur-[150px] opacity-70"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -inset-10 sm:-inset-6 -z-20 rounded-full blur-[200px] sm:blur-[220px] bg-[conic-gradient(from_120deg,_rgba(255,96,246,0.3),_rgba(59,130,246,0.35),_rgba(16,185,129,0.3),_rgba(255,196,45,0.25),_rgba(255,96,246,0.3))]"
              aria-hidden
            />
            <motion.div
              className="relative mx-auto flex h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] lg:h-[640px] lg:w-[640px] items-center justify-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-br from-[#050b1f]/90 via-[#0b112e]/85 to-[#070b17]/90 p-4 sm:p-10 lg:p-16 shadow-[0_80px_180px_rgba(15,23,42,0.7)]"
              variants={logoVariants}
              initial="rest"
              animate="rest"
              style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
              onMouseMove={handlePointerMove}
              onMouseLeave={handlePointerLeave}
            >
              <SparkleEffect />
              <motion.span
                className="pointer-events-none absolute inset-4 rounded-full border"
                animate={{
                  borderColor: [
                    "rgba(248,113,113,0.7)",
                    "rgba(192,132,252,0.75)",
                    "rgba(251,191,36,0.75)",
                    "rgba(248,113,113,0.7)",
                  ],
                  boxShadow: [
                    "0 0 45px rgba(248,113,113,0.65), 0 0 120px rgba(248,113,113,0.4), inset 0 0 25px rgba(248,113,113,0.45)",
                    "0 0 45px rgba(192,132,252,0.7), 0 0 120px rgba(192,132,252,0.45), inset 0 0 25px rgba(192,132,252,0.5)",
                    "0 0 45px rgba(251,191,36,0.7), 0 0 120px rgba(251,191,36,0.45), inset 0 0 25px rgba(251,191,36,0.5)",
                    "0 0 45px rgba(248,113,113,0.65), 0 0 120px rgba(248,113,113,0.4), inset 0 0 25px rgba(248,113,113,0.45)",
                  ],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ backdropFilter: "blur(2px)" }}
                aria-hidden
              />
              <span className="pointer-events-none absolute inset-4 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(129,140,248,0.4),_transparent_65%)] opacity-60" aria-hidden />
              <div className="relative z-10 flex items-center justify-center">
                <span className="pointer-events-none absolute inset-[-80px] rounded-[160px] bg-gradient-to-b from-sky-200/35 via-blue-200/20 to-transparent blur-[60px]" aria-hidden />
                <span className="pointer-events-none absolute inset-[-60px] rounded-[120px] bg-white/15 blur-[120px]" aria-hidden />
                {/* <div className="absolute inset-6 rounded-full overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-300/60 via-sky-200/30 to-blue-900/40" />
                  {cloudLayers.map((cloud) => (
                    <motion.div
                      key={cloud.id}
                      className="absolute rounded-full bg-white mix-blend-screen blur-2xl"
                      style={{
                        top: cloud.top,
                        left: cloud.left,
                        width: cloud.width,
                        height: cloud.height,
                        opacity: cloud.opacity,
                      }}
                      animate={{ x: ["-6%", "6%", "-6%"], y: ["-2%", "2%", "-2%"] }}
                      transition={{ duration: cloud.duration, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ))}
                </div> */}
                <HandGraphic className="pointer-events-none absolute -bottom-14 right-[-70px] w-[1px] opacity-0 drop-shadow-[0_1px_1px_rgba(8,7,22,0.7)]" />
                <motion.div className="relative z-20 flex" animate={phoneDanceControls}>
                  <motion.div
                    className="relative flex h-[300px] w-[170px] sm:h-[440px] sm:w-[230px] lg:h-[520px] lg:w-[260px] items-center justify-center rounded-[40px] sm:rounded-[48px] overflow-hidden"
                    style={{
                      backgroundImage: globeSurface,
                      x: sphereX,
                      y: sphereY,
                      rotateY: logoSpin,
                      transformStyle: "preserve-3d",
                    }}
                  >
                    <div className="relative h-full w-full rounded-[40px] sm:rounded-[48px] overflow-hidden">
                      <div className="absolute inset-0 rounded-[40px] sm:rounded-[48px] border border-white/15 bg-gradient-to-b from-black via-slate-900 to-black" aria-hidden />
                      <div className="absolute inset-2 rounded-[34px] sm:rounded-[42px] border border-white/5 opacity-30" aria-hidden />
                      <div className="absolute inset-4 rounded-[28px] sm:rounded-[36px] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%)] opacity-40" aria-hidden />
                      <div className="absolute inset-x-16 top-6 h-[5px] rounded-full bg-white/40 opacity-80" aria-hidden />
                      <div className="absolute right-5 top-32 h-10 w-1 rounded-full bg-white/30 opacity-80" aria-hidden />
                      <div className="relative z-10 flex h-full w-full items-center justify-center p-4">
                        <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/20 bg-black shadow-inner">
                          {/* <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-[radial-gradient(circle,_rgba(59,130,246,0.2),_rgba(23,37,84,0.85))] opacity-70" aria-hidden /> */}
                          {phoneImages.length > 0 ? (
                            phoneImages.map((src, index) => (
                              <Image
                                key={src}
                                src={src}
                                alt={`Showcase screen ${index + 1}`}
                                fill
                                priority={index === 0}
                                sizes="(max-width: 640px) 170px, (max-width: 1024px) 220px, 320px"
                                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[7000ms] ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`}
                                style={{ transform: "scale(0.8)", transformOrigin: "center" }}
                              />
                            ))
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-sm text-white/60">
                              Preview loading
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}