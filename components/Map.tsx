"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { useEffect, useState } from "react";
import { Spot } from "@/types";

import { supabase } from "@/lib/supabase";

// Fix for default marker icon in Leaflet with Next.js
const customIcon = new Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

export default function Map() {
    const [isMounted, setIsMounted] = useState(false);
    const [spots, setSpots] = useState<Spot[]>([]);

    useEffect(() => {
        setIsMounted(true);

        const fetchSpots = async () => {
            const { data, error } = await supabase
                .from('spots')
                .select('*');

            if (error) {
                console.error('Error fetching spots:', error);
            } else {
                setSpots(data || []);
            }
        };

        fetchSpots();
    }, []);

    if (!isMounted) {
        return <div className="w-full h-screen flex items-center justify-center bg-gray-100">Loading Map...</div>;
    }

    return (
        <MapContainer
            center={[6.4449, 100.2048]} // Center of Perlis
            zoom={11}
            style={{ height: "100vh", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {spots.map((spot) => (
                <Marker
                    key={spot.id}
                    position={[spot.latitude, spot.longitude]}
                    icon={customIcon}
                >
                    <Popup>
                        <div className="flex flex-col gap-2 min-w-[200px]">
                            <h3 className="font-bold text-lg">{spot.description || "Photo Spot"}</h3>
                            {spot.image_url && (
                                <img
                                    src={spot.image_url}
                                    alt="Spot"
                                    className="w-full h-32 object-cover rounded-md"
                                />
                            )}
                            <p className="text-xs text-gray-500">
                                Added on: {new Date(spot.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
