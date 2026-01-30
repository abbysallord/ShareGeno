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
import StaggeredMenu from "@/components/StaggeredMenu";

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


    const menuItems = links.map(l => ({
        label: l.label,
        link: l.href,
        ariaLabel: l.label
    }));

    return (
        <div className="min-h-screen w-full relative bg-neutral-50 dark:bg-black/20">
            <StaggeredMenu
                items={menuItems}
                className="z-[100]"
                menuButtonColor="#000" // Default for light mode
                openMenuButtonColor="#fff"
                isFixed={true}
            />

            {/* Main Content Area - with padding for the header/menu button if needed */}
            {/* The menu button is usually fixed or absolute. StaggeredMenu seems to be a self-contained wrapper. */}
            {/* Looking at StaggeredMenu structure, it wraps everything in 'staggered-menu-wrapper'. But it doesn't render children! */}

            {/* IMPORTANT: The original StaggeredMenu does NOT render children. It's just a menu. */}
            {/* So I need to render it ALONGSIDE the children. */}

            <main className="w-full min-h-screen pt-24 px-4 md:px-12 pb-12">
                {children}
            </main>
        </div>
    );
}

