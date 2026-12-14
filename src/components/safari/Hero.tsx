'use client';

import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Calendar, Users, Compass } from 'lucide-react';
import { SAFARI_PACKAGES } from '@/data/packages';
import { useCurrency } from '@/context/CurrencyContext';

interface HeroProps {
    readonly onQuickBook: (packageId: string, date: string, adults: number) => void;
}

const BACKGROUND_SLIDES: { src: string; alt: string; location: string; caption: string }[] = [
    {
        src: '/The-Big-Five-header.jpg',
        alt: 'The Big Five in Kruger National Park',
        location: '24°59′S 31°35′E — Southern Kruger',
        caption: 'Big Five Tracking Corridors',
    },
    {
        src: '/elephent.webp',
        alt: 'Wild elephant in Kruger savanna',
        location: 'Sabie River Sector',
        caption: 'Riparian Elephant Herds',
    },
    {
        src: '/lion-cubs2.jpg',
        alt: 'Lion cubs in the wild',
        location: 'Satara Sweetveld Plains',
        caption: 'First-Light Pride Encounters',
    },
    {
        src: '/unnamed.webp',
        alt: 'Scenic safari landscape',
        location: 'Mpumalanga Lowveld',
        caption: 'Open 4x4 Expedition Trails',
    },
    {
        src: '/leopard-3.jpg',
        alt: 'African leopard resting on a branch',
        location: 'Lower Sabie Riverine Forest',
        caption: 'Elusive Leopard Territory',
    },
    {
        src: '/jaraph.webp',
        alt: 'Giraffe in the African bush',
        location: 'Phabeni Woodland Loop',
        caption: 'Acacia Savanna Traverse',
    },
    {
        src: '/bird.webp',
        alt: 'Safari birdlife Kruger',
        location: 'Crocodile & Sabie Waterways',
        caption: '500+ Documented Avian Species',
    },
];

export default function Hero({ onQuickBook }: HeroProps) {
    const { format } = useCurrency();
    const [selectedPkgId, setSelectedPkgId] = useState(SAFARI_PACKAGES[0]?.id || 'pkg-4day-classic-hh');
    const [selectedDate, setSelectedDate] = useState(() => {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        return d.toISOString().split('T')[0];
    });
    const [guestCount, setGuestCount] = useState(2);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const activePkg = SAFARI_PACKAGES.find((p) => p.id === selectedPkgId) || SAFARI_PACKAGES[0];
    const estimatedTotal = activePkg.isVehicleRate
        ? activePkg.basePriceZAR
        : activePkg.basePriceZAR * guestCount;

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
        }, 6500);
        return () => clearInterval(interval);
    }, []);

    const handlePrevSlide = () => {
        setCurrentImageIndex((prev) => (prev - 1 + BACKGROUND_SLIDES.length) % BACKGROUND_SLIDES.length);
    };

    const handleNextSlide = () => {
        setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_SLIDES.length);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onQuickBook(selectedPkgId, selectedDate, guestCount);
    };

    const currentSlide = BACKGROUND_SLIDES[currentImageIndex];

    return (
        <section className="relative min-h-screen flex flex-col justify-between bg-[#122216] text-white overflow-hidden pt-20">
            {/* Full-Bleed Photography Canvas with Editorial Directional Vignette */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {BACKGROUND_SLIDES.map((slide, index) => {
                    const isActive = index === currentImageIndex;
                    return (
                        <div
                            key={slide.src}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                                isActive ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            <img
                                src={slide.src}
                                alt={slide.alt}
                                className={`w-full h-full object-cover object-center transition-transform duration-[7500ms] ease-out ${
                                    isActive ? 'scale-105' : 'scale-100'
                                }`}
                            />
                        </div>
                    );
                })}

                {/* Left-weighted editorial scrim so wildlife photography breathes cleanly on the right */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C180F]/90 via-[#122216]/55 to-[#122216]/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122216] via-transparent to-[#122216]/50" />
            </div>

            {/* Main Editorial Hero Content */}
            <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-14 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
                    {/* Left Monumental Typography */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.28em] text-[#DEAE59]">
                            <span className="w-8 h-[1px] bg-[#C2933D]" />
                            <span>Mpumalanga, South Africa • Tourism Act Registered</span>
                        </div>

                        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal tracking-[-0.02em] text-white leading-[0.98]">
                            Kruger National Park
                            <span className="block italic font-light text-[#EAD5A8] mt-1">
                                Guided by the Wild.
                            </span>
                        </h1>

                        <p className="font-sans text-stone-200/90 text-sm sm:text-base max-w-xl font-light leading-relaxed">
                            Private open 4x4 charters, boutique Hazyview lodge expeditions, and full-day Big Five game drives—capped at six guests per vehicle for unobstructed photography and quiet tracking.
                        </p>

                        {/* Clean Architectural Trust Ledger */}
                        <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-white/15 max-w-2xl border-t border-white/15">
                            <div className="sm:pr-5 pt-3">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2933D]">
                                    Vehicle Cap
                                </span>
                                <span className="text-xs sm:text-sm text-white font-medium mt-0.5 block">
                                    Max 6 Guests · Window Seats
                                </span>
                            </div>
                            <div className="sm:px-5 pt-3">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2933D]">
                                    Accreditation
                                </span>
                                <span className="text-xs sm:text-sm text-white font-medium mt-0.5 block">
                                    Statutory Nature Guides
                                </span>
                            </div>
                            <div className="sm:pl-5 pt-3">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2933D]">
                                    Standard Issue
                                </span>
                                <span className="text-xs sm:text-sm text-white font-medium mt-0.5 block">
                                    Optics, Ponchos &amp; Water
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Right Slide Telemetry & Manual Controls */}
                    <div className="lg:col-span-4 flex flex-col lg:items-end justify-end space-y-3">
                        <div className="bg-[#122216]/75 backdrop-blur-md border border-white/15 px-4 py-3 w-full sm:w-auto lg:min-w-[260px]">
                            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#DEAE59]">
                                <span>
                                    {String(currentImageIndex + 1).padStart(2, '0')} / {String(BACKGROUND_SLIDES.length).padStart(2, '0')}
                                </span>
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={handlePrevSlide}
                                        aria-label="Previous hero photograph"
                                        className="p-1 text-stone-300 hover:text-white transition cursor-pointer"
                                    >
                                        <ChevronLeft className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleNextSlide}
                                        aria-label="Next hero photograph"
                                        className="p-1 text-stone-300 hover:text-white transition cursor-pointer"
                                    >
                                        <ChevronRight className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            <p className="font-serif text-lg text-white mt-1 leading-snug">
                                {currentSlide.caption}
                            </p>
                            <p className="text-[11px] font-mono text-stone-400 mt-0.5">
                                {currentSlide.location}
                            </p>

                            {/* Animated Progress Track */}
                            <div className="grid grid-cols-7 gap-1 mt-3">
                                {BACKGROUND_SLIDES.map((s, idx) => (
                                    <button
                                        key={s.src}
                                        type="button"
                                        onClick={() => setCurrentImageIndex(idx)}
                                        aria-label={`View slide ${idx + 1}: ${s.caption}`}
                                        className="h-[2px] bg-white/20 overflow-hidden cursor-pointer"
                                    >
                                        {idx === currentImageIndex && (
                                            <span
                                                key={`${idx}-${currentImageIndex}`}
                                                className="block h-full bg-[#DEAE59] animate-slide-progress"
                                            />
                                        )}
                                        {idx < currentImageIndex && (
                                            <span className="block h-full bg-[#C2933D]/70 w-full" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Architectural Bottom Quick-Availability Command Bar */}
            <div className="relative z-10 border-t border-[#C2933D]/30 bg-[#122216]/95 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/10"
                    >
                        {/* Package Field */}
                        <div className="md:col-span-4 py-4 md:pr-5">
                            <label
                                htmlFor="hero-pkg"
                                className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#DEAE59] mb-1.5"
                            >
                                <Compass className="w-3 h-3" />
                                <span>Safari Experience</span>
                            </label>
                            <select
                                id="hero-pkg"
                                value={selectedPkgId}
                                onChange={(e) => setSelectedPkgId(e.target.value)}
                                className="w-full bg-transparent text-white text-sm font-medium focus:outline-none cursor-pointer truncate pr-2"
                            >
                                {SAFARI_PACKAGES.map((p) => (
                                    <option key={p.id} value={p.id} className="bg-[#122216] text-white">
                                        {p.title} ({p.timing || p.duration})
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date Field */}
                        <div className="md:col-span-3 py-4 md:px-5">
                            <label
                                htmlFor="hero-date"
                                className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#DEAE59] mb-1.5"
                            >
                                <Calendar className="w-3 h-3" />
                                <span>Departure Date</span>
                            </label>
                            <input
                                id="hero-date"
                                type="date"
                                required
                                value={selectedDate}
                                onChange={(e) => setSelectedDate(e.target.value)}
                                className="w-full bg-transparent text-white text-sm font-medium focus:outline-none [color-scheme:dark]"
                            />
                        </div>

                        {/* Party Size Field */}
                        <div className="md:col-span-2 py-4 md:px-5">
                            <label
                                htmlFor="hero-guests"
                                className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#DEAE59] mb-1.5"
                            >
                                <Users className="w-3 h-3" />
                                <span>Party Size</span>
                            </label>
                            <select
                                id="hero-guests"
                                value={guestCount}
                                onChange={(e) => setGuestCount(Number(e.target.value))}
                                className="w-full bg-transparent text-white text-sm font-medium focus:outline-none cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                                    <option key={n} value={n} className="bg-[#122216] text-white">
                                        {n} {n === 1 ? 'Explorer' : 'Explorers'}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Live Estimate & Submit */}
                        <div className="md:col-span-3 py-4 md:pl-5 flex items-center justify-between gap-4">
                            <div>
                                <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-stone-400">
                                    Est. Total
                                </span>
                                <span className="font-serif text-xl font-semibold text-[#EAD5A8]">
                                    {format(estimatedTotal)}
                                </span>
                            </div>
                            <button
                                type="submit"
                                className="group inline-flex items-center gap-2 bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-bold px-5 py-3 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                            >
                                <span>Reserve</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}