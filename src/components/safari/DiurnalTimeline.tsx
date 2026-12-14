'use client';

import React, { useState } from 'react';
import {
    Coffee,
    Binoculars,
    Utensils,
    Sun,
    Compass,
    Sunset,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface DiurnalSlot {
    time: string;
    shortTime: string;
    phase: string;
    title: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
}

const DIURNAL_SCHEDULE: DiurnalSlot[] = [
    {
        time: '05:00 – 05:30',
        shortTime: '05:00',
        phase: 'Pre-Dawn Staging',
        title: 'Dawn Pickups & Gate Staging',
        description:
            'Complimentary morning pickup from Hippo Hollow, Perry’s Bridge Hollow, Hazyview lodges, or designated Kruger gates. Settle into custom open 4x4 vehicles with warm fleece blankets, rain ponchos, and chilled spring water.',
        icon: Coffee,
    },
    {
        time: '05:30 – 09:30',
        shortTime: '05:30',
        phase: 'First Light',
        title: 'First-Light Predator Tracking',
        description:
            'Enter Kruger gates at opening light. Our registered nature guides follow fresh tracks, bird alarm calls, and river loops during the coolest hours when lions, leopards, and wild dogs conclude night hunts.',
        icon: Binoculars,
    },
    {
        time: '09:30 – 10:30',
        shortTime: '09:30',
        phase: 'Mid-Morning Pause',
        title: 'Rest Camp Breakfast Stop (~1 Hour)',
        description:
            'A dedicated one-hour stop at an authorized SANParks rest camp. Enjoy breakfast, stretch your legs, and use campsite facilities (meals for own account unless pre-added).',
        icon: Utensils,
    },
    {
        time: '10:30 – 13:00',
        shortTime: '10:30',
        phase: 'High Sun',
        title: 'Midday Waterhole & River Loops',
        description:
            'Explore active water points and riverine corridors as elephant breeding herds, buffalos, giraffes, and plains game congregate to drink and wallow during the warmer hours.',
        icon: Compass,
    },
    {
        time: '13:00 – 14:00',
        shortTime: '13:00',
        phase: 'Midday Shade',
        title: 'Midday Lunch Break (~1 Hour)',
        description:
            'A relaxed one-hour rest stop at a park rest camp cafeteria to escape peak midday heat, have lunch, and browse the camp shop before the afternoon circuit.',
        icon: Sun,
    },
    {
        time: '14:45 – 18:00',
        shortTime: '14:45',
        phase: 'Golden Hour',
        title: 'Afternoon & Golden Hour Safari',
        description:
            'Traverse prime southern and central game corridors as temperatures ease. Soft golden-hour light illuminates emerging wildlife before gates close at dusk.',
        icon: Sunset,
    },
    {
        time: '18:00',
        shortTime: '18:00',
        phase: 'Dusk Return',
        title: 'Gate Clearance & Lodge Return',
        description:
            'Exit park gates before closing time and transit directly back to your Hazyview lodge or rest camp with full sightings logged by your guide.',
        icon: CheckCircle2,
    },
];

export function DiurnalTimeline() {
    const [activeIndex, setActiveIndex] = useState(1);
    const active = DIURNAL_SCHEDULE[activeIndex];
    const ActiveIcon = active.icon;
    const progressPercent = (activeIndex / (DIURNAL_SCHEDULE.length - 1)) * 100;

    return (
        <section className="py-24 bg-[#F7F4EC] border-t border-[#241D17]/10 text-[#241D17]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#241D17]/15 mb-12">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#9A7125]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>The Lowveld Rhythm</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#122216] leading-[1.06]">
                            A Day in the Kruger Bush
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-[#5C5349] font-light leading-relaxed">
                            From 05:30 gate openings to golden-hour river crossings—step through how a full-day SAFARIC expedition aligns with natural wildlife movements.
                        </p>
                    </div>
                </Reveal>

                {/* Interactive Solar-Arc Progress Rail */}
                <div className="relative mb-10">
                    <div className="hidden md:block absolute top-5 left-0 right-0 h-[1px] bg-[#241D17]/15">
                        <div
                            className="h-full bg-[#C2933D] transition-all duration-500 ease-out"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>

                    <div className="flex md:grid md:grid-cols-7 gap-2 overflow-x-auto no-scrollbar pb-2">
                        {DIURNAL_SCHEDULE.map((slot, index) => {
                            const isCurrent = activeIndex === index;
                            const isPast = index < activeIndex;
                            return (
                                <button
                                    key={slot.time}
                                    type="button"
                                    onClick={() => setActiveIndex(index)}
                                    className="group relative flex flex-col items-start md:items-center gap-2.5 min-w-[100px] md:min-w-0 pt-2 pb-1 text-left md:text-center cursor-pointer focus:outline-none"
                                >
                                    <span
                                        className={`w-6 h-6 flex items-center justify-center border font-mono text-[10px] transition-all duration-300 z-10 ${
                                            isCurrent
                                                ? 'bg-[#122216] border-[#122216] text-[#DEAE59] scale-110'
                                                : isPast
                                                    ? 'bg-[#C2933D] border-[#C2933D] text-[#122216]'
                                                    : 'bg-[#FDFBF7] border-[#241D17]/25 text-[#5C5349] group-hover:border-[#C2933D]'
                                        }`}
                                    >
                                        {index + 1}
                                    </span>
                                    <div>
                                        <span
                                            className={`block font-mono text-xs transition-colors ${
                                                isCurrent
                                                    ? 'text-[#122216] font-bold'
                                                    : 'text-[#5C5349] group-hover:text-[#122216]'
                                            }`}
                                        >
                                            {slot.shortTime}
                                        </span>
                                        <span className="hidden lg:block text-[10px] text-[#5C5349] mt-0.5">
                                            {slot.phase}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Architectural Two-Column Field Briefing Panel */}
                <div className="bg-white border border-[#241D17]/15 grid grid-cols-1 lg:grid-cols-12">
                    {/* Left Telemetry Column */}
                    <div className="lg:col-span-4 bg-[#122216] text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DEAE59]">
                                Stage 0{activeIndex + 1} / 0{DIURNAL_SCHEDULE.length}
                            </span>
                            <div className="w-10 h-10 border border-[#C2933D]/40 text-[#DEAE59] flex items-center justify-center">
                                <ActiveIcon className="w-5 h-5" />
                            </div>
                        </div>

                        <div>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-stone-400 mb-1">
                                {active.phase}
                            </span>
                            <span className="font-serif text-3xl sm:text-4xl text-[#EAD5A8]">
                                {active.time}
                            </span>
                        </div>
                    </div>

                    {/* Right Field Description & Controls */}
                    <div className="lg:col-span-8 p-8 sm:p-10 flex flex-col justify-between gap-8">
                        <div className="space-y-4">
                            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#122216]">
                                {active.title}
                            </h3>
                            <p className="text-sm sm:text-base text-[#5C5349] leading-relaxed font-light max-w-2xl">
                                {active.description}
                            </p>
                        </div>

                        <div className="pt-5 border-t border-[#241D17]/10 flex items-center justify-between">
                            <button
                                type="button"
                                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                                disabled={activeIndex === 0}
                                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#122216] disabled:opacity-30 hover:text-[#9A7125] transition cursor-pointer disabled:cursor-not-allowed"
                            >
                                <ChevronLeft className="w-4 h-4" />
                                <span>Earlier</span>
                            </button>

                            <button
                                type="button"
                                onClick={() =>
                                    setActiveIndex((prev) =>
                                        Math.min(DIURNAL_SCHEDULE.length - 1, prev + 1)
                                    )
                                }
                                disabled={activeIndex === DIURNAL_SCHEDULE.length - 1}
                                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#122216] disabled:opacity-30 hover:text-[#9A7125] transition cursor-pointer disabled:cursor-not-allowed"
                            >
                                <span>Next Stage</span>
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default DiurnalTimeline;