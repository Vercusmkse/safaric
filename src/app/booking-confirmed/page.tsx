'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
    CheckCircle2,
    ShieldCheck,
    ArrowRight,
    Printer,
    MapPin,
    Compass,
    Users,
    Calendar,
    FileCheck2,
    Phone,
    Mail,
    Check,
    Copy,
} from 'lucide-react';

function ConfirmationContent() {
    const searchParams = useSearchParams();
    const [copied, setCopied] = useState(false);

    // Query parameters with structured defaults
    const reference = searchParams.get('ref') || searchParams.get('reference') || 'SAF-162909';
    const trxref = searchParams.get('trxref') || reference;
    const packageTitle = searchParams.get('package') || '5-Day Kruger Concession & Panorama Route';
    const safariDate = searchParams.get('date') || '2026-10-15';

    // Dynamic passenger manifest
    const adults = Math.max(1, Number(searchParams.get('adults')) || 3);
    const childrenCount = Math.max(0, Number(searchParams.get('children')) || 0);
    const totalExplorers = adults + childrenCount;

    // Logistics & Route
    const pickupPoint = searchParams.get('pickup') || 'Hazyview Lodge / Hotel (05:30 AM)';
    const dropoffPoint = searchParams.get('dropoff') || 'KMIA Nelspruit Airport Shuttle (16:30 PM)';
    const safariRoute = searchParams.get('route') || 'Phabeni Gate & Central Kruger (Skukuza Loop)';
    const guestName = searchParams.get('name') || 'Lead Explorer';

    // Financial calculations (ZAR)
    const rawTotal = Number(searchParams.get('total')) || adults * 11000;
    const totalSafariCost = rawTotal;
    const depositPaid = Math.round(Number(searchParams.get('deposit')) || totalSafariCost * 0.2);
    const balanceDue = totalSafariCost - depositPaid;
    const vatIncluded = Math.round((totalSafariCost * 0.15) / 1.15); // 15% South African VAT

    const formatZAR = (val: number) => `R ${val.toLocaleString('en-ZA')}`;

    const handleCopyRef = async () => {
        try {
            await navigator.clipboard.writeText(reference);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard fallback ignored
        }
    };

    return (
        <div className="min-h-screen bg-[#0B160E] safari-grain py-10 sm:py-16 px-4 flex items-center justify-center text-[#241D17] print:bg-white print:p-0">
            <article className="max-w-3xl w-full bg-[#FDFBF7] border border-[#C2933D]/50 shadow-2xl overflow-hidden print:shadow-none print:border-[#241D17]/20 print:max-w-full">
                {/* Dark Canopy Voucher Header */}
                <header className="bg-[#122216] text-white px-6 sm:px-10 py-8 border-b border-[#C2933D]/40 print:bg-[#122216] print:text-white">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#DEAE59]">
                                <span className="w-5 h-[1px] bg-[#C2933D]" />
                                <span>Official Safari Voucher &amp; Tax Receipt</span>
                            </div>
                            <h1 className="font-serif text-4xl font-semibold tracking-[0.18em] text-white leading-none">
                                SAFARIC
                            </h1>
                            <p className="text-xs text-stone-300 font-light">
                                Kruger National Park Guided Safaris · Registered under South African Tourism Act
                            </p>
                        </div>

                        <div className="sm:text-right border-t sm:border-t-0 border-white/15 pt-4 sm:pt-0 w-full sm:w-auto">
                            <span className="inline-flex items-center gap-1.5 border border-emerald-400/50 bg-emerald-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Confirmed &amp; Secured
                            </span>

                            <div className="mt-2.5 flex sm:justify-end items-center gap-2 font-mono text-xs">
                                <span className="text-stone-400">REF:</span>
                                <strong className="text-[#EAD5A8] tracking-wider">{reference}</strong>
                                <button
                                    type="button"
                                    onClick={handleCopyRef}
                                    aria-label="Copy booking reference"
                                    className="text-stone-400 hover:text-white transition cursor-pointer print:hidden"
                                >
                                    {copied ? (
                                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    ) : (
                                        <Copy className="w-3.5 h-3.5" />
                                    )}
                                </button>
                            </div>

                            <div className="font-mono text-[10px] text-stone-400 mt-1">
                                Issued: {new Date().toLocaleDateString('en-ZA')}
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-6 sm:p-10 space-y-8">
                    {/* Payment Authorization Strip */}
                    <div className="bg-[#F7F4EC] border-l-2 border-[#1C3322] border-y border-r border-y-[#241D17]/10 border-r-[#241D17]/10 p-4 flex items-start gap-3.5">
                        <FileCheck2 className="w-5 h-5 text-[#1C3322] flex-shrink-0 mt-0.5" />
                        <div className="text-xs space-y-0.5">
                            <p className="font-semibold text-[#122216] text-sm">
                                20% Commitment Deposit Authorized
                            </p>
                            <p className="text-[#5C5349] leading-relaxed">
                                Payment verified via Paystack (<span className="font-mono text-[#122216]">{trxref}</span>). Your open 4x4 safari vehicle and registered guide are assigned for{' '}
                                <strong className="text-[#122216]">{guestName}</strong>.
                            </p>
                        </div>
                    </div>

                    {/* Trip Manifest & Routing Logistics (1px Border-Collapsed Grid) */}
                    <div className="space-y-3">
                        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A7125] font-bold">
                            01 · Trip Manifest &amp; Routing
                        </h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#241D17]/15 bg-white text-xs">
                            <div className="p-4 border-r border-b border-[#241D17]/15 space-y-1">
                                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5C5349]">
                                    <Calendar className="w-3.5 h-3.5 text-[#C2933D]" />
                                    <span>Experience &amp; Departure</span>
                                </div>
                                <p className="font-serif text-lg font-medium text-[#122216] leading-snug">
                                    {packageTitle}
                                </p>
                                <p className="font-mono text-[11px] text-[#5C5349]">
                                    Date: {safariDate}
                                </p>
                            </div>

                            <div className="p-4 border-r border-b border-[#241D17]/15 space-y-1">
                                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5C5349]">
                                    <Users className="w-3.5 h-3.5 text-[#C2933D]" />
                                    <span>Passenger Manifest</span>
                                </div>
                                <p className="font-serif text-lg font-medium text-[#122216] leading-snug">
                                    {totalExplorers} Guest{totalExplorers > 1 ? 's' : ''} Confirmed
                                </p>
                                <p className="font-mono text-[11px] text-[#5C5349]">
                                    {adults} Adult{adults > 1 ? 's' : ''}
                                    {childrenCount > 0 && ` · ${childrenCount} Children`}
                                </p>
                            </div>

                            <div className="p-4 border-r border-b border-[#241D17]/15 space-y-1">
                                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5C5349]">
                                    <MapPin className="w-3.5 h-3.5 text-[#C2933D]" />
                                    <span>Pickup &amp; Drop-off</span>
                                </div>
                                <p className="text-[#241D17]">
                                    <span className="font-mono text-[10px] uppercase text-[#5C5349] mr-1.5">
                                        Pick:
                                    </span>
                                    <span className="font-medium">{pickupPoint}</span>
                                </p>
                                <p className="text-[#241D17]">
                                    <span className="font-mono text-[10px] uppercase text-[#5C5349] mr-1.5">
                                        Drop:
                                    </span>
                                    <span className="font-medium">{dropoffPoint}</span>
                                </p>
                            </div>

                            <div className="p-4 border-r border-b border-[#241D17]/15 space-y-1">
                                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#5C5349]">
                                    <Compass className="w-3.5 h-3.5 text-[#C2933D]" />
                                    <span>Safari Route &amp; Gate</span>
                                </div>
                                <p className="font-medium text-[#122216]">{safariRoute}</p>
                                <p className="font-mono text-[11px] text-[#5C5349]">
                                    SANParks permit identification on file
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Standard Onboard Provisions */}
                    <div className="space-y-3">
                        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A7125] font-bold">
                            02 · Complimentary Onboard Provisions
                        </h2>
                        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-[#241D17]/15 bg-[#F7F4EC] text-xs">
                            {[
                                { label: 'Optics', detail: '10×42 Binoculars' },
                                { label: 'Hydration', detail: 'Chilled Spring Water' },
                                { label: 'Weather Gear', detail: 'Fleece Ponchos & Blankets' },
                                { label: 'Gate Access', detail: 'SANParks Permit Filing' },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="p-3.5 border-r border-b border-[#241D17]/15"
                                >
                                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#1C3322] font-bold">
                                        <Check className="w-3 h-3 text-[#9A7125]" />
                                        {item.label}
                                    </span>
                                    <span className="block text-[11px] text-[#5C5349] mt-0.5">
                                        {item.detail}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Financial Statement & Tax Receipt */}
                    <div className="space-y-3">
                        <h2 className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A7125] font-bold">
                            03 · Financial Statement &amp; Tax Receipt
                        </h2>

                        <div className="bg-white border border-[#241D17]/15 p-5 font-mono text-xs space-y-2.5">
                            <div className="flex justify-between text-[#5C5349]">
                                <span>TOTAL SAFARI PACKAGE ({totalExplorers} EXPLORERS)</span>
                                <span className="font-bold text-[#122216]">
                                    {formatZAR(totalSafariCost)}
                                </span>
                            </div>

                            <div className="flex justify-between text-[11px] text-[#5C5349]">
                                <span>INCLUDES 15% SOUTH AFRICAN VAT</span>
                                <span>{formatZAR(vatIncluded)}</span>
                            </div>

                            <div className="flex justify-between items-center bg-[#F7F4EC] border border-[#241D17]/15 px-3 py-2.5 text-[#1C3322] font-bold">
                                <span>DEPOSIT PAID (20% VIA PAYSTACK)</span>
                                <span>− {formatZAR(depositPaid)} [PAID]</span>
                            </div>

                            <div className="flex justify-between items-baseline pt-2 border-t border-[#241D17]/15">
                                <span className="text-[#122216] font-bold">
                                    BALANCE DUE ON ARRIVAL
                                </span>
                                <span className="font-serif text-2xl font-semibold text-[#122216]">
                                    {formatZAR(balanceDue)}
                                </span>
                            </div>

                            <p className="text-[11px] text-[#5C5349] font-sans leading-relaxed pt-2 border-t border-[#241D17]/10">
                                Remaining balance may be settled at vehicle dispatch via card terminal or cash. Unless specified as all-inclusive on your package, daily SANParks conservation fees are settled directly at Kruger gates.
                            </p>
                        </div>
                    </div>

                    {/* Dispatch Contact Bar */}
                    <div className="bg-[#F7F4EC] border border-[#241D17]/15 p-4 text-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                        <div>
                            <p className="font-semibold text-[#122216]">
                                Flight or lodge pickup adjustments?
                            </p>
                            <p className="text-[#5C5349] text-[11px]">
                                Quote reference <span className="font-mono font-semibold text-[#122216]">{reference}</span> with our Hazyview desk.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-4 text-xs font-mono">
                            <a
                                href={`https://wa.me/27836213226?text=${encodeURIComponent(
                                    `Hello SAFARIC Dispatch, referencing booking ${reference}.`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#122216] hover:text-[#9A7125] transition-colors"
                            >
                                <Phone className="w-3.5 h-3.5 text-[#C2933D]" />
                                <span>+27 83 621 3226</span>
                            </a>
                            <a
                                href="mailto:reservations@safarictours.com"
                                className="inline-flex items-center gap-1.5 text-[#122216] hover:text-[#9A7125] transition-colors"
                            >
                                <Mail className="w-3.5 h-3.5 text-[#C2933D]" />
                                <span>reservations@safarictours.com</span>
                            </a>
                        </div>
                    </div>

                    {/* Print & Return Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2 print:hidden">
                        <button
                            type="button"
                            onClick={() => window.print()}
                            className="flex-1 bg-[#122216] hover:bg-[#1C3322] text-white font-semibold py-3.5 px-6 text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <Printer className="w-4 h-4 text-[#DEAE59]" />
                            <span>Print / Save Voucher (PDF)</span>
                        </button>

                        <Link
                            href="/"
                            className="flex-1 bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-bold py-3.5 px-6 text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2"
                        >
                            <span>Return to SAFARIC</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#5C5349] print:hidden">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#1C3322] flex-shrink-0" />
                        <span>A digital copy of this voucher has been dispatched to your email.</span>
                    </div>
                </div>
            </article>
        </div>
    );
}

export default function BookingConfirmedPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#0B160E] flex items-center justify-center">
                    <div className="w-8 h-8 border-2 border-[#C2933D] border-t-transparent rounded-full animate-spin" />
                </div>
            }
        >
            <ConfirmationContent />
        </Suspense>
    );
}