"use client"
import { signOut } from "next-auth/react"
import { IconLogout } from "@tabler/icons-react"

export function SignOutButton() {
    return (
        <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full flex items-center gap-2 px-4 py-2 mt-2 text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-lg transition-colors"
        >
            <IconLogout className="h-5 w-5" />
            Sign Out
        </button>
    )
}
