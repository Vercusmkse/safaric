'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { useCurrency } from '@/context/CurrencyContext';
import { CURRENCIES } from '@/lib/currency';
import { CurrencyCode } from '@/types/safari';
import { Menu, X, ArrowUpRight, MessageCircle, ChevronDown } from 'lucide-react';

interface NavbarProps {
    readonly onOpenBooking: () => void;
}

const NAV_ITEMS = [
    { id: 'safaris', label: 'Expeditions', href: '/#safaris' },
    { id: 'big-five', label: 'Big Five', href: '/#big-five' },
    { id: 'gallery', label: 'Field Archive', href: '/#gallery' },
    { id: 'services', label: 'Services', href: '/#services' },
    { id: 'impact', label: 'Conservation', href: '/#impact' },
    { id: 'contact', label: 'Contact', href: '/#contact' },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
    const { currency, setCurrency } = useCurrency();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState<string>('');
    const [krugerTime, setKrugerTime] = useState<string>('');

    useEffect(() => {
        const updateClock = () => {
            try {
                const formatted = new Intl.DateTimeFormat('en-ZA', {
                    timeZone: 'Africa/Johannesburg',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false,
                }).format(new Date());
                setKrugerTime(formatted);
            } catch {
                setKrugerTime('');
            }
        };

        updateClock();
        const timer = setInterval(updateClock, 30000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);

            const scrollPos = window.scrollY + 140;
            let current = '';
            for (const item of NAV_ITEMS) {
                const el = document.getElementById(item.id);
                if (el && el.offsetTop <= scrollPos) {
                    current = item.id;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
                scrolled || mobileMenuOpen
                    ? 'bg-[#122216]/95 backdrop-blur-md border-b border-[#C2933D]/25 shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
                    : 'bg-gradient-to-b from-[#122216]/85 via-[#122216]/40 to-transparent border-b border-white/10'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
                {/* Brand Lockup */}
                <Link href="/" className="flex items-center gap-3.5 group flex-shrink-0">
                    <div className="relative w-10 h-10 flex-shrink-0 overflow-hidden rounded-full border border-[#C2933D]/60 bg-white transition-transform duration-500 group-hover:scale-105">
                        <Image
                            src="/logoo.jpg"
                            alt="SAFARIC Logo"
                            width={40}
                            height={40}
                            priority
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.22em] text-white leading-none">
                            SAFARIC
                        </span>
                        <span className="text-[9px] tracking-[0.28em] text-[#DEAE59] uppercase font-medium mt-1 whitespace-nowrap">
                            Kruger National Park
                        </span>
                    </div>
                </Link>

                {/* Desktop Editorial Navigation */}
                <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.id}
                            href={item.href}
                            data-active={activeSection === item.id}
                            className={`editorial-link text-[12px] uppercase tracking-[0.14em] font-medium transition-colors ${
                                activeSection === item.id
                                    ? 'text-[#DEAE59]'
                                    : 'text-stone-200/90 hover:text-white'
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Right Utility & Action Rail */}
                <div className="flex items-center gap-3 sm:gap-4">
                    {/* Live Kruger Local Time Telemetry */}
                    {krugerTime && (
                        <div className="hidden xl:flex items-center gap-2 pr-3 border-r border-white/15 text-[11px] font-mono text-stone-300/90">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                            <span>HAZYVIEW {krugerTime} SAST</span>
                        </div>
                    )}

                    {/* Minimal Currency Selector */}
                    <div className="hidden md:flex items-center relative">
                        <select
                            aria-label="Select Currency"
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                            className="appearance-none bg-transparent text-[#EAD5A8] hover:text-white font-mono text-xs tracking-wider pr-5 pl-1 py-1 focus:outline-none cursor-pointer transition-colors"
                        >
                            {Object.entries(CURRENCIES).map(([code, config]) => (
                                <option key={code} value={code} className="bg-[#122216] text-white">
                                    {config.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-[#C2933D] pointer-events-none absolute right-0" />
                    </div>

                    {/* Subtle WhatsApp Direct Icon Link */}
                    <a
                        href="https://wa.me/27836213226?text=Hello%20SAFARIC!%20I'm%20planning%20a%20Kruger%20Safari."
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Message SAFARIC on WhatsApp"
                        title="WhatsApp Operations Desk"
                        className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-white/20 hover:border-[#DEAE59] text-stone-200 hover:text-[#DEAE59] transition-colors duration-300"
                    >
                        <MessageCircle className="w-4 h-4" />
                    </a>

                    {/* Architectural Primary CTA */}
                    <button
                        type="button"
                        onClick={onOpenBooking}
                        className="group inline-flex items-center gap-2 bg-[#C2933D] hover:bg-[#DEAE59] text-[#122216] font-semibold text-[11px] sm:text-xs uppercase tracking-[0.16em] px-4 sm:px-5 py-2.5 transition-all duration-300 cursor-pointer whitespace-nowrap"
                    >
                        <span>Book Safari</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        className="lg:hidden p-2 text-stone-200 hover:text-[#DEAE59] transition-colors cursor-pointer"
                        aria-label="Toggle navigation menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Editorial Drawer */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-[#122216] border-t border-[#C2933D]/20 px-6 py-6 space-y-5">
                    <div className="divide-y divide-white/10">
                        {NAV_ITEMS.map((item, idx) => (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-between py-3.5 text-stone-100 hover:text-[#DEAE59] transition-colors"
                            >
                                <span className="font-serif text-xl tracking-wide">{item.label}</span>
                                <span className="font-mono text-[11px] text-[#C2933D]">
                                    0{idx + 1}
                                </span>
                            </Link>
                        ))}
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-white/10">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-stone-400">
                            Display Currency
                        </span>
                        <select
                            aria-label="Select Currency"
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                            className="bg-[#1C3322] text-[#EAD5A8] font-mono text-xs px-3 py-2 border border-[#C2933D]/35 focus:outline-none"
                        >
                            {Object.entries(CURRENCIES).map(([code, config]) => (
                                <option key={code} value={code} className="bg-[#122216] text-white">
                                    {config.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-1">
                        <a
                            href="https://wa.me/27836213226?text=Hello%20SAFARIC!%20I'm%20planning%20a%20Kruger%20Safari."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 border border-white/25 text-white py-3 text-xs uppercase tracking-widest font-medium"
                        >
                            <MessageCircle className="w-4 h-4 text-[#DEAE59]" />
                            <span>WhatsApp</span>
                        </a>
                        <button
                            type="button"
                            onClick={() => {
                                setMobileMenuOpen(false);
                                onOpenBooking();
                            }}
                            className="bg-[#C2933D] text-[#122216] py-3 text-xs uppercase tracking-widest font-bold cursor-pointer"
                        >
                            Book Safari
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}