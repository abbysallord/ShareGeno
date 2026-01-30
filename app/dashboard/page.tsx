import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await auth();

    if (!session || !session.user) {
        redirect("/login");
    }

    const role = session.user.role;

    if (role === 'DONOR') {
        redirect("/dashboard/donor/post");
    } else if (role === 'NGO') {
        redirect("/dashboard/ngo/feed");
    } else if (role === 'VOLUNTEER') {
        redirect("/dashboard/volunteer/tasks");
    } else if (role === 'ADMIN') {
        redirect("/dashboard/admin/verify");
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                    Welcome back, {session?.user?.name || "User"}!
                </h1>
                <p className="text-neutral-500 dark:text-neutral-400 mt-2">
                    Your role: <span className="font-semibold capitalize text-green-600">{role?.toLowerCase()}</span>
                </p>
                <p>Redirecting you to your dashboard...</p>
            </div>
        </div>
    );
}
