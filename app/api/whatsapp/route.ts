import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        // Twilio sends data as FormData usually, but we'll support JSON too for testing
        const contentType = request.headers.get('content-type') || '';
        let latitude: string | null = null;
        let longitude: string | null = null;
        let bodyText: string | null = null;

        if (contentType.includes('application/json')) {
            const json = await request.json();
            latitude = json.Latitude;
            longitude = json.Longitude;
            bodyText = json.Body;
        } else {
            const formData = await request.formData();
            latitude = formData.get('Latitude') as string;
            longitude = formData.get('Longitude') as string;
            bodyText = formData.get('Body') as string;
        }

        if (latitude && longitude) {
            const { error } = await supabase
                .from('spots')
                .insert({
                    latitude: parseFloat(latitude),
                    longitude: parseFloat(longitude),
                    description: bodyText || 'New spot via WhatsApp',
                    image_url: 'https://placehold.co/600x400?text=WhatsApp+Image', // Dummy image for now
                });

            if (error) {
                console.error('Supabase error:', error);
                return NextResponse.json({ error: error.message }, { status: 500 });
            }

            return NextResponse.json({ message: 'Spot saved successfully' }, { status: 200 });
        } else {
            return NextResponse.json({ message: 'No location data found' }, { status: 200 });
        }
    } catch (error) {
        console.error('Webhook error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
