import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

import MapWrapper from "@/components/MapWrapper";

export default async function NGOFeedPage() {
    const session = await auth();
    if (!session || session.user.role !== 'NGO') redirect('/dashboard');

    // MOCK DATA FOR DEMO (Database Disabled)
    const user = {
        id: session.user.id,
        ngoProfile: {
            verificationStatus: 'VERIFIED',
            organizationName: 'Demo NGO'
        }
    };

    const listings = [
        {
            id: 'mock-1',
            title: 'Surplus Rice & Curry',
            quantity: '5kg',
            description: 'Freshly cooked rice and curry from lunch service.',
            donor: { name: 'Local Restaurant' },
            createdAt: new Date().toISOString(),
            lat: 12.9716, lng: 77.5946
        },
        {
            id: 'mock-2',
            title: 'Bread Loaves',
            quantity: '20 units',
            description: 'Day-old bread, perfectly edible.',
            donor: { name: 'City Bakery' },
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            lat: 12.9720, lng: 77.5950
        }
    ];

    return (
        <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
            <div className="shrink-0 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">NGO Dashboard</h1>
            </div>
            <div className="flex justify-between items-center shrink-0">
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Live Food Feed</h2>
                <div className="text-sm text-neutral-500">{listings.length} listings near you</div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                {/* List View */}
                <div className="space-y-4 overflow-y-auto pr-2 pb-4">
                    {listings.map((listing: any) => (
                        <div key={listing.id} className="p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl hover:border-green-500 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-start">
                                <h3 className="font-semibold text-lg">{listing.title}</h3>
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">{listing.quantity}</span>
                            </div>
                            <p className="text-sm text-neutral-500 line-clamp-2 mt-1">{listing.description}</p>
                            <div className="mt-3 text-xs text-neutral-400 flex items-center gap-2">
                                <span>{listing.donor.name || "Anonymous Donor"}</span>
                                <span>•</span>
                                <span>{new Date(listing.createdAt).toLocaleTimeString()}</span>
                            </div>
                        </div>
                    ))}
                    {listings.length === 0 && <p className="text-center text-neutral-500 pt-10">No food listings available right now.</p>}
                </div>

                {/* Map View */}
                <div className="lg:col-span-2 h-[400px] lg:h-full rounded-xl overflow-hidden shadow-sm border border-neutral-200 dark:border-neutral-800 relative z-0">
                    <MapWrapper listings={listings} />
                </div>
            </div>
        </div>
    );
}
