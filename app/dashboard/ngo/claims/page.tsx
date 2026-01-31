"use client";
import React, { useState } from "react";
import { IconTruck, IconCheck, IconClock, IconReceipt, IconDownload } from "@tabler/icons-react";
import { DigitalReceiptModal } from "@/components/DigitalReceiptModal";

export default function NGOClaimsPage() {
    const [selectedReceipt, setSelectedReceipt] = useState<any | null>(null);
    const [isReceiptOpen, setIsReceiptOpen] = useState(false);

    // MOCK DATA FOR DEMO
    const claims = [
        {
            id: 'claim-1',
            title: 'Surplus Sandwiches',
            quantity: '30 units',
            status: 'AVAILABLE',
            address: '123 Bakery St, Bangalore',
            expiryDate: new Date(Date.now() + 86400000).toISOString(),
            updatedAt: new Date().toISOString(),
            donor: { name: 'City Bakery' },
            deliveryTask: {
                status: 'ASSIGNED',
                volunteer: { name: 'John Volunteer' }
            }
        },
        {
            id: 'claim-2',
            title: 'Rice Bags',
            quantity: '50kg',
            status: 'DELIVERED', // Only DELIVERED items can have receipts
            address: 'Community Center, Indiranagar',
            expiryDate: new Date(Date.now() - 3600000).toISOString(),
            updatedAt: new Date().toISOString(),
            donor: { name: 'Food Bank' },
            deliveryTask: {
                status: 'COMPLETED',
                volunteer: { name: 'Jane Volunteer' }
            }
        }
    ];

    const handleOpenReceipt = (claim: any) => {
        const receiptData = {
            id: claim.id.split('-')[1].toUpperCase() + 'X92',
            date: new Date(claim.updatedAt).toLocaleDateString(),
            time: new Date(claim.updatedAt).toLocaleTimeString(),
            volunteerName: claim.deliveryTask?.volunteer?.name || "Unassigned",
            foodQuantity: claim.quantity,
            itemTitle: claim.title
        };
        setSelectedReceipt(receiptData);
        setIsReceiptOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-10">NGO Dashboard</h1>
            </div>
            <h2 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100">My Claimed Confirmations</h2>

            {claims.length === 0 ? (
                <div className="text-center py-20 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                    <p className="text-neutral-500">You haven't claimed any food donations yet.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {claims.map((claim: any) => (
                        <div key={claim.id} className="bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-xl">{claim.title}</h3>
                                    <p className="text-sm text-neutral-500">Donor: {claim.donor.name} • {claim.quantity}</p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold 
                            ${claim.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                                    {claim.status}
                                </div>
                            </div>

                            <div className="h-px bg-neutral-100 dark:bg-neutral-800 w-full" />

                            <div className="flex flex-col md:flex-row gap-8 text-sm">
                                <div className="space-y-1">
                                    <p className="font-semibold text-neutral-700 dark:text-neutral-300">Pickup Details</p>
                                    <p className="text-neutral-500">{claim.address}</p>
                                    <p className="text-neutral-500">Expires: {new Date(claim.expiryDate).toLocaleTimeString()}</p>
                                </div>

                                <div className="space-y-1">
                                    <p className="font-semibold text-neutral-700 dark:text-neutral-300">Delivery Status</p>
                                    {claim.deliveryTask ? (
                                        <>
                                            <div className="flex items-center gap-2">
                                                <div className={`h-2 w-2 rounded-full ${claim.deliveryTask.status === 'COMPLETED' ? 'bg-green-500' :
                                                    claim.deliveryTask.status === 'IN_PROGRESS' ? 'bg-blue-500 animate-pulse' :
                                                        'bg-yellow-500'
                                                    }`} />
                                                <span>{claim.deliveryTask.status.replace('_', ' ')}</span>
                                            </div>
                                            {claim.deliveryTask.volunteer && (
                                                <p className="text-neutral-500">Volunteer: {claim.deliveryTask.volunteer.name}</p>
                                            )}
                                        </>
                                    ) : (
                                        <p className="text-neutral-400">No delivery task created.</p>
                                    )}
                                </div>
                            </div>

                            {/* Receipt Action */}
                            {claim.status === 'DELIVERED' && (
                                <div className="pt-2 flex justify-end">
                                    <button
                                        onClick={() => handleOpenReceipt(claim)}
                                        className="text-sm bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-900 dark:hover:bg-neutral-800 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                                    >
                                        <IconReceipt className="h-4 w-4" /> View Digital Receipt
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {selectedReceipt && (
                <DigitalReceiptModal
                    isOpen={isReceiptOpen}
                    onClose={() => setIsReceiptOpen(false)}
                    data={selectedReceipt}
                />
            )}
        </div>
    );
}
