'use client';

import React from 'react';
import { ShieldAlert, GraduationCap, Recycle } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

const CONSERVATION_PILLARS = [
    {
        index: '01',
        icon: ShieldAlert,
        focus: 'Southern Kruger Boundary',
        title: 'Rhino Anti-Poaching Units',
        description:
            'Funding canine tracking teams, night-vision surveillance optics, and boundary patrol fuel across critical southern Kruger black and white rhino corridors.',
    },
    {
        index: '02',
        icon: GraduationCap,
        focus: 'Tourism Act & CATHSSETA',
        title: 'Community Guiding Academy',
        description:
            'Sponsoring youth from Mpumalanga border communities through accredited CATHSSETA nature guide qualifications under the Tourism Act, keeping conservation value local.',
    },
    {
        index: '03',
        icon: Recycle,
        focus: 'Leave-No-Trace Fleet',
        title: 'Zero Single-Use Plastics',
        description:
            'Every open safari vehicle operates with sanitized stainless-steel spring water canteens, solar-recharged field batteries, and zero-waste bush stop protocols.',
    },
];

export default function ImpactSection() {
    return (
        <section id="impact" className="py-24 bg-[#122216] text-white safari-grain border-t border-[#C2933D]/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/10 mb-14">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#DEAE59]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>People · Wildlife · Stewardship</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.04]">
                            Safaris with a <span className="italic font-light text-[#EAD5A8]">Conscience</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-stone-300 font-light leading-relaxed">
                            A dedicated share of every SAFARIC expedition directly funds front-line anti-poaching operations and youth environmental education along the Kruger National Park boundary.
                        </p>
                    </div>
                </Reveal>

                {/* Architectural 3-Column Pillars */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {CONSERVATION_PILLARS.map((pillar, idx) => {
                        const Icon = pillar.icon;
                        return (
                            <Reveal key={pillar.index} delayMs={idx * 80}>
                                <article className="card-rule-sweep group h-full bg-[#182C1D] border border-white/10 hover:border-[#C2933D]/60 p-8 lg:p-9 transition-all duration-300 flex flex-col justify-between gap-8">
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs tracking-[0.2em] text-[#DEAE59]">
                                                {pillar.index}
                                            </span>
                                            <div className="w-10 h-10 border border-[#C2933D]/35 bg-[#122216] text-[#DEAE59] flex items-center justify-center">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <h3 className="font-serif text-2xl font-medium text-[#EAD5A8]">
                                                {pillar.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                                                {pillar.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-stone-400">
                                        <span>Focus</span>
                                        <span className="text-[#DEAE59]">{pillar.focus}</span>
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