"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function claimFoodListing(listingId: string) {
    const session = await auth();
    if (!session || session.user.role !== 'NGO') throw new Error("Unauthorized");

    // Check if already claimed
    const listing = await prisma.foodListing.findUnique({ where: { id: listingId } });
    if (!listing || listing.status !== 'AVAILABLE') throw new Error("Listing not available");

    // Update status
    await prisma.foodListing.update({
        where: { id: listingId },
        data: {
            status: 'CLAIMED',
            claimedById: session.user.id
        }
    });

    // Create a pending delivery task automatically
    await prisma.deliveryTask.create({
        data: {
            listingId: listingId,
            status: 'PENDING'
        }
    });

    revalidatePath("/dashboard/ngo/feed");
    revalidatePath("/dashboard/ngo/claims");
}

export async function acceptDeliveryTask(taskId: string) {
    const session = await auth();
    if (!session || session.user.role !== 'VOLUNTEER') throw new Error("Unauthorized");

    await prisma.deliveryTask.update({
        where: { id: taskId },
        data: {
            status: 'ASSIGNED',
            volunteerId: session.user.id
        }
    });

    revalidatePath("/dashboard/volunteer/tasks");
}

export async function updateDeliveryStatus(taskId: string, status: "IN_PROGRESS" | "COMPLETED") {
    const session = await auth();
    if (!session || session.user.role !== 'VOLUNTEER') throw new Error("Unauthorized");

    const task = await prisma.deliveryTask.update({
        where: { id: taskId },
        data: { status }
    });

    // Also update listing status if completed
    if (status === 'COMPLETED') {
        await prisma.foodListing.update({
            where: { id: task.listingId },
            data: { status: 'DELIVERED' }
        });
    }

    revalidatePath("/dashboard/volunteer/tasks");
}
