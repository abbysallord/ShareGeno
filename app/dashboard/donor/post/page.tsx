"use client";
import React, { useState } from "react";
import { FileUpload } from "@/components/ui/file-upload";
import { Button } from "@/components/ui/stateful-button";
import { createListing } from "@/lib/actions/food-listing";
import { IconSparkles } from "@tabler/icons-react";
import { useRouter } from "next/navigation";
import { ImpactScore } from "@/components/ImpactScore";

export default function PostFoodPage() {
    const router = useRouter();
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState(false);
    const [aiLoading, setAiLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        quantity: "",
        foodType: "Veg",
        expiryDate: "",
        address: "",
    });

    const handleFileUpload = (uploadedFiles: File[]) => {
        setFiles(uploadedFiles);
    };

    const handleAiAnalyze = async () => {
        if (files.length === 0) {
            alert("Please upload an image first!");
            return;
        }
        setAiLoading(true);
        // Mock AI delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock AI result
        setFormData((prev) => ({
            ...prev,
            title: "Delicious Rice & Curry",
            quantity: "5 kg",
            foodType: "Veg",
            expiryDate: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 16),
            description: "Excess food from lunch service. Fresh and hygienic.",
        }));
        setAiLoading(false);
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.address) {
            alert("Please fill in required fields");
            return;
        }

        try {
            let imageUrl = "";
            // Upload image if exists
            if (files.length > 0) {
                const uploadData = new FormData();
                uploadData.append("file", files[0]);
                const res = await fetch("/api/upload", { method: "POST", body: uploadData });
                const data = await res.json();
                if (data.success) {
                    imageUrl = data.url;
                }
            }

            await createListing({
                ...formData,
                imageUrl,
            });

            router.push("/dashboard/donor/listings");
        } catch (e) {
            console.error(e);
            alert("Failed to post listing.");
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">Donor Dashboard</h1>
            </div>
            <div>
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Post Surplus Food</h2>
                <p className="text-neutral-500 dark:text-neutral-400">Upload a photo and we'll help you fill the details.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column: Image Upload */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-neutral-700 dark:text-neutral-200">1. Upload Food Image</h3>
                    <div className="w-full min-h-[300px] border-2 border-dashed border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-black/50">
                        <FileUpload onChange={handleFileUpload} />
                    </div>
                    <Button
                        onClick={handleAiAnalyze}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 mb-6"
                        disabled={aiLoading}
                    >
                        {aiLoading ? "Analyzing..." : <><div className="flex items-center gap-2"><IconSparkles className="h-4 w-4" /> AI Auto-Fill</div></>}
                    </Button>

                    <ImpactScore quantity={formData.quantity} foodType={formData.foodType} />
                </div>

                {/* Right Column: Form */}
                <div className="space-y-6 bg-white dark:bg-black p-6 rounded-xl border border-neutral-200 dark:border-neutral-800">
                    <h3 className="font-semibold text-neutral-700 dark:text-neutral-200">2. Donation Details</h3>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Food Title</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                            placeholder="e.g. Rice and Curry"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Quantity</label>
                            <input
                                type="text"
                                className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                                placeholder="e.g. 5kg"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Food Type</label>
                            <select
                                className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                                value={formData.foodType}
                                onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                            >
                                <option value="Veg">Veg</option>
                                <option value="Non-Veg">Non-Veg</option>
                                <option value="Vegan">Vegan</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description (Optional)</label>
                        <textarea
                            className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Pickup Address</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                            placeholder="Enter full address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Expiry Date/Time</label>
                        <input
                            type="datetime-local"
                            className="w-full px-3 py-2 border rounded-md dark:bg-neutral-900 dark:border-neutral-700"
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                        />
                    </div>

                    <Button onClick={handleSubmit} className="w-full mt-4">
                        Post Donation
                    </Button>
                </div>
            </div>
        </div>
    );
}
