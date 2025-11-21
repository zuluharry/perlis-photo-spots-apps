# Perlis Photo Spots 📸

A crowdsourced photography location discovery app for Perlis, Malaysia. Built with Next.js, Tailwind CSS, Leaflet, and Supabase.

## Features

-   **Interactive Map**: Browse photo spots on a map centered on Perlis.
-   **Photo Details**: Click markers to view photo previews and descriptions.
-   **WhatsApp Integration**: Submit new spots via WhatsApp (Location + Caption).
-   **Real-time Data**: Powered by Supabase.

## Tech Stack

-   **Frontend**: Next.js 14, Tailwind CSS, React Leaflet
-   **Backend**: Next.js API Routes, Supabase (PostgreSQL)
-   **Deployment**: Vercel (Recommended)

## Getting Started

1.  Clone the repository.
2.  Install dependencies: `npm install`
3.  Set up environment variables in `.env.local`:
    ```
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
    ```
4.  Run the development server: `npm run dev`

## Webhook Setup

The project includes a WhatsApp webhook at `/api/whatsapp`. Configure your Twilio sandbox to point to this endpoint (requires a public URL via ngrok or deployment).
