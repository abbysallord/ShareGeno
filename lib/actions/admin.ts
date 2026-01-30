"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

export async function verifyUser(userId: string, role: string, status: "VERIFIED" | "REJECTED") {
    // MOCK ACTION
    console.log("Mock Verifying User:", userId, role, status);
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In real app: Update user profile status

    revalidatePath("/dashboard/admin/verify");
}
