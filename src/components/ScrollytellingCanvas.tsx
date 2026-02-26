"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";

interface ScrollytellingCanvasProps {
    totalFrames: number;
}

export function ScrollytellingCanvas({ totalFrames }: ScrollytellingCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [autoFrame, setAutoFrame] = useState(1);
    const requestRef = useRef<number>();

    const { scrollYProgress } = useScroll();

    // Use smooth spring for frame transitions
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    // We start the scrollytelling frames slightly AFTER the hero (e.g. 0.1 to 1.0)
    // Frame 1 is the hero beauty shot.
    const scrollFrameIndex = useTransform(smoothProgress, [0.1, 1], [1, totalFrames]);

    // Background car fade-out logic
    // Fades from 100% to 0% as the user leaves the Hero (0.0 to 0.15 scroll)
    const carOpacity = useTransform(scrollYProgress, [0, 0.05, 0.15], [1, 0.3, 0]);
    const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.02]);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let count = 0;

            for (let i = 1; i <= totalFrames; i++) {
                const img = new Image();
                const frameNumber = i.toString().padStart(3, "0");
                img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
                img.onload = () => {
                    count++;
                    setImagesLoaded(count);
                };
                loadedImages[i] = img;
            }
            imagesRef.current = loadedImages;
        };

        loadImages();
    }, [totalFrames]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const frameIdx = Math.max(1, Math.min(totalFrames, Math.round(index)));
        const img = imagesRef.current[frameIdx];
        if (!img || !img.complete) return;

        // Optimization: High-quality smoothing & Crisp rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Get the actual display dimensions of the canvas element
        const displayWidth = canvas.clientWidth;
        const displayHeight = canvas.clientHeight;

        const scale = Math.max(displayWidth / img.width, displayHeight / img.height);

        // Use integer coordinates to prevent sub-pixel blurring
        const drawWidth = Math.floor(img.width * scale);
        const drawHeight = Math.floor(img.height * scale);
        const x = Math.floor((displayWidth / 2) - (drawWidth / 2));
        const y = Math.floor((displayHeight / 2) - (drawHeight / 2));

        ctx.clearRect(0, 0, displayWidth, displayHeight);
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
    };

    // Auto-play logic
    useEffect(() => {
        let lastTime = 0;
        const fps = 30; // Increased to 30 for smoother auto-play
        const interval = 1000 / fps;

        const animate = (time: number) => {
            // Auto-play ONLY at the very top (Hero section)
            if (!isHovered && scrollYProgress.get() < 0.02) {
                const deltaTime = time - lastTime;
                if (deltaTime > interval) {
                    setAutoFrame((prev) => (prev >= totalFrames ? 1 : prev + 1));
                    lastTime = time;
                }
            }
            requestRef.current = requestAnimationFrame(animate);
        };

        requestRef.current = requestAnimationFrame(animate);
        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [isHovered, totalFrames, scrollYProgress]);

    // Unified rendering logic
    useEffect(() => {
        const unsubscribe = scrollFrameIndex.on("change", (latest) => {
            if (scrollYProgress.get() > 0.02) {
                renderFrame(latest);
            } else {
                renderFrame(autoFrame);
            }
        });
        return () => unsubscribe();
    }, [scrollFrameIndex, autoFrame, scrollYProgress]);

    // Ensure initial auto-play render
    useEffect(() => {
        if (scrollYProgress.get() <= 0.02) {
            renderFrame(autoFrame);
        }
    }, [autoFrame, scrollYProgress]);

    // Handle resize & High DPI Staging
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                const dpr = window.devicePixelRatio || 1;
                const width = window.innerWidth;
                const height = window.innerHeight;

                // Scale the internal canvas buffer for High DPI
                canvasRef.current.width = width * dpr;
                canvasRef.current.height = height * dpr;

                // Scale the context to match
                const ctx = canvasRef.current.getContext("2d");
                if (ctx) ctx.scale(dpr, dpr);

                // Set CSS display size
                canvasRef.current.style.width = `${width}px`;
                canvasRef.current.style.height = `${height}px`;

                renderFrame(scrollYProgress.get() > 0.02 ? scrollFrameIndex.get() : autoFrame);
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, [scrollFrameIndex, autoFrame, scrollYProgress]);

    return (
        <motion.div
            style={{ opacity: carOpacity, scale: carScale }}
            className="fixed inset-0 w-full h-screen overflow-hidden bg-[#050505] z-0"
        >
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
            />

            {/* Surgical Hover Zone - Only the car silhouette */}
            {/* Expanded slightly for better ergonomics (60% w, 45% h) */}
            {scrollYProgress.get() < 0.05 && (
                <div
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="absolute inset-0 m-auto w-[65%] h-[45%] flex items-center justify-center cursor-crosshair z-20 pointer-events-auto"
                >
                    <motion.div
                        initial={false}
                        animate={{
                            opacity: isHovered ? 1 : 0,
                            scale: isHovered ? 1 : 0.9,
                            y: isHovered ? 0 : 20
                        }}
                        className="pointer-events-none"
                    >
                        <div className="px-8 py-4 bg-white/5 backdrop-blur-3xl rounded-full border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-acura-red animate-pulse" />
                                <span className="text-[10px] uppercase tracking-[0.5em] text-white/90 font-black">Pause Engineering</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Loading Overlay */}
            {imagesLoaded < totalFrames && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#050505]">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-64 h-[4px] bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(imagesLoaded / totalFrames) * 100}%` }}
                                className="h-full accent-gradient"
                            />
                        </div>
                        <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-black">
                            Initializing Chassis: {Math.round((imagesLoaded / totalFrames) * 100)}%
                        </span>
                    </div>
                </div>
            )}
        </motion.div>
    );
}
