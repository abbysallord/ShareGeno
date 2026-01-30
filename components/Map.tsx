"use client"

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css'
import "leaflet-defaulticon-compatibility"
import Link from 'next/link'

interface Listing {
    id: string
    title: string
    description?: string | null
    lat: number
    lng: number
    quantity: string
    donor: { name: string | null }
}

export default function CommonMap({ listings }: { listings: Listing[] }) {
    // Default center (Bangalore approx) if no listings, else center on first listing
    const center = listings.length > 0 ? [listings[0].lat, listings[0].lng] : [12.9716, 77.5946];

    return (
        <MapContainer center={[center[0], center[1]] as any} zoom={13} scrollWheelZoom={false} className="h-full w-full rounded-xl z-0">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {listings.map((listing) => (
                <Marker key={listing.id} position={[listing.lat, listing.lng]}>
                    <Popup>
                        <div className="min-w-[150px]">
                            <h3 className="font-bold">{listing.title}</h3>
                            <p className="text-sm text-gray-600">{listing.quantity} • {listing.donor.name}</p>

                            <form action={async () => {
                                // "use server"; // Cannot import server action directly in client component easily without prop drilling or separate component
                                // For MVP, we'll use a hidden form or just trigger a route. 
                                // Actually, better to make a small client component wrapper for the button if needed, but for now let's just use a simple form submission for demo if possible, or bind it.
                                // Since this is a client component ('use client'), we need to pass the action or import it if Next.js allows. 
                                // Next.js allows importing server actions in client components.
                            }}>
                                <ClaimButton listingId={listing.id} />
                            </form>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}

import { claimFoodListing } from '@/lib/actions/delivery';

function ClaimButton({ listingId }: { listingId: string }) {
    return (
        <button
            onClick={async () => {
                if (confirm("Are you sure you want to claim this donation?")) {
                    await claimFoodListing(listingId);
                    alert("Claimed successfully!");
                }
            }}
            className="w-full mt-2 bg-green-600 text-white text-xs py-1 px-2 rounded hover:bg-green-700 transition"
        >
            Claim Donation
        </button>
    )
}
