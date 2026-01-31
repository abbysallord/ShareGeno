"use client";
import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import jsPDF from "jspdf";
import { IconDownload, IconX, IconCheck } from "@tabler/icons-react";

interface ReceiptData {
    id: string;
    date: string;
    time: string;
    volunteerName: string;
    foodQuantity: string;
    itemTitle: string;
}

interface DigitalReceiptModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: ReceiptData;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({ isOpen, onClose, data }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const receiptRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && modalRef.current && receiptRef.current) {
            // Animate Modal Overlay
            gsap.fromTo(modalRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.3 }
            );

            // Animate Receipt "Printing/Sliding" Effect
            gsap.fromTo(receiptRef.current,
                { y: -50, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.2)", delay: 0.1 }
            );
        }
    }, [isOpen]);

    const downloadPDF = () => {
        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: [80, 150] // Receipt-like dimensions
        });

        // Styling
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text("ShareGeno", 40, 10, { align: "center" });

        doc.setFontSize(8);
        doc.setFont("helvetica", "normal");
        doc.text("Donation Receipt", 40, 15, { align: "center" });
        doc.line(10, 18, 70, 18); // Divider

        let y = 25;
        const addLine = (label: string, value: string) => {
            doc.setFont("helvetica", "bold");
            doc.text(label, 10, y);
            doc.setFont("helvetica", "normal");
            doc.text(value, 70, y, { align: "right" });
            y += 6;
        };

        addLine("Receipt ID:", data.id);
        addLine("Date:", data.date);
        addLine("Time:", data.time);

        doc.line(10, y, 70, y); y += 5; // Divider

        addLine("Volunteer:", data.volunteerName);
        addLine("Item:", data.itemTitle);

        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        y += 4;
        doc.text(data.foodQuantity, 70, y, { align: "right" });
        doc.setFontSize(8);
        doc.text("QTY:", 10, y);

        y += 10;
        doc.line(10, y, 70, y); y += 5;

        doc.setFontSize(7);
        doc.text("Thank you for using ShareGeno.", 40, y, { align: "center" });
        y += 4;
        doc.text("Zero Hunger. Zero Waste.", 40, y, { align: "center" });

        doc.save(`Receipt-${data.id}.pdf`);
    };

    if (!isOpen) return null;

    return (
        <div
            ref={modalRef}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
            <div className="relative">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute -right-4 -top-4 bg-white dark:bg-neutral-800 p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
                >
                    <IconX className="h-5 w-5 text-neutral-600 dark:text-neutral-300" />
                </button>

                {/* Receipt Card */}
                <div
                    ref={receiptRef}
                    className="w-full max-w-sm bg-white text-neutral-900 rounded-none shadow-2xl overflow-hidden relative"
                    style={{
                        backgroundImage: "radial-gradient(#f0f0f0 1px, transparent 1px)",
                        backgroundSize: "10px 10px",
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 95% 98%, 90% 100%, 85% 98%, 80% 100%, 75% 98%, 70% 100%, 65% 98%, 60% 100%, 55% 98%, 50% 100%, 45% 98%, 40% 100%, 35% 98%, 30% 100%, 25% 98%, 20% 100%, 15% 98%, 10% 100%, 5% 98%, 0 100%)" // Jagged edge effect
                    }}
                >
                    {/* Header */}
                    <div className="bg-green-600 p-6 text-center text-white">
                        <div className="mx-auto w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-2">
                            <IconCheck className="h-8 w-8 text-white" />
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">Delivery Confirmed</h2>
                        <p className="text-green-100 text-sm opacity-90">Digital Receipt</p>
                    </div>

                    {/* Body */}
                    <div className="p-8 space-y-4 font-mono text-sm leading-relaxed">
                        <div className="flex justify-between border-b border-dashed border-neutral-300 pb-2">
                            <span className="text-neutral-500">Receipt ID</span>
                            <span className="font-bold">{data.id}</span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-neutral-500">Date</span>
                            <span>{data.date}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-neutral-500">Time</span>
                            <span>{data.time}</span>
                        </div>

                        <div className="py-2 border-y border-dashed border-neutral-300 space-y-2">
                            <div className="flex justify-between">
                                <span className="text-neutral-500">Volunteer</span>
                                <span className="font-semibold">{data.volunteerName}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-neutral-500">Desc</span>
                                <span className="truncate max-w-[150px]">{data.itemTitle}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                            <span className="text-neutral-500 text-lg">Total Qty</span>
                            <span className="text-2xl font-bold text-neutral-900">{data.foodQuantity}</span>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 pt-0">
                        <button
                            onClick={downloadPDF}
                            className="w-full bg-neutral-900 hover:bg-neutral-800 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
                        >
                            <IconDownload className="h-4 w-4" /> Download PDF Receipt
                        </button>
                        <div className="text-center mt-4">
                            <p className="text-[10px] text-neutral-400 uppercase tracking-widest">ShareGeno Verifiable</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
