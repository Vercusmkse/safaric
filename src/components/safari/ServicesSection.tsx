'use client';

import React from 'react';
import { Truck, ShieldCheck, Plane, Users, Compass, Map, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface ServicesSectionProps {
    readonly onInquire?: () => void;
}

const SERVICES = [
    {
        index: '01',
        icon: Truck,
        title: 'Guided Open 4x4 Drives',
        tag: 'Daily Departures',
        desc: 'Morning, afternoon, and full-day expeditions in custom open 4x4 vehicles led by Tourism Act registered nature guides. Warm blankets, waterproof ponchos, optics, and chilled spring water are included on every drive.',
    },
    {
        index: '02',
        icon: ShieldCheck,
        title: 'Private Vehicle Charters',
        tag: 'Sole-Use 4x4',
        desc: 'Sole-use open safari vehicles dedicated entirely to your private party or photography crew. Set your own departure times, sighting durations, and focus species without shared-passenger compromises.',
    },
    {
        index: '03',
        icon: Plane,
        title: 'Lodge & Airport Transfers',
        tag: 'KMIA & Hazyview',
        desc: 'Punctual private transit connecting Kruger Mpumalanga International Airport (KMIA) and Skukuza with direct pickups from Hippo Hollow, Perry’s Bridge Hollow, Hazyview lodges, and Kruger gates.',
    },
    {
        index: '04',
        icon: Map,
        title: 'Panorama Escarpment Tours',
        tag: 'Guided Day Route',
        desc: 'Bespoke scenic excursions covering the Mpumalanga escarpment—Blyde River Canyon, Three Rondavels, God’s Window, Lisbon Falls, and Bourke’s Luck Potholes.',
    },
    {
        index: '05',
        icon: Compass,
        title: 'Mozambique Coastal Extensions',
        tag: 'On Request',
        desc: 'Tailor-made cross-border itineraries linking the Kruger lowveld with Maputo’s coastal culture, Indian Ocean beaches, and curated local dining.',
    },
    {
        index: '06',
        icon: Users,
        title: 'Private Groups & Convoys',
        tag: 'Multi-Vehicle Fleet',
        desc: 'Coordinated multi-vehicle fleet logistics for extended families and private groups, complete with rest camp meal stops and streamlined SANParks gate clearance.',
    },
];

export default function ServicesSection({ onInquire }: ServicesSectionProps) {
    return (
        <section id="services" className="py-24 bg-[#FDFBF7] border-t border-[#241D17]/10 text-[#241D17]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#241D17]/15">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#9A7125]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>Ground Operations &amp; Fleet</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#122216] leading-[1.06]">
                            Tailored Safari Infrastructure
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-[#5C5349] font-light leading-relaxed">
                            Every leg of your Kruger journey is coordinated directly by our Hazyview operations team—combining statutory guiding excellence with dependable regional logistics.
                        </p>
                    </div>
                </Reveal>

                {/* Architectural 1px Border-Collapsed 3x2 Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-b border-[#241D17]/15">
                    {SERVICES.map((service, idx) => {
                        const Icon = service.icon;
                        return (
                            <Reveal key={service.index} delayMs={(idx % 3) * 70}>
                                <article className="card-rule-sweep group h-full bg-[#FDFBF7] hover:bg-white border-r border-t border-[#241D17]/15 p-8 lg:p-10 transition-colors duration-300 flex flex-col justify-between gap-8">
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs tracking-[0.2em] text-[#9A7125]">
                                                {service.index}
                                            </span>
                                            <div className="w-10 h-10 border border-[#1C3322]/20 text-[#1C3322] group-hover:bg-[#122216] group-hover:text-[#DEAE59] group-hover:border-[#122216] flex items-center justify-center transition-colors duration-300">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                        </div>

                                        <div className="space-y-2.5">
                                            <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5C5349]">
                                                {service.tag}
                                            </span>
                                            <h3 className="font-serif text-2xl font-medium text-[#122216]">
                                                {service.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-[#5C5349] leading-relaxed font-light">
                                                {service.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {onInquire && (
                                        <div className="pt-4 border-t border-[#241D17]/10">
                                            <button
                                                type="button"
                                                onClick={onInquire}
                                                className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.18em] text-[#122216] group-hover:text-[#9A7125] transition-colors cursor-pointer"
                                            >
                                                <span>Request Logistics</span>
                                                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                            </button>
                                        </div>
                                    )}
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}