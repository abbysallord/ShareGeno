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
                            <Link href={`#`} className="text-blue-600 text-xs hover:underline mt-1 block">
                                Claim Request
                            </Link>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    )
}
