"use client";
import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { IconX } from "@tabler/icons-react";

interface Card {
    title: string;
    description: string;
    src: string;
    ctaText: string;
    ctaLink: string;
    content: () => React.ReactNode;
}

import { cn } from "@/lib/utils";

export function ExpandableCards({ cards }: { cards: Card[] }) {
    const [active, setActive] = useState<(typeof cards)[number] | boolean | null>(
        null
    );
    const [hovered, setHovered] = useState<number | null>(null);
    const id = useId();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setActive(false);
            }
        }

        if (active && typeof active === "object") {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [active]);

    useOutsideClick(ref, () => setActive(null));

    return (
        <>
            <AnimatePresence>
                {active && typeof active === "object" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm h-full w-full z-10"
                    />
                )}
            </AnimatePresence>
            <AnimatePresence>
                {active && typeof active === "object" ? (
                    <div className="fixed inset-0 grid place-items-center z-[100] p-4">
                        <motion.button
                            key={`button-${active.title}-${id}`}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, transition: { duration: 0.05 } }}
                            className="flex absolute top-4 right-4 lg:hidden items-center justify-center bg-white rounded-full h-8 w-8 shadow-lg z-50"
                            onClick={() => setActive(null)}
                        >
                            <IconX className="h-5 w-5 text-neutral-900" />
                        </motion.button>

                        <motion.div
                            layoutId={`card-${active.title}-${id}`}
                            ref={ref}
                            className="w-full max-w-[600px] h-full md:h-fit md:max-h-[85%] flex flex-col bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl scrollbar-hide"
                        >
                            <div className="relative h-80 md:h-96 w-full shrink-0">
                                <motion.div layoutId={`image-${active.title}-${id}`} className="h-full w-full">
                                    <img
                                        src={active.src}
                                        alt={active.title}
                                        className="h-full w-full object-cover object-top"
                                    />
                                </motion.div>
                                {/* Gradient Overlay for Text Readability in Expanded View */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <motion.h3
                                        layoutId={`title-${active.title}-${id}`}
                                        className="font-bold text-3xl text-white mb-2"
                                    >
                                        {active.title}
                                    </motion.h3>
                                    <motion.p
                                        layoutId={`description-${active.description}-${id}`}
                                        className="text-neutral-200 text-base md:text-lg"
                                    >
                                        {active.description}
                                    </motion.p>
                                </div>
                            </div>

                            <div className="p-8 pt-6 relative bg-white dark:bg-neutral-900 overflow-y-auto">
                                <div className="flex justify-between items-center mb-6">
                                    <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Details</h4>
                                    <motion.a
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        href={active.ctaLink}
                                        className="px-6 py-3 text-sm rounded-full font-bold bg-green-600 hover:bg-green-700 text-white transition-colors shadow-lg hover:shadow-green-500/30"
                                    >
                                        {active.ctaText}
                                    </motion.a>
                                </div>

                                <motion.div
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="text-neutral-600 dark:text-neutral-300 text-base leading-relaxed space-y-4"
                                >
                                    {typeof active.content === "function"
                                        ? active.content()
                                        : active.content}
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                ) : null}
            </AnimatePresence>

            <ul className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-4">
                {cards.map((card, index) => (
                    <motion.div
                        layoutId={`card-${card.title}-${id}`}
                        key={card.title}
                        onClick={() => setActive(card)}
                        onMouseEnter={() => setHovered(index)}
                        onMouseLeave={() => setHovered(null)}
                        className={cn(
                            "group rounded-3xl relative h-[400px] w-full overflow-hidden cursor-pointer transition-all duration-300 ease-out shadow-lg hover:shadow-2xl border border-neutral-200 dark:border-neutral-800",
                            hovered !== null && hovered !== index && "blur-[2px] scale-[0.98] opacity-60 grayscale-[0.5]"
                        )}
                    >
                        <motion.div layoutId={`image-${card.title}-${id}`} className="absolute inset-0 h-full w-full">
                            <img
                                src={card.src}
                                alt={card.title}
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                        </motion.div>

                        {/* Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300" />

                        <div className="absolute bottom-0 left-0 p-6 w-full flex flex-col justify-end h-full">
                            <motion.h3
                                layoutId={`title-${card.title}-${id}`}
                                className="font-bold text-2xl text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                            >
                                {card.title}
                            </motion.h3>
                            <motion.p
                                layoutId={`description-${card.description}-${id}`}
                                className="text-neutral-300 text-sm opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75"
                            >
                                {card.description}
                            </motion.p>
                            <div className="mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100">
                                <span className="text-green-400 font-bold text-sm tracking-wide flex items-center gap-1">
                                    Read More &rarr;
                                </span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </ul>
        </>
    );
}
