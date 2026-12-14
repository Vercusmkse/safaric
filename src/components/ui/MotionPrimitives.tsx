'use client';

import React, { useEffect, useRef, useState } from 'react';

/**
 * Whisper-thin 2px burnished gold scroll progress bar pinned to the top of the viewport.
 */
export function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const update = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent pointer-events-none"
        >
            <div
                className="h-full bg-gradient-to-r from-[#C2933D] via-[#DEAE59] to-[#EAD5A8] transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}

interface RevealProps {
    readonly children: React.ReactNode;
    readonly delayMs?: number;
    readonly className?: string;
}

/**
 * Scroll-triggered editorial reveal using IntersectionObserver (zero external dependencies).
 */
export function Reveal({ children, delayMs = 0, className = '' }: RevealProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(el);
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: `${delayMs}ms` }}
            className={`transition-all duration-700 ease-out ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            } ${className}`}
        >
            {children}
        </div>
    );
}