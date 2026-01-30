"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";

const RegisterSchema = z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["DONOR", "NGO", "VOLUNTEER"]),
    // Optional fields based on role
    organizationName: z.string().optional(),
    address: z.string().optional(),
    vehicleType: z.string().optional(),
});

export async function registerUser(formData: FormData) {
    const rawData = Object.fromEntries(formData.entries());

    // Manual refinement for Zod
    const dataToValidate = {
        ...rawData,
        role: rawData.role as "DONOR" | "NGO" | "VOLUNTEER",
    };

    const parsed = RegisterSchema.safeParse(dataToValidate);

    if (!parsed.success) {
        return { error: "Invalid input data" };
    }

    const { firstName, lastName, email, password, role, organizationName, address, vehicleType } = parsed.data;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        return { error: "User already exists" };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const name = `${firstName} ${lastName}`;

    try {
        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
                ngoProfile: role === 'NGO' ? {
                    create: {
                        organizationName: organizationName || name, // Fallback
                        address: address || "Not Provided",
                        licenseNumber: "PENDING-LICENSE", // Placeholder
                        verificationStatus: "PENDING"
                    }
                } : undefined,
                volunteerProfile: role === 'VOLUNTEER' ? {
                    create: {
                        vehicleType: vehicleType || "Bike",
                        verificationStatus: "PENDING"
                    }
                } : undefined
            },
        });
    } catch (e) {
        console.error("Registration error:", e);
        return { error: "Registration failed" };
    }

    redirect("/login?success=true");
}
