import { auth } from "@/lib/auth";

export default async function DashboardPage() {
    const session = await auth();

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Welcome back, {session?.user?.name || "User"}!
                </h1>
                <p className="text-neutral-500 dark:text-neutral-400 mt-2">
                    Your role: <span className="font-semibold capitalize text-green-600">{session?.user?.role?.toLowerCase()}</span>
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Placeholder cards */}
                <div className="p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-sm">
                    <h3 className="font-medium text-neutral-500">Total Impact</h3>
                    <p className="text-3xl font-bold mt-2">0 <span className="text-sm font-normal text-neutral-400">meals</span></p>
                </div>
                <div className="p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-sm">
                    <h3 className="font-medium text-neutral-500">Active Listings</h3>
                    <p className="text-3xl font-bold mt-2">0</p>
                </div>
            </div>
        </div>
    );
}
