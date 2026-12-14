import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { CurrencyProvider } from '@/context/CurrencyContext';
import './globals.css';

const cormorant = Cormorant_Garamond({
    subsets: ['latin'],
    variable: '--font-cormorant',
    weight: ['300', '400', '500', '600', '700'],
    style: ['normal', 'italic'],
    display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
    subsets: ['latin'],
    variable: '--font-jakarta',
    weight: ['300', '400', '500', '600', '700'],
    display: 'swap',
});

export const viewport: Viewport = {
    themeColor: '#122216',
    width: 'device-width',
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL('https://www.safarictours.com'),
    title: {
        default: 'SAFARIC | Bespoke Kruger National Park Safaris & Private 4x4 Expeditions',
        template: '%s | SAFARIC Kruger Safaris',
    },
    description:
        'Official guided open 4x4 safaris in Kruger National Park. Multi-day lodge packages, private photography charters, full-day game drives, and Panorama Route tours led by Tourism Act registered nature guides.',
    keywords: [
        'Kruger National Park Safaris',
        'Hazyview Safari Packages',
        'Hippo Hollow Kruger Safari',
        'Perrys Bridge Hollow Safari',
        'Private 4x4 Safari Kruger',
        'Wildlife Photography Charter Kruger',
        'Panorama Route Tour Blyde River',
        'Tourism Act Nature Guides South Africa',
    ],
    icons: {
        icon: '/logoo.jpg',
        shortcut: '/logoo.jpg',
        apple: '/logoo.jpg',
    },
    openGraph: {
        type: 'website',
        locale: 'en_ZA',
        url: 'https://www.safarictours.com',
        siteName: 'SAFARIC',
        title: 'SAFARIC | Bespoke Kruger National Park Safaris & Private 4x4 Expeditions',
        description:
            'Book authentic guided Kruger open 4x4 safaris directly with registered South African nature guides. Strict 6-guest vehicle caps, complimentary optics, blankets, ponchos, and spring water.',
        images: [
            {
                url: '/The-Big-Five-header.jpg',
                width: 1200,
                height: 630,
                alt: 'Kruger National Park Wildlife Safari - SAFARIC',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'SAFARIC | Bespoke Kruger National Park Safaris',
        description:
            'Direct open 4x4 Kruger safaris, boutique lodge packages, and Panorama Route tours.',
        images: ['/The-Big-Five-header.jpg'],
    },
    robots: {
        index: true,
        follow: true,
    },
};

const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'TravelAgency',
            '@id': 'https://www.safarictours.com/#organization',
            name: 'SAFARIC',
            url: 'https://www.safarictours.com',
            logo: 'https://www.safarictours.com/logoo.jpg',
            image: 'https://www.safarictours.com/The-Big-Five-header.jpg',
            description:
                'Authentic Kruger National Park open 4x4 safari drives, boutique lodge packages, and transfers led by Tourism Act registered nature guides.',
            telephone: '+27836213226',
            email: 'reservations@safarictours.com',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Hazyview & Kruger National Park',
                addressRegion: 'Mpumalanga',
                addressCountry: 'ZA',
            },
            priceRange: 'R1650 - R35900',
            currenciesAccepted: 'ZAR, USD, EUR, GBP',
            paymentAccepted: 'Credit Card, Debit Card, Apple Pay, Instant EFT',
        },
        {
            '@type': 'TouristTrip',
            '@id': 'https://www.safarictours.com/#trips',
            name: 'Guided Kruger National Park Open 4x4 Safaris',
            description:
                'Full-day open safari vehicle game drives, multi-day Hazyview lodge packages, and specialist wildlife photography charters in Kruger National Park.',
            provider: {
                '@id': 'https://www.safarictours.com/#organization',
            },
            offers: [
                {
                    '@type': 'Offer',
                    name: 'Full Day Guided Kruger Safari',
                    price: '1650',
                    priceCurrency: 'ZAR',
                    availability: 'https://schema.org/InStock',
                },
                {
                    '@type': 'Offer',
                    name: 'Specialist Wildlife Photography Charter',
                    price: '6500',
                    priceCurrency: 'ZAR',
                    availability: 'https://schema.org/InStock',
                },
                {
                    '@type': 'Offer',
                    name: '4-Day Classic Kruger & Panorama Route',
                    price: '26900',
                    priceCurrency: 'ZAR',
                    availability: 'https://schema.org/InStock',
                },
            ],
        },
    ],
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
        <head>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
        </head>
        <body className="font-sans bg-[#FDFBF7] text-[#241D17] antialiased selection:bg-[#C2933D] selection:text-[#122216]">
        <CurrencyProvider>
            {children}
        </CurrencyProvider>
        </body>
        </html>
    );
}