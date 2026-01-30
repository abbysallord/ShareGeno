import { auth } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
    IconHome,
    IconTruck,
    IconHeartHandshake,
    IconUsers,
    IconLogout
} from "@tabler/icons-react";
import { SignOutButton } from "@/components/SignOutButton";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session) {
        redirect("/api/auth/signin");
    }

    const role = session.user.role;

    const links = [
        { label: "Overview", href: "/dashboard", icon: <IconHome className="h-5 w-5" /> },
    ];

    if (role === 'DONOR') {
        links.push(
            { label: "Post Food", href: "/dashboard/donor/post", icon: <IconHeartHandshake className="h-5 w-5" /> },
            { label: "My Listings", href: "/dashboard/donor/listings", icon: <IconUsers className="h-5 w-5" /> },
            { label: "Impact & CSR", href: "/dashboard/donor/impact", icon: <IconTruck className="h-5 w-5" /> }
        );
    } else if (role === 'NGO') {
        links.push(
            { label: "Find Food", href: "/dashboard/ngo/feed", icon: <IconUsers className="h-5 w-5" /> },
            { label: "My Claims", href: "/dashboard/ngo/claims", icon: <IconTruck className="h-5 w-5" /> }
        );
    } else if (role === 'VOLUNTEER') {
        links.push(
            { label: "Available Tasks", href: "/dashboard/volunteer/tasks", icon: <IconTruck className="h-5 w-5" /> },
            { label: "My Deliveries", href: "/dashboard/volunteer/history", icon: <IconUsers className="h-5 w-5" /> }
        );
    } else if (role === 'ADMIN') {
        links.push(
            { label: "Verify Users", href: "/dashboard/admin/verify", icon: <IconUsers className="h-5 w-5" /> }
        );
    }

    return (
        <div className="flex min-h-screen bg-neutral-100 dark:bg-neutral-900">
            {/* Sidebar */}
            <aside className="w-64 hidden md:flex flex-col border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black p-4">
                <div className="mb-8 flex items-center gap-2 px-2">
                    <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">S</div>
                    <span className="font-bold text-xl text-neutral-800 dark:text-neutral-100">ShareGeno</span>
                </div>

                <nav className="flex-1 space-y-2">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                        >
                            {link.icon}
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <div className="flex items-center gap-3 px-4 py-2">
                        <div className="h-8 w-8 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center">
                            {session.user.name?.[0] || 'U'}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate text-neutral-900 dark:text-neutral-100">{session.user.name}</p>
                            <p className="text-xs text-neutral-500 truncate capitalize">{role.toLowerCase()}</p>
                        </div>
                    </div>
                    <SignOutButton />
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
