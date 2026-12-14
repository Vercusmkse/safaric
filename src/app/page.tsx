'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/safari/Hero';
import FreeAmenitiesSection from '@/components/safari/FreeAmenitiesSection';
import PackageSection from '@/components/safari/PackageSection';
import BigFiveShowcase from '@/components/safari/BigFiveShowcase';
import CategorizedGallery from '@/components/safari/CategorizedGallery';
import ServicesSection from '@/components/safari/ServicesSection';
import ImpactSection from '@/components/safari/ImpactSection';
import BookingModal from '@/components/booking/BookingModal';
import StickyBookingBar from '@/components/booking/StickyBookingBar';
import { DiurnalTimeline } from '@/components/safari/DiurnalTimeline';
import { ScrollProgress, Reveal } from '@/components/ui/MotionPrimitives';
import { PARTNER_LODGES } from '@/data/packages';
import { SafariPackage } from '@/types/safari';
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, ExternalLink } from 'lucide-react';

export default function HomePage() {
    const [modalOpen, setModalOpen] = useState(false);
    const [activePackageId, setActivePackageId] = useState<string | undefined>();
    const [activeDate, setActiveDate] = useState<string | undefined>();
    const [activeAdults, setActiveAdults] = useState<number>(2);

    const handleHeroQuickBook = (pkgId: string, date: string, adults: number) => {
        setActivePackageId(pkgId);
        setActiveDate(date);
        setActiveAdults(adults);
        setModalOpen(true);
    };

    const handleSelectPackage = (pkg: SafariPackage) => {
        setActivePackageId(pkg.id);
        setModalOpen(true);
    };

    const handleStickyBarBook = (pkgId: string, adults: number) => {
        setActivePackageId(pkgId);
        setActiveAdults(adults);
        setModalOpen(true);
    };

    return (
        <main className="min-h-screen flex flex-col bg-[#122216] text-stone-100">
            {/* Top Architectural Scroll Progress */}
            <ScrollProgress />

            {/* Global Editorial Navigation */}
            <Navbar onOpenBooking={() => setModalOpen(true)} />

            {/* Floating Bottom Quick-Reserve Dock */}
            <StickyBookingBar onOpenBookingModal={handleStickyBarBook} />

            {/* Full-Bleed Asymmetric Hero */}
            <Hero onQuickBook={handleHeroQuickBook} />

            {/* Standard Onboard Field Provisions */}
            <FreeAmenitiesSection />

            {/* Curated Expeditions & Pricing Grid */}
            <PackageSection onSelectPackage={handleSelectPackage} />

            {/* Flagship Big Five Expandable Accordion & Field Dossiers */}
            <BigFiveShowcase />

            {/* Categorized Field Photo Archive & Darkroom Lightbox */}
            <CategorizedGallery />

            {/* Interactive Solar-Arc Diurnal Timeline */}
            <DiurnalTimeline />

            {/* Ground Operations & Logistics Matrix */}
            <ServicesSection onInquire={() => setModalOpen(true)} />

            {/* Conservation & Community Impact */}
            <ImpactSection />

            {/* Direct Operations Desk */}
            <section id="contact" className="py-24 bg-[#F7F4EC] border-t border-[#241D17]/10 text-[#241D17]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                        {/* Left Operations Directory */}
                        <Reveal className="lg:col-span-6 flex flex-col justify-between space-y-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#9A7125]">
                                    <span className="w-6 h-[1px] bg-[#C2933D]" />
                                    <span>Direct Operations Desk</span>
                                </div>
                                <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#122216] leading-[1.06]">
                                    Plan Directly With Our Kruger Team
                                </h2>
                                <p className="text-sm text-[#5C5349] font-light leading-relaxed max-w-lg">
                                    Speak straight to our Hazyview dispatchers for live vehicle availability, gate logistics, partner lodge pairings, and custom itineraries.
                                </p>
                            </div>

                            <div className="border-t border-[#241D17]/15 divide-y divide-[#241D17]/15">
                                <a
                                    href="https://wa.me/27836213226?text=Hello%20SAFARIC!%20I%20would%20like%20to%20inquire%20about%20a%20Kruger%20safari."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between py-4 hover:pl-2 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <MessageCircle className="w-4 h-4 text-[#9A7125]" />
                                        <div>
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5349]">
                                                WhatsApp Direct Desk
                                            </span>
                                            <span className="text-sm font-semibold text-[#122216]">
                                                +27 83 621 3226
                                            </span>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-[#5C5349] group-hover:text-[#9A7125] transition-colors" />
                                </a>

                                <a
                                    href="tel:+27836213226"
                                    className="group flex items-center justify-between py-4 hover:pl-2 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <Phone className="w-4 h-4 text-[#9A7125]" />
                                        <div>
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5349]">
                                                Reservations Line
                                            </span>
                                            <span className="text-sm font-semibold text-[#122216]">
                                                +27 83 621 3226
                                            </span>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-[#5C5349] group-hover:text-[#9A7125] transition-colors" />
                                </a>

                                <a
                                    href="mailto:reservations@safarictours.com"
                                    className="group flex items-center justify-between py-4 hover:pl-2 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <Mail className="w-4 h-4 text-[#9A7125]" />
                                        <div>
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5349]">
                                                Email Operations
                                            </span>
                                            <span className="text-sm font-semibold text-[#122216]">
                                                reservations@safarictours.com
                                            </span>
                                        </div>
                                    </div>
                                    <ArrowUpRight className="w-4 h-4 text-[#5C5349] group-hover:text-[#9A7125] transition-colors" />
                                </a>

                                <div className="flex items-center gap-4 py-4">
                                    <MapPin className="w-4 h-4 text-[#9A7125] flex-shrink-0" />
                                    <div>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C5349]">
                                            Operational Hub
                                        </span>
                                        <span className="text-sm font-semibold text-[#122216]">
                                            Kruger National Park &amp; Hazyview, Mpumalanga
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </Reveal>

                        {/* Right Architectural Direct Booking Card */}
                        <Reveal delayMs={100} className="lg:col-span-6">
                            <div className="h-full bg-[#122216] text-white p-8 sm:p-12 border border-[#C2933D]/40 flex flex-col justify-between gap-10 safari-grain">
                                <div className="space-y-4">
                                    <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#DEAE59] block">
                                        Zero Agency Markups
                                    </span>
                                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight">
                                        Book Directly With Registered South African Guides
                                    </h3>
                                    <p className="text-sm text-stone-300 font-light leading-relaxed">
                                        Reserving directly with SAFARIC guarantees strict 6-guest vehicle caps, transparent 2026/2027 SANParks gate fees, complimentary field optics, and a 20% deposit hold with Paystack protection.
                                    </p>
                                </div>

                                <div className="space-y-4 pt-6 border-t border-white/10">
                                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                                        <div>
                                            <span className="block text-stone-400 text-[10px] uppercase tracking-wider">
                                                Deposit Policy
                                            </span>
                                            <span className="text-[#EAD5A8] mt-0.5 block">
                                                20% Hold · 80% Arrival
                                            </span>
                                        </div>
                                        <div>
                                            <span className="block text-stone-400 text-[10px] uppercase tracking-wider">
                                                Accreditation
                                            </span>
                                            <span className="text-[#EAD5A8] mt-0.5 block">
                                                Tourism Act No. 3
                                            </span>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setModalOpen(true)}
                                        className="group w-full bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-bold py-4 px-6 text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        <span>Launch Reservation Engine</span>
                                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </button>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* Architectural Multi-Column Footer */}
            <footer className="bg-[#0B160E] text-stone-400 border-t border-[#C2933D]/25 pt-16 pb-24 md:pb-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
                        {/* Brand Column */}
                        <div className="md:col-span-5 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#C2933D]/50 bg-white flex-shrink-0">
                                    <Image
                                        src="/logoo.jpg"
                                        alt="SAFARIC Logo"
                                        width={40}
                                        height={40}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <span className="font-serif text-2xl tracking-[0.2em] text-white block leading-none">
                                        SAFARIC
                                    </span>
                                    <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#DEAE59] mt-1 block">
                                        Nature Connects Us
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
                                Registered South African safari operator conducting small-group open 4x4 game drives, private photography charters, and Hazyview lodge packages across Kruger National Park.
                            </p>
                        </div>

                        {/* Navigation Column */}
                        <div className="md:col-span-3 space-y-3">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#DEAE59]">
                                Navigation
                            </span>
                            <ul className="space-y-2 text-xs">
                                {[
                                    { label: 'Expeditions & Pricing', href: '/#safaris' },
                                    { label: 'The Big Five Dossiers', href: '/#big-five' },
                                    { label: 'Field Photo Archive', href: '/#gallery' },
                                    { label: 'Ground Services', href: '/#services' },
                                    { label: 'Conservation Impact', href: '/#impact' },
                                ].map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="hover:text-[#EAD5A8] transition-colors"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Partner Lodges Column */}
                        <div className="md:col-span-4 space-y-3">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#DEAE59]">
                                Hazyview Partner Estates
                            </span>
                            <ul className="space-y-3 text-xs">
                                {Object.values(PARTNER_LODGES).map((lodge) => (
                                    <li key={lodge.id}>
                                        <a
                                            href={lodge.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group inline-flex items-center gap-1.5 text-stone-200 hover:text-[#EAD5A8] transition-colors font-medium"
                                        >
                                            <span>{lodge.name}</span>
                                            <ExternalLink className="w-3 h-3 text-[#C2933D]" />
                                        </a>
                                        <span className="block text-[11px] text-stone-500 mt-0.5">
                                            {lodge.location} · {lodge.gateProximity}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-stone-500">
                        <p>
                            &copy; 2026 SAFARIC Tours. Registered South African Tour Operator under the Tourism Act.
                        </p>
                        <p className="tracking-[0.2em] uppercase text-[#C2933D]/80">
                            People · Wildlife · Conservation
                        </p>
                    </div>
                </div>
            </footer>

            {/* Reservation Engine Modal */}
            <BookingModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                defaultPackageId={activePackageId}
                defaultDate={activeDate}
                defaultAdults={activeAdults}
            />
        </main>
    );
}