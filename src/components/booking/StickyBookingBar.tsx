'use client';

import React, { useState, useEffect } from 'react';
import { useCurrency } from '@/context/CurrencyContext';
import { SAFARI_PACKAGES } from '@/data/packages';
import { computeDepositBreakdown } from '@/lib/currency';
import { Users, ArrowRight, MessageCircle, X } from 'lucide-react';

interface StickyBookingBarProps {
    readonly onOpenBookingModal: (packageId: string, adults: number) => void;
}

export default function StickyBookingBar({ onOpenBookingModal }: StickyBookingBarProps) {
    const { currency } = useCurrency();
    const [selectedPackageId, setSelectedPackageId] = useState<string>(
        SAFARI_PACKAGES[0]?.id || 'pkg-4day-classic-hh'
    );
    const [guests, setGuests] = useState<number>(2);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [dismissed, setDismissed] = useState<boolean>(false);

    const activePackage =
        SAFARI_PACKAGES.find((p) => p.id === selectedPackageId) || SAFARI_PACKAGES[0];

    const totalZar = activePackage.isVehicleRate
        ? activePackage.basePriceZAR
        : activePackage.basePriceZAR * guests;

    const breakdown = !activePackage.onRequest
        ? computeDepositBreakdown(totalZar, currency)
        : null;

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 680);
        };
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!isVisible || dismissed) return null;

    return (
        <aside
            aria-label="Quick Reservation Dock"
            className="fixed bottom-0 left-0 right-0 z-30 bg-[#122216]/95 border-t border-[#C2933D]/35 backdrop-blur-md shadow-[0_-10px_40px_rgba(0,0,0,0.45)]"
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row items-center justify-between gap-3">
                {/* Package Selector */}
                <div className="flex items-center gap-3 w-full md:w-auto min-w-0">
                    <span className="hidden xl:inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-[#DEAE59] whitespace-nowrap">
                        Quick Reserve
                    </span>
                    <select
                        aria-label="Select safari experience"
                        value={selectedPackageId}
                        onChange={(e) => setSelectedPackageId(e.target.value)}
                        className="w-full md:w-auto md:max-w-sm bg-[#1C3322] border border-white/15 focus:border-[#C2933D] text-white text-xs px-3 py-2 font-medium focus:outline-none cursor-pointer truncate"
                    >
                        {SAFARI_PACKAGES.map((pkg) => (
                            <option key={pkg.id} value={pkg.id} className="bg-[#122216] text-white">
                                {pkg.title} ({pkg.timing || pkg.duration})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Party Size + Deposit Readout + CTA */}
                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4">
                    {!activePackage.isVehicleRate && !activePackage.onRequest ? (
                        <div className="flex items-center gap-1.5 bg-[#1C3322] border border-white/15 px-3 py-2 text-xs text-stone-200">
                            <Users className="w-3.5 h-3.5 text-[#DEAE59]" />
                            <label htmlFor="sticky-guests-select" className="sr-only">
                                Party Size
                            </label>
                            <select
                                id="sticky-guests-select"
                                value={guests}
                                onChange={(e) => setGuests(Number(e.target.value))}
                                className="bg-transparent text-white text-xs font-mono focus:outline-none cursor-pointer"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                    <option key={num} value={num} className="bg-[#122216] text-white">
                                        {num} {num === 1 ? 'Guest' : 'Guests'}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        <span className="hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAD5A8] border border-[#C2933D]/30 px-2.5 py-1.5">
                            {activePackage.isVehicleRate ? 'Private 4x4' : 'Custom Route'}
                        </span>
                    )}

                    <div className="text-right">
                        {activePackage.onRequest ? (
                            <span className="font-serif text-base text-[#EAD5A8]">Price on Request</span>
                        ) : (
                            <>
                                <div className="font-mono text-[10px] text-stone-400">
                                    Total {breakdown?.totalFormatted}
                                </div>
                                <div className="text-sm font-semibold text-[#EAD5A8]">
                                    {breakdown?.depositFormatted}{' '}
                                    <span className="font-mono text-[10px] text-stone-300 font-normal">
                                        (20% Hold)
                                    </span>
                                </div>
                            </>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => onOpenBookingModal(selectedPackageId, guests)}
                        className="group inline-flex items-center gap-2 bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] px-5 py-2.5 font-bold text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                        <span>{activePackage.onRequest ? 'Inquire' : 'Reserve'}</span>
                        {activePackage.onRequest ? (
                            <MessageCircle className="w-3.5 h-3.5" />
                        ) : (
                            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => setDismissed(true)}
                        aria-label="Dismiss quick reservation bar"
                        className="hidden sm:inline-flex p-1.5 text-stone-400 hover:text-white transition cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </aside>
    );
}