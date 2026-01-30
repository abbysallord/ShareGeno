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
    // MOCK REGISTRATION FOR DEMO (Database Disabled)
    const rawData = Object.fromEntries(formData.entries());

    // Basic Validation Mock
    if (!rawData.email || !rawData.password) {
        return { error: "Missing fields" };
    }

    // Simulate Network Delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // For Demo: Always succeed and redirect to login
    // In a real database scenario, we would store the user here.
    console.log("Mock Registration Successful:", rawData.email);

    redirect("/login?success=true");
}
