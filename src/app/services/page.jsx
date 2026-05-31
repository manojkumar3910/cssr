"use client";
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';

// ─── Visual Components ────────────────────────────────────────────────────────

const TopoVisual = () => (
    <div className="w-full h-full relative overflow-hidden bg-stone-800">
        <img
            src="/assets/topo.jpg"
            alt="Topographical Surveys"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent"></div>
    </div>
);

const CadastralVisual = () => (
    <div className="w-full h-full bg-gradient-to-br from-stone-900 to-amber-950 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: 'linear-gradient(rgba(245,158,11,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.4) 1px, transparent 1px)',
            backgroundSize: '32px 32px'
        }}></div>
        <div className="relative z-10 p-5 border-2 border-amber-400/40 bg-amber-900/10 backdrop-blur-sm">
            <svg className="w-20 h-20 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path className="animate-draw" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-amber-400 rounded-full animate-ping"></div>
            <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-400 rounded-full animate-ping delay-300"></div>
            <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-amber-400 rounded-full animate-ping delay-700"></div>
            <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-amber-400 rounded-full animate-ping delay-500"></div>
        </div>
    </div>
);

const PhotogrammetryVisual = () => (
    <div className="w-full h-full bg-gradient-to-br from-sky-950 to-cyan-950 flex items-center justify-center relative overflow-hidden">
        <div className="absolute top-8 left-8 w-32 h-32 bg-sky-400 opacity-10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-8 right-8 w-40 h-40 bg-cyan-300 opacity-10 rounded-full blur-3xl animate-pulse delay-700"></div>
        <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="animate-bounce-slow">
                <svg className="w-24 h-24 text-sky-300 drop-shadow-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
            </div>
            <div className="w-16 h-0.5 bg-sky-400/60 animate-pulse"></div>
            <div className="w-8 h-0.5 bg-sky-400/30 animate-pulse delay-200"></div>
        </div>
    </div>
);

const GISVisual = () => (
    <div className="w-full h-full relative overflow-hidden bg-stone-800">
        <img
            src="/assets/gis.jpg"
            alt="Urban Mapping & GIS"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent"></div>
    </div>
);

// ─── Data ─────────────────────────────────────────────────────────────────────

const services = [
    {
        id: 1,
        title: "Topographical Surveys",
        description: "Detailed mapping of terrain features, contours, and elevations. Accurate data essential for land development, engineering designs, and construction planning.",
        renderVisual: () => <TopoVisual />,
        subTopics: [
            { name: "Total station & GPS Survey", icon: "🛰️", description: "Using advanced electronic theodolites and Global Positioning Systems for high-precision land measurements and boundary definitions." },
            { name: "Aerial survey", icon: "✈️", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800", description: "Large scale photogrammetric surveys providing survey grade topographic data. We offer advanced thermal and high-resolution multispectral imagery, operating top-of-the-line Micasense Altum sensors. Services cover aerial photography, asset inspection, pipeline/road corridor surveying, and large-scale works using extended range UAV systems." },
            { name: "Utility survey", icon: "⚡", image: "/assets/Utility-Surveys.png", description: "Mapping underground and above-ground utilities including water, gas, electricity, and telecommunications to prevent conflicts during construction." },
            { name: "Column marking & Leveling", icon: "📐", description: "Precise layout of structural columns and establishment of vertical benchmarks to ensure structural integrity and architectural alignment." },
            { name: "Alignment survey", icon: "🛣️", description: "Critical surveying for linear projects like roads, railways, and pipelines to determine the optimal route and ensure design compliance." }
        ]
    },
    {
        id: 2,
        title: "Cadastral Survey",
        description: "Expert definition of property boundaries and land ownership. We provide legally compliant surveys for subdivisions, titles, and real estate transactions.",
        renderVisual: () => <CadastralVisual />,
        subTopics: [
            { name: "Computerized land records", icon: "💻", description: "Digitization of land ownership records for efficient management, easy retrieval, and secure storage of property data." },
            { name: "Total station / GPS / Drone", icon: "🛸", description: "Modern boundary surveys utilizing a mix of ground-based precision and aerial efficiency for accurate property delineation." },
            { name: "Regional maps", icon: "🗺️", description: "Creation of large-scale maps for regional planning, zoning, and resource management purposes." }
        ]
    },
    {
        id: 3,
        title: "Photogrammetry Services",
        description: "High-precision 3D modeling and mapping using aerial photography. Ideal for large-scale topographical analysis and infrastructure monitoring.",
        renderVisual: () => <PhotogrammetryVisual />,
        subTopics: [
            { name: "Aerial data capture", icon: "📸", description: "High-resolution image acquisition from aerial platforms to form the basis of detailed mapping and analysis." },
            { name: "Aerial triangulation", icon: "📐", description: "Mathematical extension of ground control points to aerial imagery, ensuring the geometric accuracy of the entire block of photos." },
            { name: "Orthophoto generation", icon: "🖼️", description: "Creation of geometrically corrected aerial images that can be used as accurate maps for measurements and planning." },
            { name: "DEM / DTM", icon: "⛰️", description: "Generation of Digital Elevation Models and Digital Terrain Models to represent ground surface topography in 3D." },
            { name: "Contouring", icon: "〰️", description: "Drawing lines of equal elevation to clearly visualize the slope and shape of the terrain on 2D maps." },
            { name: "2D & 3D Mapping", icon: "🏙️", description: "Production of detailed two-dimensional plans and three-dimensional models for urban planning and architectural design." }
        ]
    },
    {
        id: 4,
        title: "Urban Mapping & GIS",
        description: "Advanced Geographic Information Systems for smart city planning. We transform spatial data into actionable insights for urban development.",
        renderVisual: () => <GISVisual />,
        subTopics: [
            { name: "Mapping using UAV photo", icon: "🚁", description: "Efficient urban data collection using Unmanned Aerial Vehicles for up-to-date city models and infrastructure monitoring." },
            { name: "Municipal Mapping", icon: "🏛️", description: "Comprehensive mapping services for local governments to manage assets, zoning, and public services effectively." },
            { name: "GIS Property mapping", icon: "📍", description: "Linking spatial property data with ownership information in a GIS environment for streamlined tax assessment and land management." }
        ]
    }
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ServicesPage() {
    const [loaded, setLoaded] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [visible, setVisible] = useState(true);

    // Initial load flag
    useEffect(() => { setLoaded(true); }, []);

    // Scroll-reveal: re-run after every view switch so new elements get observed
    useEffect(() => {
        const raf = requestAnimationFrame(() => {
            const elements = document.querySelectorAll('[data-scroll-animate]');
            if (!elements.length) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const delay = parseInt(entry.target.dataset.delay || '0');
                            setTimeout(() => entry.target.classList.add('in-view'), delay);
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.08 }
            );
            elements.forEach(el => observer.observe(el));
            return () => observer.disconnect();
        });
        return () => cancelAnimationFrame(raf);
    }, [selectedService, loaded]);

    const switchView = (fn) => {
        setVisible(false);
        setTimeout(() => {
            fn();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setVisible(true);
        }, 280);
    };

    const handleLearnMore = (service) => switchView(() => setSelectedService(service));
    const handleBack = () => switchView(() => setSelectedService(null));

    return (
        <div className="min-h-screen bg-stone-50 pb-24">

            {/* ── Hero Banner ─────────────────────────────────────────────── */}
            {!selectedService ? (
                <div className="relative bg-stone-900 text-white overflow-hidden shadow-2xl" style={{ minHeight: '380px' }}>
                    {/* Background image */}
                    <div
                        className="absolute inset-0 bg-cover bg-center scale-105"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop')" }}
                    />
                    <div className="absolute inset-0 bg-stone-900/82"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-stone-900/95"></div>
                    {/* Blueprint grid */}
                    <div className="absolute inset-0 opacity-[0.07]" style={{
                        backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
                        backgroundSize: '40px 40px'
                    }} />
                    {/* Amber accent bar */}
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-500 z-10" />

                    <div className={`relative z-10 max-w-7xl mx-auto px-6 py-28 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
                        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                            <div>
                                <span className="inline-block py-1.5 px-4 bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold mb-5 tracking-widest uppercase">
                                    Engineering Excellence
                                </span>
                                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-xl mb-4">
                                    Our Services
                                </h1>
                                <div className="flex items-center gap-3">
                                    <div className="h-1 w-16 bg-amber-500"></div>
                                    <p className="text-gray-300 text-lg font-light">
                                        Precision surveying &amp; advanced mapping solutions
                                    </p>
                                </div>
                            </div>
                            {/* Service quick-jump pills */}
                            <div className="flex flex-wrap gap-2">
                                {services.map(s => (
                                    <button
                                        key={s.id}
                                        onClick={() => handleLearnMore(s)}
                                        className="bg-white/10 hover:bg-amber-500 hover:text-stone-900 text-white/80 text-xs font-semibold px-4 py-2 border border-white/20 hover:border-amber-500 transition-all duration-200 uppercase tracking-wide"
                                    >
                                        {String(s.id).padStart(2, '0')} — {s.title.split(' ')[0]}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                /* ── Detail view hero ─────────────────────────────────────── */
                <div className="relative bg-stone-900 text-white shadow-2xl overflow-hidden" style={{ minHeight: '220px' }}>
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-cd136ce4ebd9?q=80&w=2531&auto=format&fit=crop')" }}
                    />
                    <div className="absolute inset-0 bg-stone-900/88"></div>
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-500 z-10" />

                    {/* Back button */}
                    <button
                        onClick={handleBack}
                        className="absolute top-6 left-6 md:left-10 flex items-center gap-2 text-amber-400 hover:text-white transition-colors z-20 font-semibold group text-sm uppercase tracking-wide"
                    >
                        <span className="w-8 h-8 bg-white/10 group-hover:bg-amber-600 flex items-center justify-center transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </span>
                        Back to Services
                    </button>

                    <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 mt-6 text-center">
                        {/* Breadcrumb */}
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-400 mb-4 uppercase tracking-widest font-semibold">
                            <span>Services</span>
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            <span className="text-amber-400">{selectedService.title}</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg mb-3">
                            {selectedService.title}
                        </h1>
                        <div className="flex items-center justify-center gap-3 mt-4">
                            <div className="h-px w-12 bg-amber-500/60"></div>
                            <div className="h-1 w-20 bg-amber-500"></div>
                            <div className="h-px w-12 bg-amber-500/60"></div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Content area ────────────────────────────────────────────── */}
            <div
                className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 transition-opacity duration-280 ${visible ? 'opacity-100' : 'opacity-0'}`}
            >
                {!selectedService ? (
                    /* ════════════════════════════════════════════════════════
                       SERVICE LIST VIEW
                    ════════════════════════════════════════════════════════ */
                    <>
                        {/* Section title */}
                        <div
                            data-scroll-animate
                            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-5 border-b-2 border-amber-500/20"
                        >
                            <div>
                                <h2 className="text-4xl font-black text-stone-900 uppercase tracking-tighter">
                                    Surveying <span className="text-amber-600">Divisions</span>
                                </h2>
                                <p className="text-stone-500 mt-2 text-base">
                                    Field-to-finish solutions delivered with precision — {services.length} specialised divisions.
                                </p>
                            </div>
                            <span className="text-xs bg-amber-50 border border-amber-200 text-amber-700 font-bold px-4 py-2 uppercase tracking-widest self-start sm:self-auto">
                                {services.reduce((a, s) => a + s.subTopics.length, 0)}+ techniques
                            </span>
                        </div>

                        {/* Cards grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {services.map((service, index) => (
                                <div
                                    key={service.id}
                                    data-scroll-animate
                                    data-delay={String(index * 120)}
                                    className="bg-white shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-stone-100 flex flex-col group cursor-pointer"
                                    onClick={() => handleLearnMore(service)}
                                >
                                    {/* Image panel */}
                                    <div className="relative overflow-hidden h-80">
                                        <div className="absolute inset-0">
                                            {service.renderVisual()}
                                        </div>

                                        {/* Amber top reveal bar */}
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20" />

                                        {/* Number badge */}
                                        <div className="absolute top-4 right-4 z-20 w-12 h-12 bg-amber-500 flex items-center justify-center shadow-lg group-hover:bg-amber-400 transition-colors">
                                            <span className="text-stone-900 font-black text-xl leading-none">
                                                {String(service.id).padStart(2, '0')}
                                            </span>
                                        </div>

                                        {/* Category tag */}
                                        <div className="absolute top-4 left-4 z-20">
                                            <span className="bg-stone-900/70 backdrop-blur-sm text-amber-300 text-xs font-bold uppercase tracking-widest px-3 py-1.5 border border-amber-500/30">
                                                Division {String(service.id).padStart(2, '0')}
                                            </span>
                                        </div>

                                        {/* Bottom gradient */}
                                        <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-stone-900/90 via-stone-900/40 to-transparent pointer-events-none z-10" />
                                    </div>

                                    {/* Card body */}
                                    <div className="p-7 flex flex-col flex-grow">
                                        {/* Title + animated underline */}
                                        <h3 className="text-2xl font-bold text-stone-800 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        <div className="flex items-center gap-3 mb-5">
                                            <div className="h-0.5 w-8 bg-amber-500 group-hover:w-14 transition-all duration-500" />
                                            <span className="text-xs text-stone-400 uppercase tracking-widest font-semibold">
                                                {service.subTopics.length} techniques
                                            </span>
                                        </div>

                                        <p className="text-stone-600 leading-relaxed mb-5 flex-grow text-base">
                                            {service.description}
                                        </p>

                                        {/* Sub-topic preview chips */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {service.subTopics.slice(0, 3).map((sub, i) => (
                                                <span
                                                    key={i}
                                                    className="text-xs bg-stone-100 text-stone-600 px-3 py-1.5 font-medium group-hover:bg-amber-50 group-hover:text-amber-700 transition-colors duration-300"
                                                >
                                                    {sub.name}
                                                </span>
                                            ))}
                                            {service.subTopics.length > 3 && (
                                                <span className="text-xs bg-stone-100 text-stone-400 px-3 py-1.5 font-medium">
                                                    +{service.subTopics.length - 3} more
                                                </span>
                                            )}
                                        </div>

                                        {/* CTA button */}
                                        <div className="pt-5 border-t border-stone-100 mt-auto">
                                            <div className="w-full py-3.5 bg-stone-50 text-stone-600 font-bold group-hover:bg-amber-500 group-hover:text-stone-900 flex items-center justify-center transition-all duration-300 text-xs uppercase tracking-widest">
                                                Explore Service
                                                <svg
                                                    className="w-4 h-4 ml-2 transform group-hover:translate-x-1.5 transition-transform duration-300"
                                                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    /* ════════════════════════════════════════════════════════
                       DETAIL VIEW
                    ════════════════════════════════════════════════════════ */
                    <div>

                        {/* Overview card */}
                        <div
                            data-scroll-animate
                            className="bg-white shadow-sm border border-stone-100 border-l-4 border-l-amber-500 flex flex-col md:flex-row gap-8 items-start p-8 mb-10"
                        >
                            <div className="flex-1">
                                <div className="flex flex-wrap items-center gap-3 mb-5">
                                    <span className="w-1.5 h-8 bg-amber-600 flex-shrink-0" />
                                    <h2 className="text-xl font-bold text-stone-900">Overview</h2>
                                    <span className="ml-auto bg-amber-50 border border-amber-200 text-amber-700 text-xs font-black px-3 py-1 uppercase tracking-widest">
                                        {selectedService.subTopics.length} Techniques
                                    </span>
                                </div>
                                <p className="text-stone-600 text-lg leading-relaxed pl-5 border-l-2 border-stone-100">
                                    {selectedService.description}
                                </p>
                            </div>
                            {/* Thumbnail */}
                            <div className="w-full md:w-64 flex-shrink-0 overflow-hidden shadow-md relative" style={{ height: '170px' }}>
                                <div className="h-full w-full [&>div]:h-full [&_img]:h-full [&_img]:w-full">
                                    {selectedService.renderVisual()}
                                </div>
                                <div className="absolute top-0 left-0 right-0 h-1 bg-amber-500" />
                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-amber-500/40" />
                            </div>
                        </div>

                        {/* Section divider */}
                        <div data-scroll-animate className="flex items-center gap-4 mb-8">
                            <div className="h-px flex-1 bg-stone-200" />
                            <h3 className="text-xs font-black text-stone-400 uppercase tracking-[0.3em] px-2">
                                Specialized Techniques
                            </h3>
                            <div className="h-px flex-1 bg-stone-200" />
                        </div>

                        {/* Sub-topic cards — keyed on service ID so CSS animations retrigger */}
                        <div key={selectedService.id} className="space-y-5 mb-12">
                            {selectedService.subTopics.map((topic, idx) => (
                                <div
                                    key={idx}
                                    className="subtopic-enter bg-white border border-stone-100 shadow-sm overflow-hidden flex flex-col sm:flex-row group hover:shadow-md transition-shadow duration-300 relative"
                                    style={{ animationDelay: `${idx * 90}ms` }}
                                >
                                    {/* Amber left reveal bar */}
                                    <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-amber-500 origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-400 z-10" />

                                    {/* Left panel: image or animated icon */}
                                    <div className="sm:w-52 md:w-60 bg-stone-900 relative flex-shrink-0 h-52 sm:h-auto overflow-hidden flex items-center justify-center">

                                        {/* Index number badge */}
                                        <div className="absolute top-3 left-3 z-20 w-8 h-8 bg-amber-500 flex items-center justify-center">
                                            <span className="text-stone-900 text-xs font-black leading-none">
                                                {String(idx + 1).padStart(2, '0')}
                                            </span>
                                        </div>

                                        {topic.image ? (
                                            <>
                                                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                                                    <img src={topic.image} alt={topic.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="absolute inset-0 bg-stone-900/55 transition-opacity duration-300 group-hover:bg-stone-900/30" />
                                            </>
                                        ) : (
                                            <>
                                                {/* Blueprint grid background */}
                                                <div className="absolute inset-0 opacity-20" style={{
                                                    backgroundImage: 'linear-gradient(rgba(245,158,11,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.5) 1px, transparent 1px)',
                                                    backgroundSize: '20px 20px'
                                                }} />
                                                <div className="relative z-10 flex flex-col items-center gap-3">
                                                    <div className="w-16 h-16 bg-amber-500/10 border border-amber-400/30 flex items-center justify-center group-hover:bg-amber-500/20 transition-colors duration-300">
                                                        <span className="text-4xl transform group-hover:scale-110 transition-transform duration-400">
                                                            {topic.icon}
                                                        </span>
                                                    </div>
                                                    <div className="w-12 h-0.5 bg-amber-400/50 group-hover:w-20 transition-all duration-500" />
                                                </div>
                                                {/* Scan line */}
                                                <div className="absolute top-0 w-full h-0.5 bg-amber-400/60 shadow-[0_0_12px_rgba(245,158,11,0.9)] animate-scan opacity-0 group-hover:opacity-100" />
                                            </>
                                        )}
                                    </div>

                                    {/* Content panel */}
                                    <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
                                        <h4 className="text-xl font-bold text-stone-800 mb-3 group-hover:text-amber-700 transition-colors duration-200">
                                            {topic.name}
                                        </h4>
                                        <p className="text-stone-600 leading-relaxed mb-5 text-base">
                                            {topic.description}
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                href="/contact"
                                                onClick={e => e.stopPropagation()}
                                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-600 text-stone-900 font-bold text-xs uppercase tracking-widest hover:bg-amber-500 transition-colors duration-200"
                                            >
                                                Enquire Now
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Back button footer */}
                        <div data-scroll-animate className="flex justify-center pt-4">
                            <button
                                onClick={handleBack}
                                className="flex items-center gap-3 px-10 py-4 bg-white text-stone-600 font-bold border-2 border-stone-200 hover:bg-amber-500 hover:text-stone-900 hover:border-amber-500 transition-all duration-200 text-xs uppercase tracking-widest shadow-sm"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Back to All Services
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
