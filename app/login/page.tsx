"use client";
import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { registerUser } from "@/lib/actions/register";
import { signIn } from "next-auth/react";
import { IconBrandGithub, IconBrandGoogle, IconLoader2 } from "@tabler/icons-react";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-neutral-900"><IconLoader2 className="animate-spin h-10 w-10" /></div>}>
            <LoginForm />
        </Suspense>
    );
}

function LoginForm() {
    const searchParams = useSearchParams();
    const success = searchParams.get("success");
    const [isLogin, setIsLogin] = useState(true);
    const [role, setRole] = useState<"DONOR" | "NGO" | "VOLUNTEER">("DONOR");
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    // Need to import useRouter at top

    const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        const password = formData.get("password") as string;

        try {
            const result = await signIn("credentials", {
                email,
                password,
                redirect: false, // Handle redirect manually to catch errors
                callbackUrl: "/dashboard"
            });

            if (result?.error) {
                console.error("Login Failed:", result.error);
                alert("Login Failed: " + result.error); // Simple alert for immediate visibility
            } else if (result?.ok) {
                router.push("/dashboard");
                router.refresh(); // Ensure middleware/server components update
            }
        } catch (err) {
            console.error("Login Exception:", err);
        } finally {
            setLoading(false);
        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white/80 dark:bg-black/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-800">
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-100">
                        {isLogin ? "Welcome Back" : "Join ShareGeno"}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {isLogin ? "Sign in to your account" : "Start your journey to zero waste"}
                    </p>
                </div>

                {success && (
                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                        <strong className="font-bold">Success! </strong>
                        <span className="block sm:inline">Account created. Please log in.</span>
                    </div>
                )}

                <div className="flex bg-neutral-100 dark:bg-neutral-800 p-1 rounded-lg mb-6">
                    <button
                        onClick={() => setIsLogin(true)}
                        className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                            isLogin ? "bg-white dark:bg-neutral-700 shadow-sm text-black dark:text-white" : "text-neutral-500 hover:text-neutral-700"
                        )}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => setIsLogin(false)}
                        className={cn(
                            "flex-1 py-2 text-sm font-medium rounded-md transition-all",
                            !isLogin ? "bg-white dark:bg-neutral-700 shadow-sm text-black dark:text-white" : "text-neutral-500 hover:text-neutral-700"
                        )}
                    >
                        Register
                    </button>
                </div>

                <form className="space-y-4" onSubmit={isLogin ? handleLogin : undefined} action={!isLogin ? registerUser as any : undefined}>
                    {!isLogin && (
                        <div className="flex gap-2 mb-4">
                            {["DONOR", "NGO", "VOLUNTEER"].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r as any)}
                                    className={cn(
                                        "px-3 py-1 text-xs rounded-full border transition-all",
                                        role === r
                                            ? "bg-black text-white border-black dark:bg-white dark:text-black"
                                            : "bg-transparent text-neutral-500 border-neutral-300"
                                    )}
                                >
                                    {r}
                                </button>
                            ))}
                            <input type="hidden" name="role" value={role} />
                        </div>
                    )}

                    {!isLogin && (
                        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">
                            <LabelInputContainer>
                                <Label htmlFor="firstname">First name</Label>
                                <Input id="firstname" name="firstName" placeholder="Tyler" type="text" required />
                            </LabelInputContainer>
                            <LabelInputContainer>
                                <Label htmlFor="lastname">Last name</Label>
                                <Input id="lastname" name="lastName" placeholder="Durden" type="text" required />
                            </LabelInputContainer>
                        </div>
                    )}

                    <LabelInputContainer className="mb-4">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" placeholder="projectmayhem@fc.com" type="email" required />
                    </LabelInputContainer>

                    <LabelInputContainer className="mb-4">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" placeholder="••••••••" type="password" required />
                    </LabelInputContainer>

                    {!isLogin && role === 'NGO' && (
                        <>
                            <LabelInputContainer className="mb-4">
                                <Label htmlFor="orgName">Organization Name</Label>
                                <Input id="orgName" name="organizationName" placeholder="Helping Hands Foundation" type="text" required />
                            </LabelInputContainer>
                            <LabelInputContainer className="mb-4">
                                <Label htmlFor="address">Address</Label>
                                <Input id="address" name="address" placeholder="123 Charity Lane" type="text" required />
                            </LabelInputContainer>
                        </>
                    )}

                    {!isLogin && role === 'VOLUNTEER' && (
                        <LabelInputContainer className="mb-4">
                            <Label htmlFor="vehicle">Vehicle Type</Label>
                            <select id="vehicle" name="vehicleType" className="flex h-10 w-full rounded-md border border-neutral-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-950 dark:ring-offset-neutral-950 dark:placeholder:text-neutral-400 dark:focus-visible:ring-neutral-300">
                                <option value="Bike">Bike</option>
                                <option value="Car">Car</option>
                                <option value="Truck">Truck</option>
                            </select>
                        </LabelInputContainer>
                    )}

                    <button
                        className="bg-gradient-to-br from-black to-neutral-600 block w-full text-white rounded-md h-10 font-medium shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset] relative group/btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? <IconLoader2 className="animate-spin h-5 w-5 mx-auto" /> : (isLogin ? "Sign In →" : "Sign Up →")}
                        <BottomGradient />
                    </button>

                    <div className="bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent my-8 h-[1px] w-full" />
                </form>
            </div>
        </div>
    );
}

const BottomGradient = () => {
    return (
        <>
            <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
        </>
    );
};

const LabelInputContainer = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div className={cn("flex flex-col space-y-2 w-full", className)}>
            {children}
        </div>
    );
};
