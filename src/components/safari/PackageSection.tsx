'use client';

import React, { useState, useMemo } from 'react';
import { SafariPackage } from '@/types/safari';
import { SAFARI_PACKAGES } from '@/data/packages';
import { useCurrency } from '@/context/CurrencyContext';
import {
    Clock,
    MapPin,
    ArrowUpRight,
    Users,
    Check,
    ChevronDown,
    ChevronUp,
    ShieldCheck,
} from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface PackageSectionProps {
    readonly onSelectPackage: (pkg: SafariPackage) => void;
}

const CATEGORY_TABS = [
    { id: 'all', label: 'All Expeditions' },
    { id: 'multiday', label: 'Multi-Day Lodges' },
    { id: 'day-drive', label: 'Full-Day Drives' },
    { id: 'photo', label: 'Photo Charters' },
    { id: 'transfer', label: 'Private Transfers' },
] as const;

export default function PackageSection({ onSelectPackage }: PackageSectionProps) {
    const { format } = useCurrency();
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [previewPartySize, setPreviewPartySize] = useState<number>(2);
    const [expandedItineraryId, setExpandedItineraryId] = useState<string | null>(null);

    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { all: SAFARI_PACKAGES.length };
        for (const pkg of SAFARI_PACKAGES) {
            counts[pkg.category] = (counts[pkg.category] || 0) + 1;
        }
        return counts;
    }, []);

    const filteredPackages = useMemo(() => {
        if (selectedCategory === 'all') return SAFARI_PACKAGES;
        return SAFARI_PACKAGES.filter((p) => p.category === selectedCategory);
    }, [selectedCategory]);

    return (
        <section id="safaris" className="py-24 bg-[#FDFBF7] text-[#241D17]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Section Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#241D17]/15">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#9A7125]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>2026 / 2027 Curated Departures</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#122216] leading-[1.04]">
                            Kruger Expeditions &amp; Charters
                        </h2>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <p className="text-sm text-[#5C5349] font-light leading-relaxed">
                            Anchored at our partner Hazyview estates—Hippo Hollow Country Estate and Perry&apos;s Bridge Hollow—with strict 6-guest vehicle caps and transparent SANParks conservation fee options.
                        </p>

                        {/* Interactive Party Size Price Previewer */}
                        <div className="flex items-center justify-between border border-[#241D17]/15 bg-[#F7F4EC] px-4 py-2.5">
                            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-[#1C3322]">
                                <Users className="w-3.5 h-3.5 text-[#9A7125]" />
                                <span>Estimate for Party</span>
                            </div>
                            <div className="flex items-center gap-1">
                                {[1, 2, 4, 6].map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => setPreviewPartySize(size)}
                                        className={`w-7 h-7 text-xs font-mono transition-colors cursor-pointer ${
                                            previewPartySize === size
                                                ? 'bg-[#122216] text-[#DEAE59] font-bold'
                                                : 'text-[#5C5349] hover:text-[#122216] hover:bg-white'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* Architectural Filter Rail */}
                <div className="flex items-center gap-2 sm:gap-6 overflow-x-auto no-scrollbar border-b border-[#241D17]/15 mb-12">
                    {CATEGORY_TABS.map((tab) => {
                        const isActive = selectedCategory === tab.id;
                        const count = categoryCounts[tab.id] || 0;
                        return (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setSelectedCategory(tab.id)}
                                className={`relative py-4 px-1 text-xs uppercase tracking-[0.16em] font-medium whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                                    isActive
                                        ? 'text-[#122216]'
                                        : 'text-[#5C5349] hover:text-[#122216]'
                                }`}
                            >
                                <span>{tab.label}</span>
                                <span
                                    className={`font-mono text-[10px] px-1.5 py-0.5 ${
                                        isActive
                                            ? 'bg-[#122216] text-[#DEAE59]'
                                            : 'bg-[#F7F4EC] text-[#5C5349]'
                                    }`}
                                >
                                    {count}
                                </span>
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C2933D]" />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Editorial Expedition Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPackages.map((pkg, idx) => {
                        const isItineraryOpen = expandedItineraryId === pkg.id;
                        const totalForParty = pkg.isVehicleRate
                            ? pkg.basePriceZAR
                            : pkg.basePriceZAR * previewPartySize;

                        return (
                            <Reveal key={pkg.id} delayMs={(idx % 3) * 70}>
                                <article className="card-rule-sweep group h-full bg-white border border-[#241D17]/15 hover:border-[#C2933D]/70 transition-all duration-500 flex flex-col hover:shadow-[0_20px_50px_rgba(18,34,22,0.08)]">
                                    {/* Framed Photography Header */}
                                    <div className="relative h-60 overflow-hidden bg-[#122216]">
                                        <img
                                            src={pkg.imageUrl}
                                            alt={pkg.title}
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#122216]/85 via-[#122216]/15 to-transparent" />

                                        {/* Top Classification Stamp */}
                                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                                            {pkg.badge && (
                                                <span className="bg-[#122216]/90 backdrop-blur-sm border border-[#C2933D]/50 text-[#EAD5A8] text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-1">
                                                    {pkg.badge}
                                                </span>
                                            )}
                                            {pkg.maxGuestsPerVehicle && (
                                                <span className="bg-white/95 text-[#122216] text-[10px] font-mono uppercase tracking-[0.12em] px-2 py-1 font-semibold ml-auto">
                                                    Max {pkg.maxGuestsPerVehicle} / 4x4
                                                </span>
                                            )}
                                        </div>

                                        {/* Bottom Duration Bar */}
                                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-stone-100">
                                            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase">
                                                <Clock className="w-3.5 h-3.5 text-[#DEAE59]" />
                                                {pkg.timing || pkg.duration}
                                            </span>
                                            {pkg.allInclusiveGateFees && (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#EAD5A8]">
                                                    <ShieldCheck className="w-3.5 h-3.5 text-[#DEAE59]" />
                                                    Gate Fees Incl.
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-6 sm:p-7 flex-1 flex flex-col">
                                        <div className="flex items-start gap-1.5 text-[11px] font-mono text-[#5C5349] mb-2">
                                            <MapPin className="w-3.5 h-3.5 text-[#C2933D] flex-shrink-0 mt-0.5" />
                                            <span className="line-clamp-1">{pkg.location}</span>
                                        </div>

                                        <h3 className="font-serif text-2xl font-medium text-[#122216] leading-snug mb-3 group-hover:text-[#1C3322] transition-colors">
                                            {pkg.title}
                                        </h3>

                                        <p className="text-xs sm:text-[13px] text-[#5C5349] font-light leading-relaxed mb-5">
                                            {pkg.description}
                                        </p>

                                        {/* Highlights Ledger */}
                                        <ul className="space-y-2 py-4 border-y border-[#241D17]/10 text-xs text-[#241D17] mb-5 flex-1">
                                            {pkg.highlights.map((h, i) => (
                                                <li key={i} className="flex items-start gap-2.5">
                                                    <Check className="w-3.5 h-3.5 text-[#9A7125] flex-shrink-0 mt-0.5" />
                                                    <span className="leading-snug">{h}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        {/* Expandable Day-by-Day Itinerary Drawer */}
                                        {pkg.itineraryDays && pkg.itineraryDays.length > 0 && (
                                            <div className="mb-5">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setExpandedItineraryId(isItineraryOpen ? null : pkg.id)
                                                    }
                                                    className="w-full flex items-center justify-between py-2 px-3 bg-[#F7F4EC] hover:bg-[#EAE3D2]/60 border border-[#241D17]/10 text-[11px] font-mono uppercase tracking-[0.16em] text-[#1C3322] transition-colors cursor-pointer"
                                                >
                                                    <span>Day-by-Day Itinerary ({pkg.itineraryDays.length} Days)</span>
                                                    {isItineraryOpen ? (
                                                        <ChevronUp className="w-3.5 h-3.5 text-[#9A7125]" />
                                                    ) : (
                                                        <ChevronDown className="w-3.5 h-3.5 text-[#9A7125]" />
                                                    )}
                                                </button>

                                                {isItineraryOpen && (
                                                    <div className="mt-2 p-3.5 bg-[#FDFBF7] border border-[#241D17]/10 space-y-3">
                                                        {pkg.itineraryDays.map((day) => (
                                                            <div key={day.day} className="border-l border-[#C2933D] pl-3">
                                                                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#9A7125]">
                                                                    Day 0{day.day}
                                                                </span>
                                                                <span className="block text-xs font-semibold text-[#122216]">
                                                                    {day.title}
                                                                </span>
                                                                <p className="text-[11px] text-[#5C5349] font-light leading-relaxed mt-0.5">
                                                                    {day.description}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Footer Pricing & Reserve Action */}
                                        <div className="pt-2 flex items-end justify-between gap-4">
                                            <div>
                                                {pkg.onRequest ? (
                                                    <>
                                                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C5349]">
                                                            Bespoke Route
                                                        </span>
                                                        <span className="font-serif text-xl font-semibold text-[#9A7125]">
                                                            Price on Request
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C5349]">
                                                            {pkg.isVehicleRate
                                                                ? 'Private Vehicle Rate'
                                                                : `${format(pkg.basePriceZAR)} pp · Est. ${previewPartySize} ${previewPartySize === 1 ? 'Guest' : 'Guests'}`}
                                                        </span>
                                                        <span className="font-serif text-2xl font-semibold text-[#122216]">
                                                            {format(totalForParty)}
                                                        </span>
                                                    </>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => onSelectPackage(pkg)}
                                                className="group/btn inline-flex items-center gap-2 bg-[#122216] hover:bg-[#C2933D] text-white hover:text-[#122216] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer whitespace-nowrap"
                                            >
                                                <span>{pkg.onRequest ? 'Inquire' : 'Reserve'}</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}