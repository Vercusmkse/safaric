'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search,
    RefreshCw,
    MessageCircle,
    Calendar,
    Users,
    MapPin,
    Lock,
    CheckCircle2,
    Clock,
    Download,
    Copy,
    Check,
    ArrowUpRight,
    FileText,
    LogOut,
    Banknote,
} from 'lucide-react';

interface BookingRecord {
    id: string;
    reference_number: string;
    package_id: string;
    package_title: string;
    safari_date: string;
    adults: number;
    children: number;
    residency: string;
    pickup_point: string;
    full_name: string;
    email: string;
    phone: string;
    notes: string;
    safari_total_zar: number;
    deposit_zar: number;
    balance_zar: number;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    created_at: string;
}

const STATUS_STYLES: Record<BookingRecord['status'], string> = {
    pending: 'bg-amber-950/80 text-amber-300 border-amber-600/50',
    confirmed: 'bg-emerald-950/80 text-emerald-300 border-emerald-600/50',
    completed: 'bg-sky-950/80 text-sky-300 border-sky-600/50',
    cancelled: 'bg-rose-950/80 text-rose-300 border-rose-600/50',
};

export default function AdminPortal() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [pinInput, setPinInput] = useState('');
    const [pinError, setPinError] = useState(false);

    const [bookings, setBookings] = useState<BookingRecord[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [copiedRef, setCopiedRef] = useState<string | null>(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [refreshKey, setRefreshKey] = useState(0);
    const [sastClock, setSastClock] = useState('');

    // Live Hazyview SAST Clock
    useEffect(() => {
        const tick = () => {
            try {
                setSastClock(
                    new Intl.DateTimeFormat('en-ZA', {
                        timeZone: 'Africa/Johannesburg',
                        hour: '2-digit',
                        minute: '2-digit',
                        hour12: false,
                    }).format(new Date())
                );
            } catch {
                setSastClock('');
            }
        };
        tick();
        const interval = setInterval(tick, 30000);
        return () => clearInterval(interval);
    }, []);

    // 1. Check stored session on mount without triggering synchronous setState
    useEffect(() => {
        const storedPin = sessionStorage.getItem('safaric_admin_pin');
        if (storedPin) {
            const timer = setTimeout(() => {
                setPinInput(storedPin);
                setIsAuthenticated(true);
            }, 0);
            return () => clearTimeout(timer);
        }
    }, []);

    // 2. Fetch bookings asynchronously when authenticated or filters change
    useEffect(() => {
        if (!isAuthenticated) return;
        const pin = sessionStorage.getItem('safaric_admin_pin') || pinInput;
        if (!pin) return;

        let cancelled = false;

        const executeFetch = async () => {
            await Promise.resolve();
            if (cancelled) return;

            setIsLoading(true);
            try {
                const url = `/api/admin/bookings?status=${filterStatus}&search=${encodeURIComponent(searchTerm)}`;
                const res = await fetch(url, {
                    headers: { 'x-admin-pin': pin },
                });

                if (cancelled) return;

                if (res.ok) {
                    const data = await res.json();
                    setBookings(data.bookings || []);
                    setPinError(false);
                } else if (res.status === 401) {
                    setIsAuthenticated(false);
                    setPinError(true);
                    sessionStorage.removeItem('safaric_admin_pin');
                }
            } catch (err) {
                console.error('Fetch bookings error:', err);
            } finally {
                if (!cancelled) {
                    setIsLoading(false);
                }
            }
        };

        executeFetch();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated, pinInput, filterStatus, searchTerm, refreshKey]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        sessionStorage.setItem('safaric_admin_pin', pinInput);
        setIsAuthenticated(true);
        setRefreshKey((prev) => prev + 1);
    };

    const updateStatus = async (id: string, newStatus: string) => {
        const pin = sessionStorage.getItem('safaric_admin_pin') || pinInput;
        setUpdatingId(id);
        try {
            const res = await fetch(`/api/admin/bookings/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'x-admin-pin': pin,
                },
                body: JSON.stringify({ status: newStatus }),
            });

            if (res.ok) {
                setBookings((prev) =>
                    prev.map((b) =>
                        b.id === id ? { ...b, status: newStatus as BookingRecord['status'] } : b
                    )
                );
            }
        } catch (err) {
            console.error('Status update failed:', err);
        } finally {
            setUpdatingId(null);
        }
    };

    const copyReference = async (ref: string) => {
        try {
            await navigator.clipboard.writeText(ref);
            setCopiedRef(ref);
            setTimeout(() => setCopiedRef(null), 1800);
        } catch {
            // Clipboard fallback ignored
        }
    };

    const exportCSV = () => {
        if (!bookings.length) return;
        const headers = [
            'Reference',
            'Safari Date',
            'Status',
            'Guest Name',
            'Phone',
            'Email',
            'Residency',
            'Package',
            'Adults',
            'Children',
            'Pickup',
            'Total ZAR',
            'Deposit ZAR',
            'Balance ZAR',
            'Notes',
        ];
        const escapeCell = (val: unknown) =>
            `"${String(val ?? '').replace(/"/g, '""')}"`;
        const rows = bookings.map((b) =>
            [
                b.reference_number,
                b.safari_date,
                b.status,
                b.full_name,
                b.phone,
                b.email,
                b.residency,
                b.package_title,
                b.adults,
                b.children,
                b.pickup_point,
                b.safari_total_zar,
                b.deposit_zar,
                b.balance_zar,
                b.notes,
            ]
                .map(escapeCell)
                .join(',')
        );
        const csv = [headers.join(','), ...rows].join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `safaric-manifest-${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        URL.revokeObjectURL(url);
    };

    const openGuestWhatsApp = (booking: BookingRecord) => {
        const cleanPhone = booking.phone.replace(/[^0-9]/g, '');
        const message = `Hello ${booking.full_name}, this is SAFARIC Kruger Operations regarding your reservation (${booking.reference_number}) for the ${booking.package_title} on ${booking.safari_date}.`;
        window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, '_blank');
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-[#0B160E] safari-grain flex items-center justify-center p-4">
                <form
                    onSubmit={handleLogin}
                    className="bg-[#122216] border border-[#C2933D]/40 p-8 sm:p-10 max-w-md w-full shadow-2xl space-y-6 text-white"
                >
                    <div className="space-y-3 border-b border-white/10 pb-6">
                        <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#DEAE59]">
                                SAFARIC · Restricted
                            </span>
                            <div className="w-9 h-9 border border-[#C2933D]/40 bg-[#0B160E] flex items-center justify-center text-[#DEAE59]">
                                <Lock className="w-4 h-4" />
                            </div>
                        </div>
                        <h1 className="font-serif text-3xl font-medium text-white">
                            Operations Dispatch
                        </h1>
                        <p className="text-xs text-stone-400 font-light">
                            Enter your Kruger operations PIN to access live manifests and vehicle dispatch.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="admin-pin"
                            className="block font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400"
                        >
                            Authorization PIN
                        </label>
                        <input
                            id="admin-pin"
                            type="password"
                            placeholder="••••••••"
                            value={pinInput}
                            onChange={(e) => setPinInput(e.target.value)}
                            required
                            autoFocus
                            className="w-full bg-[#0B160E] border border-white/20 focus:border-[#C2933D] px-4 py-3 text-sm font-mono tracking-widest text-white focus:outline-none transition-colors"
                        />
                        {pinError && (
                            <span className="text-xs font-mono text-rose-400 block pt-1">
                                Invalid PIN. Access denied.
                            </span>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-bold py-3.5 text-xs uppercase tracking-[0.18em] transition cursor-pointer"
                    >
                        Authenticate Desk
                    </button>

                    <div className="pt-2 text-center">
                        <Link
                            href="/"
                            className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-400 hover:text-[#EAD5A8] transition-colors"
                        >
                            ← Return to Public Site
                        </Link>
                    </div>
                </form>
            </div>
        );
    }

    const activeBookings = bookings.filter((b) => b.status !== 'cancelled');
    const pendingCount = bookings.filter((b) => b.status === 'pending').length;
    const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;
    const activeDepositsZAR = activeBookings.reduce((sum, b) => sum + Number(b.deposit_zar || 0), 0);

    return (
        <div className="min-h-screen bg-[#0B160E] text-stone-100 safari-grain">
            {/* Top Architectural Bar */}
            <header className="bg-[#122216] border-b border-[#C2933D]/25">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#DEAE59]">
                            <span>Internal Operations Portal</span>
                            {sastClock && (
                                <>
                                    <span className="text-white/20">|</span>
                                    <span className="text-stone-300">HAZYVIEW {sastClock} SAST</span>
                                </>
                            )}
                        </div>
                        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-white mt-1">
                            SAFARIC Reservation Dispatch
                        </h1>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                        <button
                            type="button"
                            onClick={exportCSV}
                            disabled={bookings.length === 0}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-white/20 hover:border-[#C2933D] text-stone-200 hover:text-[#EAD5A8] font-mono text-[11px] uppercase tracking-wider transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Download className="w-3.5 h-3.5" />
                            <span>Export CSV</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setRefreshKey((prev) => prev + 1)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C3322] border border-[#C2933D]/40 hover:border-[#DEAE59] text-white font-mono text-[11px] uppercase tracking-wider transition cursor-pointer"
                        >
                            <RefreshCw className={`w-3.5 h-3.5 text-[#DEAE59] ${isLoading ? 'animate-spin' : ''}`} />
                            <span>Refresh</span>
                        </button>

                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 px-3.5 py-2 border border-white/15 hover:border-white/40 text-stone-300 hover:text-white font-mono text-[11px] uppercase tracking-wider transition"
                        >
                            <span>Live Site</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                            type="button"
                            onClick={() => {
                                sessionStorage.removeItem('safaric_admin_pin');
                                setIsAuthenticated(false);
                            }}
                            aria-label="Log out of operations portal"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-rose-500/30 text-rose-300 hover:bg-rose-950/60 font-mono text-[11px] uppercase tracking-wider transition cursor-pointer"
                        >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Exit</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                {/* Architectural KPI Ledger */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15 bg-[#122216]">
                    <div className="card-rule-sweep p-6">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-3">
                            <span>Total Manifests</span>
                            <Calendar className="w-4 h-4 text-[#C2933D]" />
                        </div>
                        <div className="font-serif text-4xl font-medium text-white">{bookings.length}</div>
                    </div>

                    <div className="card-rule-sweep p-6">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400/90 mb-3">
                            <span>Awaiting Hold</span>
                            <Clock className="w-4 h-4" />
                        </div>
                        <div className="font-serif text-4xl font-medium text-amber-300">{pendingCount}</div>
                    </div>

                    <div className="card-rule-sweep p-6">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400/90 mb-3">
                            <span>Confirmed Drives</span>
                            <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div className="font-serif text-4xl font-medium text-emerald-300">{confirmedCount}</div>
                    </div>

                    <div className="card-rule-sweep p-6">
                        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#DEAE59] mb-3">
                            <span>Active Deposits (ZAR)</span>
                            <Banknote className="w-4 h-4" />
                        </div>
                        <div className="font-serif text-4xl font-medium text-[#EAD5A8]">
                            R {activeDepositsZAR.toLocaleString()}
                        </div>
                    </div>
                </div>

                {/* Filter & Search Command Bar */}
                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-[#122216] p-4 border border-white/15">
                    <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
                            <button
                                key={st}
                                type="button"
                                onClick={() => setFilterStatus(st)}
                                className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition whitespace-nowrap cursor-pointer border ${
                                    filterStatus === st
                                        ? 'bg-[#C2933D] text-[#122216] border-[#C2933D] font-bold'
                                        : 'bg-[#0B160E] text-stone-300 border-white/10 hover:border-[#C2933D]/50 hover:text-white'
                                }`}
                            >
                                {st}
                            </button>
                        ))}
                    </div>

                    <div className="relative w-full md:w-80">
                        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                            type="text"
                            placeholder="Search name, ref, or phone..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-[#0B160E] border border-white/15 focus:border-[#C2933D] pl-10 pr-4 py-2 text-xs text-white placeholder:text-stone-500 focus:outline-none transition-colors"
                        />
                    </div>
                </div>

                {/* Dispatch Table */}
                <div className="bg-[#122216] border border-white/15 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-[#0B160E] text-stone-400 font-mono uppercase text-[10px] tracking-[0.18em] border-b border-white/15">
                            <tr>
                                <th className="py-4 px-5">Ref &amp; Departure</th>
                                <th className="py-4 px-5">Lead Explorer</th>
                                <th className="py-4 px-5">Expedition &amp; Pickup</th>
                                <th className="py-4 px-5">Financials</th>
                                <th className="py-4 px-5">Status</th>
                                <th className="py-4 px-5 text-right">Dispatch</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                            {bookings.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-16 text-center text-stone-400 font-light">
                                        {isLoading
                                            ? 'Loading Kruger dispatch manifests...'
                                            : 'No safari reservations match the active filter criteria.'}
                                    </td>
                                </tr>
                            ) : (
                                bookings.map((booking) => (
                                    <tr
                                        key={booking.id}
                                        className="hover:bg-[#182C1D]/80 transition-colors align-top"
                                    >
                                        <td className="py-4 px-5">
                                            <button
                                                type="button"
                                                onClick={() => copyReference(booking.reference_number)}
                                                title="Copy reference number"
                                                className="inline-flex items-center gap-1.5 font-mono font-bold text-[#EAD5A8] hover:text-white cursor-pointer"
                                            >
                                                <span>{booking.reference_number}</span>
                                                {copiedRef === booking.reference_number ? (
                                                    <Check className="w-3 h-3 text-emerald-400" />
                                                ) : (
                                                    <Copy className="w-3 h-3 text-stone-500" />
                                                )}
                                            </button>
                                            <div className="flex items-center gap-1.5 text-stone-300 font-mono text-[11px] mt-1.5">
                                                <Calendar className="w-3.5 h-3.5 text-[#C2933D]" />
                                                <span>{booking.safari_date}</span>
                                            </div>
                                        </td>

                                        <td className="py-4 px-5">
                                            <div className="font-serif text-base font-medium text-white">
                                                {booking.full_name}
                                            </div>
                                            <div className="font-mono text-[11px] text-stone-300 mt-0.5">
                                                {booking.phone}
                                            </div>
                                            <div className="text-[11px] text-stone-400">{booking.email}</div>
                                            {booking.residency && (
                                                <span className="inline-block mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#DEAE59] border border-[#C2933D]/30 px-1.5 py-0.5">
                                                        {booking.residency}
                                                    </span>
                                            )}
                                        </td>

                                        <td className="py-4 px-5 max-w-xs">
                                            <div className="font-medium text-white leading-snug">
                                                {booking.package_title}
                                            </div>
                                            <div className="flex items-center gap-1.5 text-stone-300 mt-1.5">
                                                <Users className="w-3.5 h-3.5 text-[#C2933D]" />
                                                <span>
                                                        {booking.adults} Adults
                                                    {booking.children ? `, ${booking.children} Children` : ''}
                                                    </span>
                                            </div>
                                            <div className="flex items-start gap-1.5 text-stone-400 mt-1">
                                                <MapPin className="w-3.5 h-3.5 text-[#C2933D] flex-shrink-0 mt-0.5" />
                                                <span>{booking.pickup_point}</span>
                                            </div>
                                            {booking.notes && (
                                                <div className="mt-2 pt-2 border-t border-white/10 flex items-start gap-1.5 text-[11px] text-stone-300">
                                                    <FileText className="w-3 h-3 text-[#DEAE59] flex-shrink-0 mt-0.5" />
                                                    <span className="line-clamp-2">{booking.notes}</span>
                                                </div>
                                            )}
                                        </td>

                                        <td className="py-4 px-5 font-mono">
                                            <div className="text-white font-semibold">
                                                R {Number(booking.safari_total_zar).toLocaleString()}
                                            </div>
                                            <div className="text-[#DEAE59] text-[11px] mt-0.5">
                                                Dep: R {Number(booking.deposit_zar).toLocaleString()}
                                            </div>
                                            <div className="text-stone-400 text-[10px] mt-0.5">
                                                Bal: R {Number(booking.balance_zar).toLocaleString()}
                                            </div>
                                        </td>

                                        <td className="py-4 px-5">
                                            <select
                                                aria-label={`Update status for ${booking.reference_number}`}
                                                value={booking.status}
                                                disabled={updatingId === booking.id}
                                                onChange={(e) => updateStatus(booking.id, e.target.value)}
                                                className={`px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider focus:outline-none cursor-pointer border disabled:opacity-50 ${
                                                    STATUS_STYLES[booking.status]
                                                }`}
                                            >
                                                <option value="pending" className="bg-[#122216] text-white">
                                                    Pending
                                                </option>
                                                <option value="confirmed" className="bg-[#122216] text-white">
                                                    Confirmed
                                                </option>
                                                <option value="completed" className="bg-[#122216] text-white">
                                                    Completed
                                                </option>
                                                <option value="cancelled" className="bg-[#122216] text-white">
                                                    Cancelled
                                                </option>
                                            </select>
                                        </td>

                                        <td className="py-4 px-5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => openGuestWhatsApp(booking)}
                                                className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#C2933D]/50 hover:bg-[#C2933D] text-[#EAD5A8] hover:text-[#122216] font-mono text-[11px] uppercase tracking-wider font-semibold transition cursor-pointer"
                                                title="Message guest on WhatsApp"
                                            >
                                                <MessageCircle className="w-3.5 h-3.5" />
                                                <span>WhatsApp</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}