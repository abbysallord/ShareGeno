"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { z } from "zod"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

const ListingSchema = z.object({
    title: z.string().min(3),
    description: z.string().optional(),
    quantity: z.string().min(1),
    foodType: z.string().min(2),
    expiryDate: z.string(), // ISO string from frontend
    imageUrl: z.string().optional(),
    address: z.string().min(5),
})

export async function createListing(formData: z.infer<typeof ListingSchema>) {
    const session = await auth();
    if (!session || !session.user || session.user.role !== 'DONOR') {
        throw new Error("Unauthorized");
    }

    // Mock Lat/Lng for now (random start point in a city or user provided)
    // Ideally we use a geocoding API.
    // For MVP, randomly slightly shift from a center point (e.g., San Francisco or Bangalore)
    const baseLat = 12.9716;
    const baseLng = 77.5946;
    const lat = baseLat + (Math.random() - 0.5) * 0.1;
    const lng = baseLng + (Math.random() - 0.5) * 0.1;

    await prisma.foodListing.create({
        data: {
            donorId: session.user.id,
            title: formData.title,
            description: formData.description,
            quantity: formData.quantity,
            foodType: formData.foodType,
            expiryDate: new Date(formData.expiryDate),
            imageUrl: formData.imageUrl,
            address: formData.address,
            lat,
            lng,
            status: "AVAILABLE",
        },
    });

    revalidatePath("/dashboard/donor/listings");
    revalidatePath("/dashboard/ngo/feed");
}
