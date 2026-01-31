import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { IconLeaf, IconSoup, IconDownload } from "@tabler/icons-react";

export default async function ImpactPage() {
    const session = await auth();
    if (!session || session.user.role !== 'DONOR') return null;

    // MOCK DATA FOR DEMO (Database Disabled)
    const donor = {
        foodListings: [1, 2, 3, 4, 5] // Mock 5 listings
    };

    const totalListings = donor.foodListings.length;
    const estimatedMeals = totalListings * 20;
    const co2Saved = totalListings * 2.5;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">Donor Dashboard</h1>
                    <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Impact Dashboard</h2>
                    <p className="text-neutral-500">Track your contribution to zero hunger.</p>
                </div>
                <a
                    href="/api/reports/csr"
                    target="_blank"
                    className="flex items-center gap-2 bg-neutral-900 text-white px-4 py-2 rounded-lg hover:bg-neutral-800 transition-colors"
                >
                    <IconDownload className="h-5 w-5" />
                    Download CSR Report
                </a>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Card 1 */}
                <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-900/10 border border-green-200 dark:border-green-800 rounded-2xl">
                    <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center text-white mb-4">
                        <IconSoup className="h-6 w-6" />
                    </div>
                    <p className="text-neutral-600 dark:text-neutral-400 font-medium">Meals Served</p>
                    <h2 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mt-2">{estimatedMeals}</h2>
                    <p className="text-xs text-green-700 dark:text-green-400 mt-2">+12% from last month</p>
                </div>

                {/* Card 2 */}
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-900/10 border border-blue-200 dark:border-blue-800 rounded-2xl">
                    <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center text-white mb-4">
                        <IconLeaf className="h-6 w-6" />
                    </div>
                    <p className="text-neutral-600 dark:text-neutral-400 font-medium">CO₂ Saved (kg)</p>
                    <h2 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mt-2">{co2Saved}</h2>
                    <p className="text-xs text-blue-700 dark:text-blue-400 mt-2">Equivalent to {Math.ceil(co2Saved / 10)} trees planted</p>
                </div>
            </div>
        </div>
    );
}
