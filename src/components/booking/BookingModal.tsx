'use client';

import React, { useState, useEffect } from 'react';
import { BookingFormData, BookingResponse, DocumentType } from '@/types/safari';
import { SAFARI_PACKAGES } from '@/data/packages';
import { useCurrency } from '@/context/CurrencyContext';
import { computeTotalZAR } from '@/lib/currency';
import {
    X,
    CheckCircle2,
    MessageCircle,
    AlertCircle,
    Loader2,
    CreditCard,
    ShieldCheck,
    FileText,
    MapPin,
    Users,
    Minus,
    Plus,
    Check,
} from 'lucide-react';

interface BookingModalProps {
    readonly isOpen: boolean;
    readonly onClose: () => void;
    readonly defaultPackageId?: string;
    readonly defaultDate?: string;
    readonly defaultAdults?: number;
}

interface ExtendedBookingPayload extends BookingFormData {
    dropoffPoint?: string;
}

interface ConfirmationScreenProps {
    readonly apiResult: BookingResponse;
    readonly packageTitle: string;
    readonly date: string;
    readonly adults: number;
    readonly childrenCount: number;
    readonly pickupPoint: string;
    readonly dropoffPoint: string;
    readonly idNumber: string;
    readonly idType: DocumentType;
    readonly fullName: string;
    readonly totalSafariFormatted: string;
    readonly notes?: string;
    readonly onClose: () => void;
}

function AcceptedPaymentBadges() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mr-1">
                Accepted:
            </span>
            {['Visa', 'Mastercard', 'AMEX', 'Apple Pay', 'Instant EFT'].map((label) => (
                <span
                    key={label}
                    className="px-2 py-0.5 bg-[#F7F4EC] text-[#241D17] font-mono text-[10px] border border-[#241D17]/15"
                >
                    {label}
                </span>
            ))}
        </div>
    );
}

function BookingConfirmationScreen({
                                       apiResult,
                                       packageTitle,
                                       date,
                                       adults,
                                       childrenCount,
                                       pickupPoint,
                                       dropoffPoint,
                                       idNumber,
                                       idType,
                                       fullName,
                                       totalSafariFormatted,
                                       notes,
                                       onClose,
                                   }: ConfirmationScreenProps) {
    const { format } = useCurrency();
    const [isPaying, setIsPaying] = useState(false);
    const [paymentError, setPaymentError] = useState('');

    const handleInitiatePayment = async () => {
        setIsPaying(true);
        setPaymentError('');

        try {
            const res = await fetch('/api/payments/initialize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ referenceNumber: apiResult.referenceNumber }),
            });

            const data = await res.json();
            if (!res.ok || !data.authorizationUrl) {
                setPaymentError(data.error || 'Failed to initialize payment gateway.');
                setIsPaying(false);
                return;
            }

            window.location.href = data.authorizationUrl;
        } catch {
            setPaymentError('Could not launch payment gateway.');
            setIsPaying(false);
        }
    };

    const dispatchWhatsApp = () => {
        const docLabel = idType === 'sa_id' ? 'SA ID' : 'Passport';
        const childManifest = childrenCount > 0 ? `, ${childrenCount} Children` : '';
        const msg =
            `*New Safaric Reservation (%23${apiResult.referenceNumber})*%0A%0A` +
            `*Name:* ${encodeURIComponent(fullName)}%0A` +
            `*ID / Passport:* ${encodeURIComponent(idNumber)} (${docLabel})%0A` +
            `*Experience:* ${encodeURIComponent(packageTitle)}%0A` +
            `*Date:* ${date}%0A` +
            `*Party:* ${adults} Adults${childManifest}%0A` +
            `*Pickup:* ${encodeURIComponent(pickupPoint)}%0A` +
            `*Drop-off:* ${encodeURIComponent(dropoffPoint)}%0A` +
            `*Total Quote:* ${encodeURIComponent(totalSafariFormatted)}%0A` +
            `*Deposit (20%):* ${encodeURIComponent(format(apiResult.depositZAR))}%0A` +
            `*Notes:* ${encodeURIComponent(notes || 'None')}`;

        window.open(`https://wa.me/27836213226?text=${msg}`, '_blank');
        onClose();
    };

    return (
        <div className="p-6 sm:p-8 space-y-6 text-[#241D17]">
            <div className="text-center space-y-2 pb-5 border-b border-[#241D17]/10">
                <div className="w-12 h-12 border border-[#1C3322]/20 bg-[#F7F4EC] text-[#1C3322] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 text-[#1C3322]" />
                </div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#9A7125]">
                    Hold Reference #{apiResult.referenceNumber}
                </span>
                <h4 className="font-serif text-3xl font-medium text-[#122216]">
                    Reservation Hold Confirmed
                </h4>
                <p className="text-xs text-[#5C5349] max-w-md mx-auto leading-relaxed">
                    Secure your open 4x4 vehicle and accredited nature guide with a 20% commitment deposit.
                </p>
            </div>

            {paymentError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>{paymentError}</span>
                </div>
            )}

            {/* Manifest Summary Ledger */}
            <div className="bg-[#F7F4EC] border border-[#241D17]/15 p-5 text-xs font-mono space-y-2">
                <div className="flex justify-between gap-4 pb-2 border-b border-[#241D17]/10">
                    <span className="text-[#5C5349]">EXPERIENCE</span>
                    <span className="font-bold text-[#122216] text-right">{packageTitle}</span>
                </div>
                <div className="flex justify-between gap-4">
                    <span className="text-[#5C5349]">DEPARTURE</span>
                    <span className="text-[#241D17]">{date}</span>
                </div>
                <div className="flex justify-between gap-4">
                    <span className="text-[#5C5349]">PARTY</span>
                    <span className="text-[#241D17]">
                        {adults} Adult{adults > 1 ? 's' : ''}
                        {childrenCount > 0 && ` + ${childrenCount} Child${childrenCount > 1 ? 'ren' : ''}`}
                    </span>
                </div>
                <div className="flex justify-between gap-4">
                    <span className="text-[#5C5349]">PICKUP</span>
                    <span className="text-[#241D17] text-right">{pickupPoint}</span>
                </div>
                <div className="flex justify-between gap-4">
                    <span className="text-[#5C5349]">DROP-OFF</span>
                    <span className="text-[#241D17] text-right">{dropoffPoint}</span>
                </div>
                <div className="flex justify-between gap-4">
                    <span className="text-[#5C5349]">GATE PERMIT ID</span>
                    <span className="text-[#241D17]">
                        {idNumber} ({idType === 'sa_id' ? 'SA ID' : 'Passport'})
                    </span>
                </div>

                <div className="pt-2 mt-2 border-t border-[#241D17]/15 space-y-1.5">
                    <div className="flex justify-between">
                        <span className="text-[#5C5349]">TOTAL SAFARI COST</span>
                        <span className="font-bold text-[#122216]">{totalSafariFormatted}</span>
                    </div>
                    <div className="flex justify-between text-[#122216] font-bold bg-[#EAE3D2]/70 px-2.5 py-2">
                        <span>DEPOSIT REQUIRED (20%)</span>
                        <span>{format(apiResult.depositZAR)}</span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[#5C5349] px-1">
                        <span>BALANCE DUE ON ARRIVAL</span>
                        <span className="text-[#241D17]">{format(apiResult.balanceZAR)}</span>
                    </div>
                </div>
            </div>

            {/* Payment & WhatsApp Actions */}
            <div className="space-y-3">
                <button
                    type="button"
                    onClick={handleInitiatePayment}
                    disabled={isPaying}
                    className="w-full bg-[#122216] hover:bg-[#1C3322] text-white font-semibold py-4 px-6 text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                    {isPaying ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin text-[#DEAE59]" />
                            <span>Redirecting to Paystack...</span>
                        </>
                    ) : (
                        <>
                            <CreditCard className="w-4 h-4 text-[#DEAE59]" />
                            <span>Pay 20% Deposit ({format(apiResult.depositZAR)})</span>
                        </>
                    )}
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5C5349]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1C3322] flex-shrink-0" />
                    <span>Encrypted checkout via Paystack · Instant booking confirmation</span>
                </div>

                <AcceptedPaymentBadges />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2">
                    <button
                        type="button"
                        onClick={dispatchWhatsApp}
                        className="sm:col-span-2 border border-[#1C3322] text-[#1C3322] hover:bg-[#1C3322] hover:text-white font-semibold py-3 px-4 text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Hold to WhatsApp Desk</span>
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="bg-[#F7F4EC] hover:bg-[#EAE3D2] text-[#241D17] font-semibold py-3 px-4 text-xs uppercase tracking-[0.14em] transition cursor-pointer"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

interface BookingFormViewProps {
    readonly packageId: string;
    readonly setPackageId: (id: string) => void;
    readonly date: string;
    readonly setDate: (date: string) => void;
    readonly adults: number;
    readonly setAdults: (adults: number) => void;
    readonly childrenCount: number;
    readonly setChildrenCount: (count: number) => void;
    readonly pickupPoint: string;
    readonly setPickupPoint: (pickup: string) => void;
    readonly dropoffPoint: string;
    readonly setDropoffPoint: (dropoff: string) => void;
    readonly includeBreakfast: boolean;
    readonly setIncludeBreakfast: (include: boolean) => void;
    readonly includeLensRental: boolean;
    readonly setIncludeLensRental: (include: boolean) => void;
    readonly fullName: string;
    readonly setFullName: (name: string) => void;
    readonly email: string;
    readonly setEmail: (email: string) => void;
    readonly phone: string;
    readonly setPhone: (phone: string) => void;
    readonly notes: string;
    readonly setNotes: (notes: string) => void;
    readonly idType: DocumentType;
    readonly setIdType: (type: DocumentType) => void;
    readonly idNumber: string;
    readonly setIdNumber: (num: string) => void;
    readonly nationality: string;
    readonly setNationality: (nat: string) => void;
    readonly loading: boolean;
    readonly errorMessage: string;
    readonly onSubmit: (e: React.SyntheticEvent) => void;
}

const INPUT_CLASS =
    'w-full min-h-[44px] px-3 py-2 text-sm sm:text-xs text-[#241D17] bg-white placeholder:text-stone-400 font-medium border border-[#241D17]/20 focus:border-[#122216] focus:outline-none transition-colors';

function BookingFormView(props: BookingFormViewProps) {
    const { format } = useCurrency();
    const currentPkg = SAFARI_PACKAGES.find((p) => p.id === props.packageId) || SAFARI_PACKAGES[0];

    const computedZAR = computeTotalZAR({
        basePriceZAR: currentPkg.basePriceZAR,
        isVehicleRate: currentPkg.isVehicleRate,
        adults: props.adults,
        children: props.childrenCount,
        includeBreakfast: props.includeBreakfast,
        includeLensRental: props.includeLensRental,
    });

    const totalPartyCount = props.adults + props.childrenCount;
    const estimatedDeposit = Math.round(computedZAR * 0.2);
    const estimatedBalance = computedZAR - estimatedDeposit;

    return (
        <form onSubmit={props.onSubmit} className="p-5 sm:p-7 space-y-6 text-[#241D17]">
            {props.errorMessage && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>{props.errorMessage}</span>
                </div>
            )}

            {/* Complimentary Inclusions Strip */}
            <div className="bg-[#F7F4EC] border border-[#241D17]/15 p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#1C3322]">
                    <span className="uppercase tracking-[0.16em] text-[#9A7125] font-semibold">
                        Standard Onboard:
                    </span>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        {['10×42 Optics', 'Spring Water', 'Fleece Ponchos', 'Gate Clearance'].map(
                            (item) => (
                                <span key={item} className="inline-flex items-center gap-1">
                                    <Check className="w-3 h-3 text-[#9A7125]" />
                                    {item}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </div>

            {/* 01. Experience & Date */}
            <div className="space-y-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#122216] font-bold">
                    01 · Safari Experience &amp; Date
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label htmlFor="select-package" className="sr-only">
                            Safari Package
                        </label>
                        <select
                            id="select-package"
                            value={props.packageId}
                            onChange={(e) => props.setPackageId(e.target.value)}
                            className={`${INPUT_CLASS} cursor-pointer`}
                        >
                            {SAFARI_PACKAGES.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.title} ({format(p.basePriceZAR)}{' '}
                                    {p.isVehicleRate ? 'vehicle' : '/ pp'})
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="select-date" className="sr-only">
                            Safari Date
                        </label>
                        <input
                            id="select-date"
                            type="date"
                            required
                            value={props.date}
                            onChange={(e) => props.setDate(e.target.value)}
                            className={INPUT_CLASS}
                        />
                    </div>
                </div>
            </div>

            {/* 02. Party & Logistics */}
            <div className="space-y-3 pt-4 border-t border-[#241D17]/10">
                <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#122216] font-bold">
                        02 · Party Size &amp; Transfers
                    </span>
                    <span className="font-mono text-[11px] text-[#9A7125] inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {totalPartyCount} Explorer{totalPartyCount > 1 ? 's' : ''}
                    </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-[#FDFBF7] border border-[#241D17]/15 p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-2">
                            Adults (12+ yrs)
                        </span>
                        <div className="flex items-center justify-between bg-white border border-[#241D17]/20">
                            <button
                                type="button"
                                onClick={() => props.setAdults(Math.max(1, props.adults - 1))}
                                className="w-10 h-9 flex items-center justify-center text-[#122216] hover:bg-[#F7F4EC] cursor-pointer transition"
                                aria-label="Decrease Adults"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-sm font-bold text-[#122216]">
                                {props.adults}
                            </span>
                            <button
                                type="button"
                                onClick={() => props.setAdults(Math.min(20, props.adults + 1))}
                                className="w-10 h-9 flex items-center justify-center text-[#122216] hover:bg-[#F7F4EC] cursor-pointer transition"
                                aria-label="Increase Adults"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    <div className="bg-[#FDFBF7] border border-[#241D17]/15 p-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-2">
                            Children (4–11 yrs)
                        </span>
                        <div className="flex items-center justify-between bg-white border border-[#241D17]/20">
                            <button
                                type="button"
                                onClick={() =>
                                    props.setChildrenCount(Math.max(0, props.childrenCount - 1))
                                }
                                className="w-10 h-9 flex items-center justify-center text-[#122216] hover:bg-[#F7F4EC] cursor-pointer transition"
                                aria-label="Decrease Children"
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono text-sm font-bold text-[#122216]">
                                {props.childrenCount}
                            </span>
                            <button
                                type="button"
                                onClick={() =>
                                    props.setChildrenCount(Math.min(10, props.childrenCount + 1))
                                }
                                className="w-10 h-9 flex items-center justify-center text-[#122216] hover:bg-[#F7F4EC] cursor-pointer transition"
                                aria-label="Increase Children"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label
                            htmlFor="select-pickup"
                            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                        >
                            <MapPin className="w-3 h-3 text-[#C2933D]" />
                            <span>Pickup Location</span>
                        </label>
                        <select
                            id="select-pickup"
                            value={props.pickupPoint}
                            onChange={(e) => props.setPickupPoint(e.target.value)}
                            className={`${INPUT_CLASS} cursor-pointer`}
                        >
                            <option value="Hippo Hollow Country Estate (Hazyview)">
                                Hippo Hollow Country Estate (Hazyview)
                            </option>
                            <option value="Perry's Bridge Hollow Boutique Hotel (Hazyview)">
                                Perry&apos;s Bridge Hollow Boutique Hotel (Hazyview)
                            </option>
                            <option value="Hazyview Lodge / Hotel">Other Hazyview Lodge / Hotel</option>
                            <option value="Phabeni Gate (Kruger)">Phabeni Gate (Kruger)</option>
                            <option value="Paul Kruger Gate (Skukuza side)">
                                Paul Kruger Gate (Skukuza side)
                            </option>
                            <option value="Numbi Gate">Numbi Gate</option>
                            <option value="Malelane / Southern Zone">
                                Malelane / Southern Lodge
                            </option>
                            <option value="KMIA Nelspruit Airport">KMIA Airport (Mbombela)</option>
                            <option value="Other">Other (Mention in notes)</option>
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="select-dropoff"
                            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                        >
                            <MapPin className="w-3 h-3 text-stone-400" />
                            <span>Drop-off Location</span>
                        </label>
                        <select
                            id="select-dropoff"
                            value={props.dropoffPoint}
                            onChange={(e) => props.setDropoffPoint(e.target.value)}
                            className={`${INPUT_CLASS} cursor-pointer`}
                        >
                            <option value="Same as Pickup Location">Same as Pickup Location</option>
                            <option value="Hippo Hollow Country Estate (Hazyview)">
                                Hippo Hollow Country Estate (Hazyview)
                            </option>
                            <option value="Perry's Bridge Hollow Boutique Hotel (Hazyview)">
                                Perry&apos;s Bridge Hollow Boutique Hotel (Hazyview)
                            </option>
                            <option value="Hazyview Lodge / Hotel">Other Hazyview Lodge / Hotel</option>
                            <option value="Paul Kruger Gate Rest Point">
                                Paul Kruger Gate Rest Point
                            </option>
                            <option value="Skukuza Camp Inside Kruger">
                                Skukuza Camp Inside Kruger
                            </option>
                            <option value="KMIA Nelspruit Airport Shuttle">
                                KMIA Airport Shuttle
                            </option>
                            <option value="Other">Other (Specify in notes)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* 03. Optional Add-ons */}
            <div className="space-y-3 pt-4 border-t border-[#241D17]/10">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#122216] font-bold">
                    03 · Optional Field Add-ons
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <label
                        htmlFor="addon-breakfast"
                        className={`flex items-center gap-3 p-3.5 border cursor-pointer transition ${
                            props.includeBreakfast
                                ? 'border-[#122216] bg-[#F7F4EC]'
                                : 'border-[#241D17]/15 bg-white hover:border-[#C2933D]'
                        }`}
                    >
                        <input
                            id="addon-breakfast"
                            type="checkbox"
                            checked={props.includeBreakfast}
                            onChange={(e) => props.setIncludeBreakfast(e.target.checked)}
                            className="w-4 h-4 accent-[#122216] cursor-pointer"
                        />
                        <span>
                            <span className="font-semibold block text-[#122216]">
                                Full Bush Breakfast Stop
                            </span>
                            <span className="font-mono text-[11px] text-[#5C5349]">
                                +{format(180)} per explorer
                            </span>
                        </span>
                    </label>

                    <label
                        htmlFor="addon-lens"
                        className={`flex items-center gap-3 p-3.5 border cursor-pointer transition ${
                            props.includeLensRental
                                ? 'border-[#122216] bg-[#F7F4EC]'
                                : 'border-[#241D17]/15 bg-white hover:border-[#C2933D]'
                        }`}
                    >
                        <input
                            id="addon-lens"
                            type="checkbox"
                            checked={props.includeLensRental}
                            onChange={(e) => props.setIncludeLensRental(e.target.checked)}
                            className="w-4 h-4 accent-[#122216] cursor-pointer"
                        />
                        <span>
                            <span className="font-semibold block text-[#122216]">
                                Telephoto Lens Hire
                            </span>
                            <span className="font-mono text-[11px] text-[#5C5349]">
                                +{format(650)} / day rental
                            </span>
                        </span>
                    </label>
                </div>
            </div>

            {/* 04. Guest Contact */}
            <div className="space-y-3 pt-4 border-t border-[#241D17]/10">
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#122216] font-bold">
                    04 · Lead Explorer Contact
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                        id="input-fullname"
                        type="text"
                        required
                        placeholder="Full Name *"
                        aria-label="Full Name"
                        value={props.fullName}
                        onChange={(e) => props.setFullName(e.target.value)}
                        className={INPUT_CLASS}
                    />
                    <input
                        id="input-email"
                        type="email"
                        required
                        placeholder="Email Address *"
                        aria-label="Email Address"
                        value={props.email}
                        onChange={(e) => props.setEmail(e.target.value)}
                        className={INPUT_CLASS}
                    />
                    <input
                        id="input-phone"
                        type="tel"
                        required
                        placeholder="WhatsApp / Phone *"
                        aria-label="WhatsApp or Phone"
                        value={props.phone}
                        onChange={(e) => props.setPhone(e.target.value)}
                        className={INPUT_CLASS}
                    />
                </div>
            </div>

            {/* 05. SANParks Gate Permit ID */}
            <div className="bg-[#F7F4EC] p-4 border border-[#C2933D]/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#122216]">
                        <FileText className="w-3.5 h-3.5 text-[#9A7125]" />
                        <span>05 · SANParks Gate Permit ID</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#9A7125]">
                        Mandatory for Kruger Entry
                    </span>
                </div>
                <p className="text-[11px] text-[#5C5349] leading-relaxed">
                    SANParks gate control requires an official SA ID or passport number linked to your safari entry permit.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                        <label
                            htmlFor="select-idtype"
                            className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                        >
                            Document Type
                        </label>
                        <select
                            id="select-idtype"
                            value={props.idType}
                            onChange={(e) => {
                                const val = e.target.value as DocumentType;
                                props.setIdType(val);
                                if (val === 'sa_id') {
                                    props.setNationality('South African');
                                }
                            }}
                            className={`${INPUT_CLASS} cursor-pointer`}
                        >
                            <option value="passport">International Passport</option>
                            <option value="sa_id">South African ID</option>
                        </select>
                    </div>

                    <div>
                        <label
                            htmlFor="input-idnumber"
                            className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                        >
                            {props.idType === 'sa_id' ? '13-Digit SA ID *' : 'Passport Number *'}
                        </label>
                        <input
                            id="input-idnumber"
                            type="text"
                            required
                            placeholder={props.idType === 'sa_id' ? '9001015009087' : 'A12345678'}
                            value={props.idNumber}
                            onChange={(e) => props.setIdNumber(e.target.value)}
                            className={INPUT_CLASS}
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="input-nationality"
                            className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                        >
                            Nationality *
                        </label>
                        <input
                            id="input-nationality"
                            type="text"
                            required
                            placeholder="e.g. British, German, SA"
                            value={props.nationality}
                            onChange={(e) => props.setNationality(e.target.value)}
                            className={INPUT_CLASS}
                        />
                    </div>
                </div>
            </div>

            {/* Notes */}
            <div>
                <label
                    htmlFor="input-notes"
                    className="block font-mono text-[10px] uppercase tracking-wider text-[#5C5349] mb-1"
                >
                    Lodge, Dietary or Flight Notes (Optional)
                </label>
                <textarea
                    id="input-notes"
                    rows={2}
                    placeholder="Room preferences at Hippo Hollow or Perry's Bridge Hollow, dietary notes, KMIA flight times..."
                    value={props.notes}
                    onChange={(e) => props.setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-sm sm:text-xs text-[#241D17] bg-white placeholder:text-stone-400 border border-[#241D17]/20 focus:border-[#122216] focus:outline-none"
                />
            </div>

            {/* Live Pricing Ledger & Submit */}
            <div className="bg-[#122216] text-white p-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-stone-300 font-mono">
                    <span>ESTIMATED TOTAL</span>
                    <span className="text-white text-sm font-semibold">{format(computedZAR)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#DEAE59] font-mono font-bold">
                    <span>20% DEPOSIT TO HOLD VEHICLE</span>
                    <span className="text-base">{format(estimatedDeposit)}</span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-stone-400 font-mono pb-2 border-b border-white/10">
                    <span>80% BALANCE DUE ON ARRIVAL</span>
                    <span>{format(estimatedBalance)}</span>
                </div>

                <button
                    type="submit"
                    disabled={props.loading}
                    className="w-full mt-2 bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-bold py-3.5 px-6 text-xs uppercase tracking-[0.18em] transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                    {props.loading ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Creating Reservation Hold...</span>
                        </>
                    ) : (
                        <span>Reserve Safari Hold</span>
                    )}
                </button>
            </div>
        </form>
    );
}

export default function BookingModal({
                                         isOpen,
                                         onClose,
                                         defaultPackageId,
                                         defaultDate,
                                         defaultAdults = 2,
                                     }: BookingModalProps) {
    const { format } = useCurrency();
    const [packageId, setPackageId] = useState(defaultPackageId || SAFARI_PACKAGES[0].id);
    const [date, setDate] = useState(defaultDate || '');
    const [adults, setAdults] = useState(defaultAdults);
    const [childrenCount, setChildrenCount] = useState(0);
    const [pickupPoint, setPickupPoint] = useState('Hippo Hollow Country Estate (Hazyview)');
    const [dropoffPoint, setDropoffPoint] = useState('Same as Pickup Location');
    const [includeBreakfast, setIncludeBreakfast] = useState(false);
    const [includeLensRental, setIncludeLensRental] = useState(false);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [notes, setNotes] = useState('');
    const [idType, setIdType] = useState<DocumentType>('passport');
    const [idNumber, setIdNumber] = useState('');
    const [nationality, setNationality] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [apiResult, setApiResult] = useState<BookingResponse | null>(null);

    // Sync props cleanly whenever the modal opens with a newly selected package, date, or party size
    useEffect(() => {
        if (!isOpen) return;
        if (defaultPackageId) setPackageId(defaultPackageId);
        if (defaultDate) setDate(defaultDate);
        if (defaultAdults) setAdults(defaultAdults);
    }, [isOpen, defaultPackageId, defaultDate, defaultAdults]);

    // Lock body scroll and support Escape key close while open
    useEffect(() => {
        if (!isOpen) return;
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setApiResult(null);
                setErrorMessage('');
                onClose();
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKey);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const currentPkg = SAFARI_PACKAGES.find((p) => p.id === packageId) || SAFARI_PACKAGES[0];
    const totalZAR = computeTotalZAR({
        basePriceZAR: currentPkg.basePriceZAR,
        isVehicleRate: currentPkg.isVehicleRate,
        adults,
        children: childrenCount,
        includeBreakfast,
        includeLensRental,
    });

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault();
        setLoading(true);
        setErrorMessage('');

        const payload: ExtendedBookingPayload = {
            packageId,
            date,
            adults,
            children: childrenCount,
            pickupPoint,
            dropoffPoint,
            includeBreakfast,
            includeLensRental,
            fullName,
            email,
            phone,
            notes,
            idType,
            idNumber,
            nationality,
        };

        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            const data = await res.json();
            if (!res.ok) {
                setErrorMessage(data.error || 'Could not create reservation hold.');
                setLoading(false);
                return;
            }

            setApiResult(data);
        } catch {
            setErrorMessage('Network error while submitting reservation.');
        } finally {
            setLoading(false);
        }
    };

    const handleResetAndClose = () => {
        setApiResult(null);
        setErrorMessage('');
        onClose();
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="SAFARIC Reservation Engine"
            onClick={(e) => {
                if (e.target === e.currentTarget) handleResetAndClose();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4 overflow-y-auto"
        >
            <div className="relative w-full max-w-2xl bg-[#FDFBF7] border border-[#C2933D]/50 shadow-2xl max-h-[92vh] overflow-y-auto my-auto">
                {/* Modal Top Bar */}
                <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#122216] text-white border-b border-[#C2933D]/30">
                    <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-[#DEAE59]">
                            SAFARIC · Hazyview &amp; Kruger
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-medium">
                            {apiResult ? 'Reservation Summary' : 'Reserve Your Expedition'}
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={handleResetAndClose}
                        aria-label="Close booking modal"
                        className="p-2 border border-white/15 hover:border-[#DEAE59] text-stone-300 hover:text-white transition cursor-pointer"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {apiResult ? (
                    <BookingConfirmationScreen
                        apiResult={apiResult}
                        packageTitle={currentPkg.title}
                        date={date}
                        adults={adults}
                        childrenCount={childrenCount}
                        pickupPoint={pickupPoint}
                        dropoffPoint={dropoffPoint}
                        idNumber={idNumber}
                        idType={idType}
                        fullName={fullName}
                        totalSafariFormatted={format(totalZAR)}
                        notes={notes}
                        onClose={handleResetAndClose}
                    />
                ) : (
                    <BookingFormView
                        packageId={packageId}
                        setPackageId={setPackageId}
                        date={date}
                        setDate={setDate}
                        adults={adults}
                        setAdults={setAdults}
                        childrenCount={childrenCount}
                        setChildrenCount={setChildrenCount}
                        pickupPoint={pickupPoint}
                        setPickupPoint={setPickupPoint}
                        dropoffPoint={dropoffPoint}
                        setDropoffPoint={setDropoffPoint}
                        includeBreakfast={includeBreakfast}
                        setIncludeBreakfast={setIncludeBreakfast}
                        includeLensRental={includeLensRental}
                        setIncludeLensRental={setIncludeLensRental}
                        fullName={fullName}
                        setFullName={setFullName}
                        email={email}
                        setEmail={setEmail}
                        phone={phone}
                        setPhone={setPhone}
                        notes={notes}
                        setNotes={setNotes}
                        idType={idType}
                        setIdType={setIdType}
                        idNumber={idNumber}
                        setIdNumber={setIdNumber}
                        nationality={nationality}
                        setNationality={setNationality}
                        loading={loading}
                        errorMessage={errorMessage}
                        onSubmit={handleSubmit}
                    />
                )}
            </div>
        </div>
    );
}