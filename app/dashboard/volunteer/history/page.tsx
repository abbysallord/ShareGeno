import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateDeliveryStatus } from "@/lib/actions/delivery";
import { IconCheck, IconTruck } from "@tabler/icons-react";

export default async function VolunteerHistoryPage() {
    const session = await auth();
    if (!session) return null;

    // MOCK DATA FOR DEMO (Database Disabled)
    const myTasks = [
        {
            id: 'hist-1',
            status: 'COMPLETED',
            volunteerId: session.user.id,
            listing: {
                title: 'Surplus Bread',
                address: '123 Bakery St',
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                updatedAt: new Date(Date.now() - 82800000).toISOString()
            }
        },
        {
            id: 'active-1',
            status: 'IN_PROGRESS',
            volunteerId: session.user.id,
            listing: {
                title: 'Vegetable Box',
                address: '45 Green Rd',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            }
        }
    ];

    const activeTasks = myTasks.filter((t: any) => t.status !== 'COMPLETED');
    const pastTasks = myTasks.filter((t: any) => t.status === 'COMPLETED');

    return (
        <div className="space-y-8">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">Volunteer Dashboard</h1>
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">My Deliveries</h2>

            {/* Active Tasks */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    Active Deliveries
                </h2>

                {activeTasks.length === 0 ? (
                    <p className="text-neutral-500">No active deliveries.</p>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2">
                        {activeTasks.map((task: any) => (
                            <div key={task.id} className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 p-5 rounded-xl space-y-4">
                                <div>
                                    <h3 className="font-bold text-lg">{task.listing.title}</h3>
                                    <p className="text-sm opacity-75">{task.listing.address}</p>
                                </div>

                                <div className="flex gap-2">
                                    {task.status === 'ASSIGNED' && (
                                        <form action={async () => {
                                            "use server";
                                            await updateDeliveryStatus(task.id, 'IN_PROGRESS');
                                        }} className="flex-1">
                                            <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                                                <IconTruck className="h-4 w-4" /> Start Pickup
                                            </button>
                                        </form>
                                    )}

                                    {task.status === 'IN_PROGRESS' && (
                                        <form action={async () => {
                                            "use server";
                                            await updateDeliveryStatus(task.id, 'COMPLETED');
                                        }} className="flex-1">
                                            <button className="w-full bg-green-600 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2">
                                                <IconCheck className="h-4 w-4" /> Complete Delivery
                                            </button>
                                        </form>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* History */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold border-b pb-2">Completed History</h2>
                <div className="space-y-2">
                    {pastTasks.map((task: any) => (
                        <div key={task.id} className="flex justify-between items-center p-4 bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-lg">
                            <div>
                                <p className="font-medium">{task.listing.title}</p>
                                <p className="text-xs text-neutral-500">{new Date(task.listing.updatedAt).toLocaleDateString()}</p>
                            </div>
                            <div className="bg-neutral-100 text-neutral-600 px-3 py-1 rounded text-xs font-bold">DELIVERED</div>
                        </div>
                    ))}
                    {pastTasks.length === 0 && <p className="text-neutral-500">No past deliveries found.</p>}
                </div>
            </section>
        </div>
    );
}
