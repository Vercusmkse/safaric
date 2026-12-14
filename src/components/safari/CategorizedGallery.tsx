'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { GALLERY_CATEGORIES, GALLERY_PHOTOS, GalleryPhoto } from '@/data/gallery';
import { MapPin, ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/ui/MotionPrimitives';

export default function CategorizedGallery() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState<number>(0);

    const albumCategories = GALLERY_CATEGORIES.filter((cat) => cat.id !== 'all');

    const activePhotos: GalleryPhoto[] = activeCategory
        ? GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory)
        : [];

    const activePhoto: GalleryPhoto | undefined = activePhotos[currentPhotoIndex];

    const openAlbum = (categoryId: string) => {
        setActiveCategory(categoryId);
        setCurrentPhotoIndex(0);
    };

    const closeAlbum = () => {
        setActiveCategory(null);
        setCurrentPhotoIndex(0);
    };

    const handleNext = useCallback(() => {
        if (!activePhotos.length) return;
        setCurrentPhotoIndex((prev) => (prev + 1) % activePhotos.length);
    }, [activePhotos.length]);

    const handlePrev = useCallback(() => {
        if (!activePhotos.length) return;
        setCurrentPhotoIndex((prev) => (prev - 1 + activePhotos.length) % activePhotos.length);
    }, [activePhotos.length]);

    useEffect(() => {
        if (!activeCategory) return;
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'Escape') closeAlbum();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeCategory, handleNext, handlePrev]);

    return (
        <section id="gallery" className="py-24 bg-[#0D1A11] text-white border-t border-[#C2933D]/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Editorial Split Header */}
                <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/10 mb-12">
                    <div className="lg:col-span-7 space-y-3">
                        <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.26em] text-[#DEAE59]">
                            <span className="w-6 h-[1px] bg-[#C2933D]" />
                            <span>Kruger Field Archive · {GALLERY_PHOTOS.length} Photographs</span>
                        </div>
                        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-white leading-[1.04]">
                            Unscripted Sightings <span className="italic font-light text-[#EAD5A8]">in the Bush</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-5">
                        <p className="text-sm text-stone-300 font-light leading-relaxed">
                            Photographed directly from our open 4x4 cruisers across Southern and Central Kruger. Select any field contact sheet below to enter the full-resolution darkroom viewer.
                        </p>
                    </div>
                </Reveal>

                {/* Asymmetric Editorial Bento Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
                    {albumCategories.map((category, idx) => {
                        const categoryPhotos = GALLERY_PHOTOS.filter((p) => p.category === category.id);
                        const coverPhoto = categoryPhotos[0];
                        const photoCount = categoryPhotos.length;

                        if (!coverPhoto) return null;

                        const colSpanClass =
                            idx === 0 || idx === 1 ? 'lg:col-span-3 h-[380px]' : 'lg:col-span-2 h-[340px]';

                        return (
                            <Reveal key={category.id} delayMs={idx * 70} className={colSpanClass}>
                                <button
                                    type="button"
                                    onClick={() => openAlbum(category.id)}
                                    className="group relative h-full w-full overflow-hidden bg-[#122216] border border-white/15 hover:border-[#C2933D] transition-colors duration-500 cursor-pointer flex flex-col justify-between text-left focus:outline-none focus:ring-1 focus:ring-[#DEAE59]"
                                >
                                    <Image
                                        src={coverPhoto.src}
                                        alt={category.label}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 group-hover:brightness-100"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#09120B] via-[#09120B]/30 to-transparent" />

                                    {/* Top Architectural Metadata Row */}
                                    <div className="relative z-10 p-5 flex items-center justify-between w-full">
                                        <span className="bg-[#122216]/85 backdrop-blur-sm px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EAD5A8] border border-white/15">
                                            {String(photoCount).padStart(2, '0')} {photoCount === 1 ? 'Plate' : 'Plates'}
                                        </span>

                                        <span className="w-9 h-9 border border-white/25 bg-[#122216]/75 group-hover:bg-[#C2933D] group-hover:border-[#C2933D] text-white group-hover:text-[#122216] flex items-center justify-center transition-all duration-300">
                                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                        </span>
                                    </div>

                                    {/* Bottom Album Title & Caption */}
                                    <div className="relative z-10 p-6 space-y-1.5">
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#DEAE59]">
                                            {coverPhoto.location}
                                        </span>
                                        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white group-hover:text-[#EAD5A8] transition-colors leading-tight">
                                            {category.label}
                                        </h3>
                                        <p className="text-xs text-stone-300 font-light line-clamp-2 max-w-md">
                                            {coverPhoto.caption}
                                        </p>
                                    </div>
                                </button>
                            </Reveal>
                        );
                    })}
                </div>
            </div>

            {/* Full-Screen Editorial Darkroom Lightbox */}
            {activeCategory && activePhoto && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Wildlife Sightings Darkroom"
                    className="fixed inset-0 z-50 bg-[#070E09]/95 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center select-none text-white"
                >
                    <button
                        type="button"
                        aria-label="Close album backdrop"
                        tabIndex={-1}
                        onClick={closeAlbum}
                        className="fixed inset-0 w-full h-full bg-transparent cursor-default border-none"
                    />

                    <div className="relative z-10 max-w-6xl w-full max-h-[94vh] bg-[#122216] border border-[#C2933D]/40 shadow-2xl flex flex-col overflow-hidden">
                        {/* Darkroom Top Bar */}
                        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0B160E]">
                            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em]">
                                <span className="text-[#DEAE59] font-semibold">{activePhoto.categoryLabel}</span>
                                <span className="text-white/25">|</span>
                                <span className="text-stone-300">
                                    {String(currentPhotoIndex + 1).padStart(2, '0')} / {String(activePhotos.length).padStart(2, '0')}
                                </span>
                            </div>

                            <button
                                type="button"
                                aria-label="Close photo preview"
                                onClick={closeAlbum}
                                className="p-2 border border-white/15 hover:border-[#DEAE59] text-stone-300 hover:text-white transition cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Image Stage */}
                        <div className="relative flex-1 min-h-[48vh] sm:min-h-[58vh] bg-black flex items-center justify-center">
                            <Image
                                src={activePhoto.src}
                                alt={activePhoto.title}
                                fill
                                sizes="100vw"
                                priority
                                className="object-contain"
                            />

                            {activePhotos.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        aria-label="Previous photo"
                                        onClick={handlePrev}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#122216]/80 hover:bg-[#C2933D] border border-white/20 hover:border-[#C2933D] text-white hover:text-[#122216] p-3 transition cursor-pointer"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next photo"
                                        onClick={handleNext}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#122216]/80 hover:bg-[#C2933D] border border-white/20 hover:border-[#C2933D] text-white hover:text-[#122216] p-3 transition cursor-pointer"
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Bottom Metadata & Contact Strip */}
                        <div className="p-5 sm:px-7 bg-[#122216] border-t border-white/10 space-y-4">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
                                <div>
                                    <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DEAE59]">
                                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                                        <span>{activePhoto.location}</span>
                                    </div>
                                    <h3 className="font-serif text-2xl font-medium text-white mt-1">
                                        {activePhoto.title}
                                    </h3>
                                </div>
                                <p className="text-xs sm:text-sm text-stone-300 font-light max-w-xl">
                                    {activePhoto.caption}
                                </p>
                            </div>

                            {activePhotos.length > 1 && (
                                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-white/10">
                                    {activePhotos.map((photo, idx) => (
                                        <button
                                            key={photo.id}
                                            type="button"
                                            onClick={() => setCurrentPhotoIndex(idx)}
                                            aria-label={`View ${photo.title}`}
                                            className={`relative w-16 h-12 overflow-hidden flex-shrink-0 border transition cursor-pointer ${
                                                idx === currentPhotoIndex
                                                    ? 'border-[#DEAE59] opacity-100'
                                                    : 'border-white/15 opacity-50 hover:opacity-90'
                                            }`}
                                        >
                                            <Image
                                                src={photo.src}
                                                alt={photo.title}
                                                fill
                                                sizes="64px"
                                                className="object-cover"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}