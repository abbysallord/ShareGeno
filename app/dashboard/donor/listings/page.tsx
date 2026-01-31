import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { IconClock, IconMapPin } from "@tabler/icons-react";

export default async function MyListingsPage() {
    const session = await auth();
    if (!session || !session.user) return null;

    // MOCK DATA FOR DEMO (Database Disabled)
    const listings = [
        {
            id: 'list-1',
            title: 'Rice & Curry',
            description: 'Surplus food from event',
            quantity: '10kg',
            foodType: 'Veg',
            expiryDate: new Date(Date.now() + 86400000).toISOString(),
            status: 'AVAILABLE',
            address: '123 Event Hall',
            imageUrl: null,
            createdAt: new Date().toISOString()
        },
        {
            id: 'list-2',
            title: 'Sandwich Platter',
            description: 'Unopened sandwiches',
            quantity: '15 units',
            foodType: 'Non-Veg',
            expiryDate: new Date(Date.now() + 43200000).toISOString(),
            status: 'CLAIMED',
            address: 'Corporate Office, Block A',
            imageUrl: null,
            createdAt: new Date(Date.now() - 3600000).toISOString()
        }
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case "AVAILABLE": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
            case "CLAIMED": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
            case "PICKED_UP": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
            default: return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
        }
    };

    return (
        <div className="space-y-6">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">Donor Dashboard</h1>
            </div>
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">My Listings</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {listings.map((listing) => (
                    <div key={listing.id} className="group relative bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                        <div className="relative h-48 w-full bg-neutral-100 dark:bg-neutral-900">
                            {listing.imageUrl ? (
                                <Image src={listing.imageUrl} alt={listing.title} fill className="object-cover" />
                            ) : (
                                <div className="flex items-center justify-center h-full text-neutral-400">No Image</div>
                            )}
                            <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(listing.status)}`}>
                                {listing.status}
                            </div>
                        </div>

                        <div className="p-4 space-y-3">
                            <h3 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">{listing.title}</h3>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 line-clamp-2">{listing.description}</p>

                            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                                <IconClock className="h-4 w-4" />
                                <span>Expires: {new Date(listing.expiryDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-300">
                                <IconMapPin className="h-4 w-4" />
                                <span className="truncate">{listing.address}</span>
                            </div>

                            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-center text-sm">
                                <span className="font-semibold">{listing.quantity}</span>
                                <span className="text-neutral-400">{listing.foodType}</span>
                            </div>
                        </div>
                    </div>
                ))}

                {listings.length === 0 && (
                    <div className="col-span-full py-12 text-center text-neutral-500">
                        You haven't posted any food listings yet.
                    </div>
                )}
            </div>
        </div>
    );
}
