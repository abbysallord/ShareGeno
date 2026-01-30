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
import { StaggeredSidebar } from "@/components/ui/staggered-sidebar";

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
        <StaggeredSidebar role={role} userName={session.user.name || "User"}>
            {children}
        </StaggeredSidebar>
    );
}

