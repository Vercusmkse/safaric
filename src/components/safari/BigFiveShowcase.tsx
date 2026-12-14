'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { BIG_FIVE } from '@/data/wildlife';
import { WildlifeProfile } from '@/types/safari';
import { MapPin, Camera, X, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

export default function BigFiveShowcase() {
    const [hoveredId, setHoveredId] = useState<string>(BIG_FIVE[0]?.id || '');
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const activeAnimal: WildlifeProfile | null =
        activeIndex !== null ? BIG_FIVE[activeIndex] ?? null : null;

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % BIG_FIVE.length));
    }, []);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) =>
            prev === null ? null : (prev - 1 + BIG_FIVE.length) % BIG_FIVE.length
        );
    }, []);

    useEffect(() => {
        if (activeIndex === null) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setActiveIndex(null);
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [activeIndex, handleNext, handlePrev]);

    return (
        <section id="big-five" className="py-24 bg-[#122216] text-white relative safari-grain border-t border-[#C2933D]/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/10 mb-12">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#DEAE59]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>Field Tracking Dossiers</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.04]">
                            The Big Five <span className="italic font-light text-[#EAD5A8]">&amp; Beyond</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-stone-300 font-light leading-relaxed">
                            Our Tourism Act registered guides read fresh spoor, wind shifts, and woodland alarm calls to position open vehicles respectfully across Southern and Central Kruger. Select any species to open its field dossier.
                        </p>
                    </div>
                </Reveal>

                {/* Desktop Expandable Horizontal Accordion */}
                <div className="hidden lg:flex h-[480px] gap-2">
                    {BIG_FIVE.map((animal, idx) => {
                        const isExpanded = hoveredId === animal.id;
                        return (
                            <button
                                key={animal.id}
                                type="button"
                                onMouseEnter={() => setHoveredId(animal.id)}
                                onFocus={() => setHoveredId(animal.id)}
                                onClick={() => setActiveIndex(idx)}
                                className={`group relative overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] text-left cursor-pointer focus:outline-none ${
                                    isExpanded
                                        ? 'flex-[2.4] border-[#C2933D]/80'
                                        : 'flex-[1] border-white/15 hover:border-white/35'
                                }`}
                            >
                                <img
                                    src={animal.imageUrl}
                                    alt={animal.name}
                                    className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                                        isExpanded ? 'scale-105 brightness-95' : 'scale-100 brightness-70 grayscale-[20%]'
                                    }`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0B160E] via-[#0B160E]/35 to-transparent" />

                                {/* Top Index Stamp */}
                                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#EAD5A8] bg-[#122216]/75 backdrop-blur-sm px-2.5 py-1 border border-white/15">
                                        0{idx + 1}
                                    </span>
                                    <span
                                        className={`w-8 h-8 border border-[#C2933D]/70 bg-[#122216]/80 text-[#DEAE59] flex items-center justify-center transition-opacity duration-500 ${
                                            isExpanded ? 'opacity-100' : 'opacity-0'
                                        }`}
                                    >
                                        <ArrowUpRight className="w-4 h-4" />
                                    </span>
                                </div>

                                {/* Bottom Editorial Caption */}
                                <div className="absolute bottom-6 left-6 right-6">
                                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#DEAE59] mb-1">
                                        {animal.scientificName}
                                    </span>
                                    <h3 className="font-serif text-3xl font-medium text-white leading-tight">
                                        {animal.name}
                                    </h3>

                                    <div
                                        className={`overflow-hidden transition-all duration-500 ${
                                            isExpanded ? 'max-h-36 opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'
                                        }`}
                                    >
                                        <p className="text-xs text-stone-200/90 font-light leading-relaxed line-clamp-2 mb-3">
                                            {animal.description}
                                        </p>
                                        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.15em] text-[#EAD5A8]">
                                            <MapPin className="w-3.5 h-3.5 text-[#C2933D]" />
                                            <span className="truncate">{animal.bestKrugerZones}</span>
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Mobile & Tablet Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:hidden gap-4">
                    {BIG_FIVE.map((animal, idx) => (
                        <button
                            key={animal.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className="group relative h-72 overflow-hidden border border-white/15 hover:border-[#C2933D] text-left cursor-pointer"
                        >
                            <img
                                src={animal.imageUrl}
                                alt={animal.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B160E] via-[#0B160E]/30 to-transparent" />
                            <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] text-[#EAD5A8] bg-[#122216]/80 px-2 py-0.5 border border-white/15">
                                0{idx + 1}
                            </div>
                            <div className="absolute bottom-5 left-5 right-5">
                                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#DEAE59]">
                                    {animal.scientificName}
                                </span>
                                <h3 className="font-serif text-2xl font-medium text-white mt-0.5">
                                    {animal.name}
                                </h3>
                                <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-stone-300 mt-2">
                                    Open Field Dossier <ArrowUpRight className="w-3.5 h-3.5 text-[#C2933D]" />
                                </span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Editorial Closing Quote */}
                <div className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-serif italic text-xl sm:text-2xl text-[#EAD5A8] font-light">
                        &ldquo;Patience, spoor, and respect for the animal always come before the photograph.&rdquo;
                    </p>
                    <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-stone-400">
                        — The Safaric Field Ethos
                    </span>
                </div>
            </div>

            {/* Interactive Field Dossier Modal with Prev/Next Species Navigation */}
            {activeAnimal && activeIndex !== null && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${activeAnimal.name} Field Dossier`}
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setActiveIndex(null);
                    }}
                    className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md p-4 flex items-center justify-center"
                >
                    <div className="bg-[#122216] border border-[#C2933D]/50 text-white max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-2xl">
                        {/* Left Portrait */}
                        <div className="md:col-span-5 relative h-64 md:h-auto bg-black">
                            <img
                                src={activeAnimal.imageUrl}
                                alt={activeAnimal.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-4 left-4 bg-[#122216]/85 border border-white/15 px-2.5 py-1 font-mono text-[11px] text-[#DEAE59]">
                                0{activeIndex + 1} / 0{BIG_FIVE.length}
                            </div>
                        </div>

                        {/* Right Dossier Body */}
                        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div>
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <div>
                                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#DEAE59] block">
                                            {activeAnimal.scientificName} · {activeAnimal.title}
                                        </span>
                                        <h3 className="font-serif text-3xl sm:text-4xl font-medium text-white mt-1">
                                            {activeAnimal.name}
                                        </h3>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setActiveIndex(null)}
                                        aria-label="Close wildlife dossier"
                                        className="p-2 border border-white/15 hover:border-[#DEAE59] text-stone-300 hover:text-white transition cursor-pointer"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>

                                <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed mb-6">
                                    {activeAnimal.description}
                                </p>

                                <div className="space-y-4 border-t border-white/10 pt-5 text-xs">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-4 h-4 text-[#C2933D] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-[#DEAE59] block">
                                                Prime Kruger Territory
                                            </span>
                                            <span className="text-stone-300 mt-0.5 block">
                                                {activeAnimal.bestKrugerZones}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <Camera className="w-4 h-4 text-[#C2933D] flex-shrink-0 mt-0.5" />
                                        <div>
                                            <span className="font-mono text-[10px] uppercase tracking-widest text-[#DEAE59] block">
                                                Guide Photography Note
                                            </span>
                                            <span className="text-stone-300 mt-0.5 block">
                                                {activeAnimal.photographyTip}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Species Stepper */}
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                                <button
                                    type="button"
                                    onClick={handlePrev}
                                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-stone-300 hover:text-[#DEAE59] transition cursor-pointer"
                                >
                                    <ChevronLeft className="w-4 h-4" />
                                    <span>Previous</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-stone-300 hover:text-[#DEAE59] transition cursor-pointer"
                                >
                                    <span>Next Species</span>
                                    <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}