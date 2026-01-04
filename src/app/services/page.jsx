"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

// --- Visual Components ---

const TopoVisual = () => (
    <div className="w-full h-48 relative overflow-hidden group-hover:scale-105 transition-transform duration-700 bg-gray-200">
        <img
            src="/assets/topo.jpg"
            alt="Topographical Surveys"
            className="w-full h-full object-cover"
        />
    </div>
);

const CadastralVisual = () => (
    <div className="w-full h-48 bg-gradient-to-br from-indigo-900 to-blue-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/graphy.png')]"></div>

        <div className="relative z-10 p-4 border-2 border-blue-400/30 rounded-lg bg-white/5 backdrop-blur-sm">
            <svg className="w-16 h-16 text-blue-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path className="animate-draw" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {/* Boundary Markers */}
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-ping delay-300"></div>
            <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-blue-400 rounded-full animate-ping delay-700"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-blue-400 rounded-full animate-ping delay-500"></div>
        </div>
    </div>
);

const PhotogrammetryVisual = () => (
    <div className="w-full h-48 bg-gradient-to-br from-sky-900 to-cyan-900 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
        {/* Moving Clouds/Fog Effect */}
        <div className="absolute top-10 left-10 w-24 h-24 bg-white opacity-5 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400 opacity-5 rounded-full blur-3xl animate-pulse delay-700"></div>

        <div className="relative z-10 flex flex-col items-center">
            <div className="animate-bounce duration-[3000ms]">
                <svg className="w-20 h-20 text-sky-300 drop-shadow-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
            </div>
            <div className="w-12 h-2 bg-black/20 rounded-full blur-sm mt-4 animate-pulse"></div>
        </div>
    </div>
);

const GISVisual = () => (
    <div className="w-full h-48 relative overflow-hidden group-hover:scale-105 transition-transform duration-700 bg-gray-200">
        <img
            src="/assets/gis.jpg"
            alt="Urban Mapping & GIS"
            className="w-full h-full object-cover"
        />
    </div>
);

// --- Data ---

const services = [
    {
        id: 1,
        title: "Topographical Surveys",
        description: "Detailed mapping of terrain features, contours, and elevations. Accurate data essential for land development, engineering designs, and construction planning.",
        renderVisual: () => <TopoVisual />,
        subTopics: [
            {
                name: "Total station & GPS Survey",
                icon: "🛰️",
                description: "Using advanced electronic theodolites and Global Positioning Systems for high-precision land measurements and boundary definitions."
            },
            {
                name: "Aerial survey",
                icon: "✈️",
                image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=800",
                description: "Large scale photogrammetric surveys providing survey grade topographic data. We offer advanced thermal and high-resolution multispectral imagery, currently operating top-of-the-line Micasense Altum sensors. Services cover aerial photography, asset inspection, pipeline/road corridor surveying, and large-scale works using proven extended range UAV systems."
            },
            {
                name: "Utility survey",
                icon: "⚡",
                image: "/assets/Utility-Surveys.png",
                description: "Mapping underground and above-ground utilities including water, gas, electricity, and telecommunications to prevent conflicts during construction."
            },
            {
                name: "Column marking & Leveling",
                icon: "📐",
                description: "Precise layout of structural columns and establishment of vertical benchmarks to ensure structural integrity and architectural alignment."
            },
            {
                name: "Alignment survey",
                icon: "🛣️",
                description: "Critical surveying for linear projects like roads, railways, and pipelines to determine the optimal route and ensure design compliance."
            }
        ]
    },
    {
        id: 2,
        title: "Cadastral Survey",
        description: "Expert definition of property boundaries and land ownership. We provide legally compliant surveys for subdivisions, titles, and real estate transactions.",
        renderVisual: () => <CadastralVisual />,
        subTopics: [
            {
                name: "Computerized of land records",
                icon: "💻",
                description: "Digitization of land ownership records for efficient management, easy retrieval, and secure storage of property data."
            },
            {
                name: "Total station / GPS / Drone",
                icon: "🛸",
                description: "Modern boundary surveys utilizing a mix of ground-based precision and aerial efficiency for accurate property delineation."
            },
            {
                name: "Regional maps",
                icon: "🗺️",
                description: "Creation of large-scale maps for regional planning, zoning, and resource management purposes."
            }
        ]
    },
    {
        id: 3,
        title: "Photogrammetry Services",
        description: "High-precision 3D modeling and mapping using aerial photography. Ideal for large-scale topographical analysis and infrastructure monitoring.",
        renderVisual: () => <PhotogrammetryVisual />,
        subTopics: [
            {
                name: "Aerial data capture",
                icon: "📸",
                description: "High-resolution image acquisition from aerial platforms to form the basis of detailed mapping and analysis."
            },
            {
                name: "Aerial triangulation",
                icon: "📐",
                description: "Mathematical extension of ground control points to aerial imagery, ensuring the geometric accuracy of the entire block of photos."
            },
            {
                name: "Orthophoto generation",
                icon: "🖼️",
                description: "Creation of geometrically corrected aerial images that can be used as accurate maps for measurements and planning."
            },
            {
                name: "DEM / DTM",
                icon: "⛰️",
                description: "Generation of Digital Elevation Models and Digital Terrain Models to represent ground surface topography in 3D."
            },
            {
                name: "Contouring",
                icon: "〰️",
                description: "Drawing lines of equal elevation to clearly visualize the slope and shape of the terrain on 2D maps."
            },
            {
                name: "2D & 3D Mapping",
                icon: "🏙️",
                description: "Production of detailed two-dimensional plans and three-dimensional models for urban planning and architectural design."
            }
        ]
    },
    {
        id: 4,
        title: "Urban Mapping & GIS",
        description: "Advanced Geographic Information Systems for smart city planning. We transform spatial data into actionable insights for urban development.",
        renderVisual: () => <GISVisual />,
        subTopics: [
            {
                name: "Mapping using UAV photo",
                icon: "🚁",
                description: "Efficient urban data collection using Unmanned Aerial Vehicles for up-to-date city models and infrastructure monitoring."
            },
            {
                name: "Municipal Mapping",
                icon: "🏛️",
                description: "Comprehensive mapping services for local governments to manage assets, zoning, and public services effectively."
            },
            {
                name: "GIS Property mapping",
                icon: "📍",
                description: "Linking spatial property data with ownership information in a GIS environment for streamlined tax assessment and land management."
            }
        ]
    }
];

export default function ServicesPage() {
    const [loaded, setLoaded] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        setLoaded(true);
        // Handle back button to close modal if needed, or simple scroll to top on change
        if (selectedService) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [selectedService]);

    const handleLearnMore = (service) => {
        setSelectedService(service);
    };

    const handleBack = () => {
        setSelectedService(null);
    };

    // ... (imports remain separate or assumed present if not replacing whole file)

    return (
        <div className="min-h-screen bg-gray-50 pb-20">

            {/* Dynamic Header */}
            {!selectedService ? (
                // MAIN LIST HEADER - Construction/Survey Theme
                <div className="relative bg-slate-900 text-white py-28 px-4 overflow-hidden shadow-2xl">
                    {/* Background Image: Construction / Survey Site */}
                    <div className="absolute inset-0 bg-cover bg-center bg-fixed transform scale-105"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop')" }}>
                    </div>
                    {/* Blue & Dark Overlay for text readability + Blueprint Grid */}
                    <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/90"></div>
                    <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                    </div>

                    <div className={`max-w-7xl mx-auto text-center relative z-10 transition-all duration-1000 transform ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
                        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-sm font-semibold mb-4 tracking-wider uppercase backdrop-blur-sm">
                            Engineering Excellence
                        </span>
                        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-2xl">
                            Our Services
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-md">
                            Precision surveying and advanced mapping solutions for the modern world.
                        </p>
                    </div>
                </div>
            ) : (
                // DETAIL VIEW HEADER
                <div className="relative bg-slate-900 text-white py-20 px-4 animate-fadeIn shadow-2xl">
                    <div className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-cd136ce4ebd9?q=80&w=2531&auto=format&fit=crop')" }}>
                    </div>
                    <div className="absolute inset-0 bg-slate-900/90"></div>

                    <button onClick={handleBack} className="absolute top-8 left-6 md:left-20 flex items-center text-blue-400 hover:text-white transition-colors z-20 font-medium group">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center mr-2 group-hover:bg-blue-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        </div>
                        Back to Services
                    </button>
                    <div className="max-w-7xl mx-auto text-center relative z-10 mt-8">
                        <h1 className="text-4xl md:text-6xl font-bold mb-2 tracking-wide text-white drop-shadow-lg">{selectedService.title}</h1>
                        <div className="w-24 h-1.5 bg-blue-500 mx-auto mt-6 rounded-full"></div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                {!selectedService ? (
                    // --- SERVICE LIST VIEW ---
                    <>
                        <div className={`flex items-end justify-between mb-16 border-b border-gray-200 pb-4 transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                            <div>
                                <h2 className="text-4xl font-bold text-gray-900 uppercase tracking-tighter">Surveying <span className="text-blue-600">Divisions</span></h2>
                                <p className="text-gray-500 mt-2 text-lg">Field-to-finish solutions delivered with precision.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {services.map((service, index) => (
                                <div
                                    key={service.id}
                                    className={`bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 flex flex-col group h-full
                    ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}
                  `}
                                    style={{ transitionDelay: `${index * 150 + 500}ms` }}
                                >
                                    <div className="relative overflow-hidden bg-gray-900 h-72">
                                        {/* Zoom effect on visual container */}
                                        <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-1000">
                                            {service.renderVisual()}
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent pointer-events-none"></div>
                                        <div className="absolute bottom-4 left-6 pointer-events-none">
                                            <span className="text-white/80 text-sm font-mono tracking-widest uppercase mb-1 block">Division 0{service.id}</span>
                                        </div>
                                    </div>

                                    <div className="p-8 flex flex-col flex-grow relative">
                                        <h3 className="text-3xl font-bold text-gray-800 mb-4 group-hover:text-blue-600 transition-colors">
                                            {service.title}
                                        </h3>
                                        <div className="w-12 h-1 bg-gray-100 mb-6 group-hover:bg-blue-500 transition-colors duration-500"></div>

                                        <p className="text-gray-600 leading-relaxed mb-8 flex-grow text-lg">
                                            {service.description}
                                        </p>

                                        <div className="pt-6 border-t border-gray-100 mt-auto">
                                            <button
                                                onClick={() => handleLearnMore(service)}
                                                className="w-full py-4 rounded-xl bg-gray-50 text-gray-700 font-bold group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm group-hover:shadow-lg uppercase tracking-wide text-sm"
                                            >
                                                Explore Service
                                                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                ) : (
                    // --- DETAIL VIEW ---
                    <div className="animate-fadeInUp">
                        <div className="space-y-16">

                            {/* Intro Section */}
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-center">
                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                                        <span className="w-2 h-8 bg-blue-600 mr-3 rounded-full"></span>
                                        Overview
                                    </h2>
                                    <p className="text-lg text-gray-600 leading-relaxed border-l-4 border-blue-100 pl-4">
                                        {selectedService.description}
                                    </p>
                                </div>
                                {/* Main Service Visual Thumbnail */}
                                <div className="w-full md:w-1/3 h-48 rounded-xl overflow-hidden shadow-lg border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500 bg-gray-100 relative">
                                    <div className="h-full w-full [&>div]:h-full [&_img]:h-full [&_img]:w-full">
                                        {selectedService.renderVisual()}
                                    </div>
                                </div>
                            </div>

                            {/* Sub-Topics List - "Listed Separately" */}
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center uppercase tracking-wide">
                                    Specialized Services
                                </h3>

                                <div className="space-y-12">
                                    {selectedService.subTopics.map((topic, idx) => (
                                        <div
                                            key={idx}
                                            className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row group hover:shadow-xl transition-all duration-300"
                                        >
                                            {/* Animated Image Section for Sub-Topic */}
                                            <div className="md:w-1/3 bg-gray-900 relative h-64 md:h-auto overflow-hidden flex items-center justify-center group">
                                                {/* Background Image if available, else Pattern */}
                                                {topic.image ? (
                                                    <>
                                                        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                                                            <img src={topic.image} alt={topic.name} className="w-full h-full object-cover" />
                                                        </div>
                                                        <div className="absolute inset-0 bg-slate-900/60 transition-opacity duration-300 group-hover:bg-slate-900/40"></div>
                                                    </>
                                                ) : (
                                                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                                                )}

                                                {/* Custom Animation based on Icon/Topic - Only show if no image */}
                                                {!topic.image && (
                                                    <>
                                                        <div className="relative z-10 p-6 flex flex-col items-center justify-center">
                                                            <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-500 animate-bounce-slow">
                                                                {topic.icon}
                                                            </div>
                                                            {/* Animated Ring */}
                                                            <div className="absolute inset-0 border-2 border-white/10 rounded-full scale-0 group-hover:scale-150 transition-transform duration-1000 opacity-0 group-hover:opacity-100"></div>
                                                            <div className="w-16 h-1 bg-blue-500 rounded-full animate-pulse mt-4"></div>
                                                        </div>

                                                        {/* Scanning Line Effect */}
                                                        <div className="absolute top-0 w-full h-1 bg-blue-400/50 shadow-[0_0_15px_rgba(59,130,246,1)] animate-scan opacity-0 group-hover:opacity-100"></div>
                                                    </>
                                                )}
                                            </div>

                                            {/* Content Section */}
                                            <div className="p-8 md:w-2/3 flex flex-col justify-center">
                                                <h4 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-blue-700 transition-colors">
                                                    {topic.name}
                                                </h4>

                                                <p className="text-gray-600 text-lg mb-6 leading-relaxed flex items-start">
                                                    <svg className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                                    {topic.description}
                                                </p>

                                                <div className="flex gap-4 mt-auto">
                                                    <Link
                                                        href="/contact"
                                                        className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                                                    >
                                                        Enquire Now
                                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Back Button Footer */}
                            <div className="flex justify-center pt-8">
                                <button onClick={handleBack} className="px-10 py-4 bg-white text-gray-600 font-semibold rounded-full border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm hover:shadow-md flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                                    Back to All Services
                                </button>
                            </div>

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
