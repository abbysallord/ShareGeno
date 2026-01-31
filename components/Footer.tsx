import React from "react";
import Link from "next/link";
import { IconBrandTwitter, IconBrandGithub, IconBrandInstagram, IconBrandLinkedin } from "@tabler/icons-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative bg-neutral-100 dark:bg-black/40 border-t border-neutral-200 dark:border-neutral-800 pt-16 pb-8 overflow-hidden z-[40]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                S
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-white dark:to-neutral-400">
                                ShareGeno
                            </span>
                        </Link>
                        <p className="text-neutral-500 text-sm leading-relaxed max-w-xs">
                            Bridging the gap between surplus and scarcity. Join our mission to eliminate food waste and hunger, one meal at a time.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink href="#" icon={<IconBrandTwitter size={20} />} label="Twitter" />
                            <SocialLink href="#" icon={<IconBrandGithub size={20} />} label="GitHub" />
                            <SocialLink href="#" icon={<IconBrandLinkedin size={20} />} label="LinkedIn" />
                            <SocialLink href="#" icon={<IconBrandInstagram size={20} />} label="Instagram" />
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Platform</h3>
                        <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
                            <li><Link href="#" className="hover:text-green-600 transition-colors">How it Works</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">For Donors</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">For NGOs</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Volunteers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Company</h3>
                        <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
                            <li><Link href="#" className="hover:text-green-600 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Impact Report</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Careers</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-neutral-900 dark:text-white mb-4">Legal</h3>
                        <ul className="space-y-3 text-sm text-neutral-500 dark:text-neutral-400">
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="hover:text-green-600 transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-neutral-500">
                        © {currentYear} ShareGeno Inc. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm text-neutral-500">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span>Updates System Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="p-2 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-green-100 hover:text-green-600 dark:hover:bg-green-900/30 dark:hover:text-green-400 transition-all duration-300"
            aria-label={label}
        >
            {icon}
        </Link>
    );
}
