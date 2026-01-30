"use client";
import React, { useState } from "react";
import { Sidebar, SidebarBody, SidebarLink } from "@/components/ui/sidebar";
import {
    IconArrowLeft,
    IconBrandTabler,
    IconSettings,
    IconUserBolt,
    IconHeartHandshake,
    IconUsers,
    IconTruck,
    IconHome,
    IconLogout
} from "@tabler/icons-react";
import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";

export function StaggeredSidebar({
    children,
    role,
    userName
}: {
    children: React.ReactNode,
    role: string,
    userName: string
}) {
    const [open, setOpen] = useState(false);

    const getLinks = (role: string) => {
        const base = [
            { label: "Overview", href: "/dashboard", icon: <IconBrandTabler className="h-5 w-5 flex-shrink-0 text-neutral-700 dark:text-neutral-200" /> },
        ];

        if (role === 'DONOR') {
            base.push(
                { label: "Post Food", href: "/dashboard/donor/post", icon: <IconHeartHandshake className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> },
                { label: "My Listings", href: "/dashboard/donor/listings", icon: <IconUsers className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> },
                { label: "Impact & CSR", href: "/dashboard/donor/impact", icon: <IconTruck className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> }
            );
        } else if (role === 'NGO') {
            base.push(
                { label: "Find Food", href: "/dashboard/ngo/feed", icon: <IconUsers className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> },
                { label: "My Claims", href: "/dashboard/ngo/claims", icon: <IconTruck className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> }
            );
        } else if (role === 'VOLUNTEER') {
            base.push(
                { label: "Available Tasks", href: "/dashboard/volunteer/tasks", icon: <IconTruck className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> },
                { label: "My Deliveries", href: "/dashboard/volunteer/history", icon: <IconUsers className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> }
            );
        } else if (role === 'ADMIN') {
            base.push(
                { label: "Verify Users", href: "/dashboard/admin/verify", icon: <IconUsers className="h-5 w-5 text-neutral-700 dark:text-neutral-200" /> }
            );
        }
        return base;
    };

    const links = getLinks(role);

    return (
        <div
            className={cn(
                "rounded-md flex flex-col md:flex-row bg-white/60 dark:bg-black/60 backdrop-blur-md w-full flex-1 max-w-7xl mx-auto border border-neutral-200 dark:border-neutral-700 overflow-hidden",
                "h-[100vh]" // Full height
            )}
        >
            <Sidebar open={open} setOpen={setOpen} animate={true}>
                <SidebarBody className="justify-between gap-10">
                    <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
                        <>
                            <Logo />
                        </>
                        <div className="mt-8 flex flex-col gap-2">
                            {links.map((link, idx) => (
                                <SidebarLink key={idx} link={link} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="flex items-center gap-2 p-2">
                            <div className="h-8 w-8 rounded-full bg-neutral-300 dark:bg-neutral-700 flex items-center justify-center text-xs font-bold">
                                {userName[0]}
                            </div>
                            {open && (
                                <div className="text-xs">
                                    <p className="font-bold text-neutral-700 dark:text-neutral-200">{userName}</p>
                                    <p className="text-neutral-500">{role}</p>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => signOut()}
                            className="flex items-center gap-2 p-2 text-sm text-red-500 hover:text-red-600 transition-colors w-full"
                        >
                            <IconLogout className="h-5 w-5 flex-shrink-0" />
                            {open && <span>Sign Out</span>}
                        </button>
                    </div>
                </SidebarBody>
            </Sidebar>
            <div className="flex flex-1">
                <div className="p-2 md:p-10 rounded-tl-2xl border border-neutral-200 dark:border-neutral-700 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm flex flex-col gap-2 flex-1 w-full h-full overflow-y-auto">
                    {children}
                </div>
            </div>
        </div>
    );
}

export const Logo = () => {
    return (
        <Link
            href="#"
            className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20"
        >
            <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-medium text-black dark:text-white whitespace-pre"
            >
                ShareGeno
            </motion.span>
        </Link>
    );
};

// Dummy Sidebar components if not present in ui folder, but assumed present or we create basic versions
// Actually, 'Sidebar' is likely a complex component from Aceternity. I'll need to create a basic version if it doesn't exist.
// Checking file list earlier, `components/ui/sidebar.tsx` was NOT in the list. I need to create it.
