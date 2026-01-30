import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";

// Dynamically import Map to avoid SSR window error
const Map = dynamic(() => import("@/components/Map"), { ssr: false, loading: () => <div className="h-full w-full bg-gray-100 animate-pulse rounded-xl flex items-center justify-center">Loading Map...</div> });

export default async function NGOFeedPage() {
    const session = await auth();
    if (!session || session.user.role !== 'NGO') redirect('/dashboard');

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { ngoProfile: true }
    });

    if (!user?.ngoProfile || user.ngoProfile.verificationStatus !== 'VERIFIED') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
                <div className="h-24 w-24 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-4xl">
                    !
                </div>
                <h1 className="text-2xl font-bold">Verification Pending</h1>
                <p className="max-w-md text-neutral-500">
                    Your NGO account is currently under review by our administrators.
                    You will receive access to the food feed once verified.
                </p>
                <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-sm text-neutral-600">
                    Status: <span className="font-bold text-yellow-600">PENDING APPROVAL</span>
                </div>
            </div>
        )
    }

    const listings = await prisma.foodListing.findMany({
        where: { status: "AVAILABLE" },
        include: { donor: { select: { name: true } } },
        orderBy: { createdAt: "desc" }
    });

    return (
        <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex justify-between items-center shrink-0">
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">Live Food Feed</h1>
                <div className="text-sm text-neutral-500">{listings.length} listings near you</div>
            </div>

            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
                {/* List View */}
                <div className="space-y-4 overflow-y-auto pr-2 pb-4">
                    {listings.map(listing => (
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
                    <Map listings={listings} />
                </div>
            </div>
        </div>
    );
}
