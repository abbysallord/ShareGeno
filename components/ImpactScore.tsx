"use client";
import React, { useMemo } from "react";
import { motion } from "motion/react";
import { IconSoup, IconLeaf, IconDroplet } from "@tabler/icons-react";

interface ImpactScoreProps {
    quantity: string;
    foodType: string;
}

export function ImpactScore({ quantity, foodType }: ImpactScoreProps) {
    const metrics = useMemo(() => {
        // Simple regex to extract number: "5 kg" -> 5
        const match = quantity.match(/(\d+(\.\d+)?)/);
        const qty = match ? parseFloat(match[0]) : 0;

        if (qty === 0) return null;

        // Impact Factors (Approximate)
        // Meals: 1kg = ~4 meals
        // CO2: 1kg food waste = ~2.5kg CO2e (mixed diet)
        // Water: 1kg food = ~1000L water (very rough avg, adjusted down to 500L for "saved" logic conservation)

        return {
            meals: Math.round(qty * 4),
            co2: (qty * 2.5).toFixed(1),
            water: Math.round(qty * 500)
        };
    }, [quantity]);

    if (!metrics) return (
        <div className="text-center p-6 text-neutral-400 border border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl bg-neutral-50 dark:bg-zinc-900/50">
            <p className="text-sm">Enter a quantity or upload an image to see your impact!</p>
        </div>
    );

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { y: 20, opacity: 0 },
        show: { y: 0, opacity: 1 }
    };

    return (
        <motion.div
            className="space-y-4"
            variants={container}
            initial="hidden"
            animate="show"
            key={quantity} // Re-animate on change
        >
            <h3 className="font-semibold text-neutral-700 dark:text-neutral-200">Estimated Impact</h3>

            <div className="grid grid-cols-1 gap-3">
                {/* Meals Card */}
                <motion.div variants={item} className="flex items-center gap-4 p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800 rounded-xl">
                    <div className="h-10 w-10 rounded-full bg-orange-500 flex items-center justify-center text-white shrink-0">
                        <IconSoup size={20} />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-orange-700 dark:text-orange-400">{metrics.meals}</p>
                        <p className="text-xs text-orange-600/80 dark:text-orange-400/60 uppercase font-semibold tracking-wider">Meals Provided</p>
                    </div>
                </motion.div>

                {/* CO2 Card */}
                <motion.div variants={item} className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-xl">
                    <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                        <IconLeaf size={20} />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-green-700 dark:text-green-400">{metrics.co2} kg</p>
                        <p className="text-xs text-green-600/80 dark:text-green-400/60 uppercase font-semibold tracking-wider">CO₂ Diverted</p>
                    </div>
                </motion.div>

                {/* Water Card */}
                <motion.div variants={item} className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl">
                    <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0">
                        <IconDroplet size={20} />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{metrics.water} L</p>
                        <p className="text-xs text-blue-600/80 dark:text-blue-400/60 uppercase font-semibold tracking-wider">Water Conserved</p>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
}
