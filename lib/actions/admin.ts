"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { revalidatePath } from "next/cache"

export async function verifyUser(userId: string, role: string, status: "VERIFIED" | "REJECTED") {
    const session = await auth();
    if (!session || session.user.role !== 'ADMIN') {
        throw new Error("Unauthorized");
    }

    if (role === 'NGO') {
        await prisma.nGOProfile.update({
            where: { userId },
            data: { verificationStatus: status }
        });
    } else if (role === 'VOLUNTEER') {
        await prisma.volunteerProfile.update({
            where: { userId },
            data: { verificationStatus: status }
        });
    }

    revalidatePath("/dashboard/admin/verify");
}
