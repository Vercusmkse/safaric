'use client';

import React from 'react';
import { Eye, Droplets, ShieldCheck } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface ProvisionItem {
    index: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    spec: string;
    description: string;
}

const STANDARD_PROVISIONS: ProvisionItem[] = [
    {
        index: '01',
        icon: Eye,
        title: 'High-Contrast Field Optics',
        spec: 'Bushnell 10×42 Per Seat',
        description:
            'Dedicated high-contrast binoculars issued to every explorer for observing distant river crossings, avian plumage, and predator behaviour without sharing.',
    },
    {
        index: '02',
        icon: Droplets,
        title: 'Chilled Spring Hydration',
        spec: 'Insulated Cooler + Steel Canteens',
        description:
            'Continuous chilled mineral spring water stocked onboard alongside insulated cooler boxes reserved for your personal beverages throughout the drive.',
    },
    {
        index: '03',
        icon: ShieldCheck,
        title: 'All-Weather Bush Gear',
        spec: 'Fleece Ponchos & Wind Blankets',
        description:
            'Heavy fleece-lined waterproof ponchos and wind-guard blankets staged on every seat for crisp 05:30 open-vehicle departures into Kruger.',
    },
];

export default function FreeAmenitiesSection() {
    return (
        <section className="py-20 lg:py-24 bg-[#F7F4EC] border-b border-[#241D17]/10 text-[#241D17]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#241D17]/15">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#9A7125]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>Standard Field Provisions</span>
                        </div>
                        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#122216] leading-[1.08]">
                            Included on Every Vehicle, Without Surcharges
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-[#5C5349] leading-relaxed font-light">
                            Every open 4x4 safari departs fully outfitted for lowveld conditions—no optical rental add-ons, hidden equipment fees, or bottled water markups.
                        </p>
                    </div>
                </Reveal>

                {/* Architectural 1px Border-Collapsed Specification Ledger */}
                <div className="grid grid-cols-1 md:grid-cols-3 border-x border-b border-[#241D17]/15 divide-y md:divide-y-0 md:divide-x divide-[#241D17]/15 bg-[#FDFBF7]">
                    {STANDARD_PROVISIONS.map((item, idx) => {
                        const Icon = item.icon;
                        return (
                            <Reveal key={item.index} delayMs={idx * 90}>
                                <article className="card-rule-sweep group h-full p-8 lg:p-10 transition-colors duration-300 hover:bg-white flex flex-col justify-between gap-8">
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs tracking-[0.2em] text-[#9A7125]">
                                                {item.index}
                                            </span>
                                            <div className="w-10 h-10 border border-[#1C3322]/20 text-[#1C3322] group-hover:bg-[#1C3322] group-hover:text-[#DEAE59] group-hover:border-[#1C3322] flex items-center justify-center transition-colors duration-300">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                        </div>

                                        <div className="space-y-2.5">
                                            <h3 className="font-serif text-2xl font-medium text-[#122216]">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-[#5C5349] leading-relaxed font-light">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-[#241D17]/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-[#1C3322]">
                                        <span>{item.spec}</span>
                                        <span className="text-[#9A7125]">Included</span>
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