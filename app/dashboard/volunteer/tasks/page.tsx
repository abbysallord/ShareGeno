import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { acceptDeliveryTask } from "@/lib/actions/delivery";
import { IconMapPin, IconClock, IconPackage } from "@tabler/icons-react";
import { redirect } from "next/navigation";

export default async function VolunteerTasksPage() {
    const session = await auth();
    if (session?.user.role !== 'VOLUNTEER') redirect('/dashboard');

    // MOCK DATA FOR DEMO (Database Disabled)
    const tasks = [
        {
            id: 'task-1',
            status: 'PENDING',
            listing: {
                title: 'Surplus Rice & Curry',
                quantity: '5kg',
                address: '123 Main St, Indiranagar',
                expiryDate: new Date(Date.now() + 7200000).toISOString(),
                donor: { name: 'Local Restaurant' }
            }
        },
        {
            id: 'task-2',
            status: 'PENDING',
            listing: {
                title: 'Vegetable Box',
                quantity: '10kg',
                address: '45 Green Rd, Koramangala',
                expiryDate: new Date(Date.now() + 14400000).toISOString(),
                donor: { name: 'Fresh Mart' }
            }
        }
    ];

    return (
        <div className="space-y-6">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">Volunteer Dashboard</h1>
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">Available Delivery Tasks</h2>
            <p className="text-neutral-500">Help deliver food from Donors to NGOs nearby.</p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tasks.map((task: any) => (
                    <div key={task.id} className="bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 space-y-4 hover:shadow-md transition-all">
                        <div className="flex justify-between items-start">
                            <h3 className="font-bold text-lg">{task.listing.title}</h3>
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">{task.listing.quantity}</span>
                        </div>

                        <div className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                            <div className="flex items-center gap-2">
                                <IconMapPin className="h-4 w-4 text-green-600" />
                                <span className="truncate">From: {task.listing.address}</span>
                            </div>
                            {/* Ideally we show To: NGO Address, but listing doesn't store NGO address directly in this schema yet, we'd need to fetch claimer's profile or store it. For MVP, we'll clarify it's an NGO pickup. */}
                            <div className="flex items-center gap-2">
                                <IconClock className="h-4 w-4 text-orange-600" />
                                <span>Expires: {new Date(task.listing.expiryDate).toLocaleTimeString()}</span>
                            </div>
                        </div>

                        <form action={async () => {
                            "use server";
                            await acceptDeliveryTask(task.id);
                        }}>
                            <button className="w-full bg-black dark:bg-white dark:text-black text-white py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                                Accept Delivery
                            </button>
                        </form>
                    </div>
                ))}

                {tasks.length === 0 && (
                    <div className="col-span-full py-12 text-center text-neutral-500 bg-neutral-50 dark:bg-neutral-900/50 rounded-xl">
                        <IconPackage className="h-12 w-12 mx-auto mb-3 text-neutral-300" />
                        <p>No delivery tasks available nearby.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
