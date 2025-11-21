import dynamic from "next/dynamic";

// Dynamically import the Map component to avoid SSR issues with Leaflet
const Map = dynamic(() => import("@/components/Map"), {
    ssr: false,
    loading: () => <div className="w-full h-screen flex items-center justify-center bg-gray-100">Loading Map...</div>
});

export default function Home() {
    return (
        <main className="min-h-screen relative">
            <div className="absolute top-4 left-4 z-[1000] bg-white p-4 rounded-lg shadow-lg max-w-xs">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Perlis Photo Spots 📸</h1>
                <p className="text-sm text-gray-600">
                    Discover beautiful photography locations in Perlis. Click on markers to see photos.
                </p>
            </div>
            <Map />
        </main>
    );
}
