"use client";

import React, { useEffect, useRef } from "react";
import "./ParticleBackground.css"; // Ensure we create this for animations

const ParticleBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawNoise();
        };

        const drawNoise = () => {
            if (!ctx || !canvas) return;
            const w = canvas.width;
            const h = canvas.height;
            const idata = ctx.createImageData(w, h);
            const buffer32 = new Uint32Array(idata.data.buffer);
            const len = buffer32.length;

            for (let i = 0; i < len; i++) {
                if (Math.random() < 0.5) {
                    // Add subtle noise
                    // High byte is Alpha, then Blue, Green, Red (Little Endian)
                    // We want very subtle dark/greenish noise on white
                    // 0x08000000 = very low alpha black/transparent ~3% opacity
                    buffer32[i] = 0x08000000;
                }
            }

            ctx.putImageData(idata, 0, 0);
        };

        drawNoise();

        window.addEventListener("resize", resizeCanvas);
        resizeCanvas();

        return () => {
            window.removeEventListener("resize", resizeCanvas);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-10 h-full w-full bg-[#F6FFFA] dark:bg-neutral-950 overflow-hidden transition-colors duration-500">
            {/* Soft moving gradients (Eden-style) */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-green-200/40 dark:bg-green-900/20 blur-[100px] animate-blob mix-blend-multiply dark:mix-blend-normal opacity-70" />
            <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-emerald-100/40 dark:bg-emerald-900/20 blur-[100px] animate-blob animation-delay-2000 mix-blend-multiply dark:mix-blend-normal opacity-70" />
            <div className="absolute bottom-[-10%] left-[20%] w-[60vw] h-[60vw] rounded-full bg-lime-100/40 dark:bg-lime-900/20 blur-[100px] animate-blob animation-delay-4000 mix-blend-multiply dark:mix-blend-normal opacity-70" />

            {/* Static Noise Overlay */}
            <canvas
                ref={canvasRef}
                className="absolute inset-0 h-full w-full opacity-60 mix-blend-multiply dark:mix-blend-overlay pointer-events-none"
            />
        </div>
    );
};

export default ParticleBackground;
