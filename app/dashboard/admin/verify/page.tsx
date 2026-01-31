import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { verifyUser } from "@/lib/actions/admin";
import { Button } from "@/components/ui/stateful-button";
import { redirect } from "next/navigation";

export default async function AdminVerifyPage() {
    const session = await auth();
    if (session?.user.role !== 'ADMIN') redirect('/dashboard');

    // MOCK DATA FOR DEMO (Database Disabled)
    const pendingNGOs = [
        {
            id: 'mock-ngo-1',
            name: 'Helping Hands Foundation',
            email: 'contact@helpinghands.org',
            ngoProfile: {
                organizationName: 'Helping Hands Foundation',
                licenseNumber: 'NGO-LIC-2024-001',
                address: '42 Charity Lane, Bangalore'
            }
        }
    ];

    const pendingVolunteers = [
        {
            id: 'mock-vol-1',
            name: 'John Doe',
            email: 'john.doe@example.com',
            volunteerProfile: {
                vehicleType: 'Bike',
                govIdLink: '#'
            }
        }
    ];

    return (
        <div className="space-y-8">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100">Admin Dashboard</h1>
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Verification Requests</h2>

            {/* NGOs */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">Pending NGOs ({pendingNGOs.length})</h2>
                {pendingNGOs.length === 0 && <p className="text-neutral-500">No pending NGO requests.</p>}
                <div className="grid gap-4 md:grid-cols-2">
                    {pendingNGOs.map(user => (
                        <div key={user.id} className="p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-3">
                            <div className="flex justify-between">
                                <div>
                                    <h3 className="font-bold text-lg">{user.ngoProfile?.organizationName || user.name}</h3>
                                    <p className="text-sm text-neutral-500">{user.email}</p>
                                </div>
                                <div className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded h-fit">PENDING</div>
                            </div>

                            <div className="text-sm space-y-1">
                                <p><strong>License:</strong> {user.ngoProfile?.licenseNumber}</p>
                                <p><strong>Address:</strong> {user.ngoProfile?.address}</p>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <form action={async () => {
                                    "use server";
                                    await verifyUser(user.id, 'NGO', 'VERIFIED');
                                }}>
                                    <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm">Approve</button>
                                </form>
                                <form action={async () => {
                                    "use server";
                                    await verifyUser(user.id, 'NGO', 'REJECTED');
                                }}>
                                    <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 text-sm">Reject</button>
                                </form>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Volunteers */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">Pending Volunteers ({pendingVolunteers.length})</h2>
                {pendingVolunteers.length === 0 && <p className="text-neutral-500">No pending volunteer requests.</p>}
                <div className="grid gap-4 md:grid-cols-2">
                    {pendingVolunteers.map(user => (
                        <div key={user.id} className="p-6 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-3">
                            <div className="flex justify-between">
                                <div>
                                    <h3 className="font-bold text-lg">{user.name}</h3>
                                    <p className="text-sm text-neutral-500">{user.email}</p>
                                </div>
                                <div className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded h-fit">PENDING</div>
                            </div>

                            <div className="text-sm space-y-1">
                                <p><strong>Vehicle:</strong> {user.volunteerProfile?.vehicleType}</p>
                                {user.volunteerProfile?.govIdLink && (
                                    <a href={user.volunteerProfile.govIdLink} target="_blank" className="text-blue-600 hover:underline">View ID Proof</a>
                                )}
                            </div>

                            <div className="flex gap-2 pt-2">
                                <form action={async () => {
                                    "use server";
                                    await verifyUser(user.id, 'VOLUNTEER', 'VERIFIED');
                                }}>
                                    <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 text-sm">Approve</button>
                                </form>
                                <form action={async () => {
                                    "use server";
                                    await verifyUser(user.id, 'VOLUNTEER', 'REJECTED');
                                }}>
                                    <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 text-sm">Reject</button>
                                </form>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
