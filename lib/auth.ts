import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"
// import { prisma } from "@/lib/prisma" // Disabled for mock auth
// import bcrypt from "bcryptjs" // Disabled for mock auth

if (process.env.NODE_ENV === 'production' && !process.env.AUTH_SECRET) {
    console.error("❌ AUTH_SECRET is missing! Login will fail in production.");
}
// import { UserRole } from "@prisma/client" // Removed


export const { auth, handlers, signIn, signOut } = NextAuth({
    providers: [
        Credentials({
            async authorize(credentials) {
                console.log("Authorize called with:", credentials);

                // Relaxed validation: Just force string conversion
                const email = (credentials?.email as string) || "";
                const password = (credentials?.password as string) || "";

                console.log("Checking credentials for:", email);

                // Mock Users for Demo
                const mockUsers = [
                    { id: '1', name: 'Donor User', email: 'donor@example.com', password: 'password123', role: 'DONOR' },
                    { id: '2', name: 'NGO User', email: 'ngo@example.com', password: 'password123', role: 'NGO' },
                    { id: '3', name: 'Volunteer User', email: 'volunteer@example.com', password: 'password123', role: 'VOLUNTEER' },
                    { id: '4', name: 'Admin User', email: 'admin@example.com', password: 'password123', role: 'ADMIN' }
                ];

                const user = mockUsers.find(u => u.email === email);

                if (user && user.password === password) {
                    console.log("Login Success for:", email);
                    return user;
                }

                console.log("Login Failed: Invalid credentials or user not found");
                return null;
            },
        }),
    ],
    callbacks: {
        async session({ session, token }) {
            if (token.role && session.user) {
                session.user.role = token.role as string;
                session.user.id = token.sub as string;
            }
            return session;
        },
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
            }
            return token;
        },
    },
    pages: {
        signIn: '/login',
    },
    session: { strategy: "jwt" },
    // Deployment Safety Net: Fallback if env var is missing/misnamed on Vercel
    secret: process.env.AUTH_SECRET || "sharegeno_fallback_secret_for_demo_login_123",
    trustHost: true,
})
