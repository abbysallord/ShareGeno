"use client";
import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useAnimation } from "motion/react";
import { IconSend, IconLoader2, IconCheck } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

// Register ScrollTrigger
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export function ContactSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const formRef = useRef<HTMLFormElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
    const [formData, setFormData] = useState({ email: "", message: "" });

    // GSAP Scroll Animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            if (textRef.current) {
                gsap.fromTo(textRef.current.children,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 80%",
                        }
                    }
                );
            }

            if (formRef.current) {
                gsap.fromTo(formRef.current,
                    { scale: 0.95, opacity: 0, y: 30 },
                    {
                        scale: 1,
                        opacity: 1,
                        y: 0,
                        duration: 1.2,
                        ease: "elastic.out(1, 0.75)",
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: "top 70%",
                        },
                        delay: 0.3
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('loading');

        // Mock API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        setFormState('success');
        setFormData({ email: "", message: "" });

        setTimeout(() => setFormState('idle'), 3000);
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative w-full py-24 px-4 overflow-hidden bg-white dark:bg-black min-h-screen flex flex-col justify-center"
        >
            {/* Background Grid - CSS Pattern */}
            <div className="absolute inset-0 w-full h-full opacity-[0.4] pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, #8882 1px, transparent 1px),
                        linear-gradient(to bottom, #8882 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)'
                }}
            />

            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center justify-between relative z-10">

                {/* Left Side: Text */}
                <div ref={textRef} className="flex-1 space-y-8 text-center md:text-left">
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-900 dark:text-white leading-[1.1]">
                        Let's eliminate <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700">hunger together.</span>
                    </h2>
                    <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto md:mx-0 leading-relaxed">
                        Have questions about donating or partnering? Send us a message and we'll get back to you within 24 hours.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                        <div className="flex items-center gap-2 text-neutral-500">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                            <span>Response time: ~2 hours</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Interactive Form */}
                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex-1 w-full max-w-md bg-white dark:bg-neutral-900/50 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 p-8 rounded-3xl shadow-2xl relative group"
                >
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-indigo-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 -z-10" />

                    <div className="space-y-6">
                        <InputGroup
                            label="Email Address"
                            type="email"
                            value={formData.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="you@example.com"
                        />

                        <InputGroup
                            label="Message"
                            type="textarea"
                            value={formData.message}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setFormData({ ...formData, message: e.target.value })}
                            placeholder="How can we help?"
                        />

                        <button
                            disabled={formState !== 'idle'}
                            type="submit"
                            className={cn(
                                "w-full h-14 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-95",
                                formState === 'success'
                                    ? "bg-green-500 text-white"
                                    : "bg-neutral-900 dark:bg-white text-white dark:text-black hover:bg-neutral-800 dark:hover:bg-neutral-200"
                            )}
                        >
                            {formState === 'idle' && (
                                <>
                                    <span>Send Message</span>
                                    <IconSend className="w-5 h-5" />
                                </>
                            )}
                            {formState === 'loading' && (
                                <IconLoader2 className="w-6 h-6 animate-spin" />
                            )}
                            {formState === 'success' && (
                                <>
                                    <span>Sent Successfully</span>
                                    <IconCheck className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

// Helper Component for Animated Inputs
function InputGroup({ label, type, value, onChange, placeholder }: any) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div className="space-y-2 relative">
            <motion.label
                className={cn(
                    "block text-sm font-medium transition-colors",
                    isFocused ? "text-green-600 dark:text-green-400" : "text-neutral-700 dark:text-neutral-300"
                )}
            >
                {label}
            </motion.label>
            <div className="relative">
                {type === 'textarea' ? (
                    <textarea
                        value={value}
                        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange(e)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={placeholder}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-2 border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-black outline-none transition-all duration-300 resize-none dark:text-white"
                        required
                    />
                ) : (
                    <input
                        type={type}
                        value={value}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 border-2 border-transparent focus:border-green-500 focus:bg-white dark:focus:bg-black outline-none transition-all duration-300 dark:text-white"
                        required
                    />
                )}
            </div>
        </div>
    );
}
