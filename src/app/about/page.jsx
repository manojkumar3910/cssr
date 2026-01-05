"use client";

import React from 'react';
import ClientsSlideshow from '../../components/ClientsSlideshow';

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* 1. Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center bg-fixed"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop')" }}>
                    <div className="absolute inset-0 bg-slate-900/80"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center">
                    <span className="inline-block py-2 px-4 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 font-semibold mb-6 tracking-widest uppercase backdrop-blur-md animate-fadeInDown">
                        About GSSR Construcsun
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight animate-fadeInUp">
                        Precision. <span className="text-blue-500">Partnership.</span> <br /> Progress.
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed animate-fadeInUp delay-200">
                        Working in association with Deccon Engineering to bring your vision to life.
                    </p>
                </div>
            </section>

            {/* 2. Introduction & Survey Division */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8 animate-fadeInLeft">
                            <div>
                                <h4 className="text-blue-600 font-bold uppercase tracking-widest mb-2 animate-fadeInUp"> Who We Are</h4>
                                <h2 className="text-4xl font-bold text-gray-900 mb-6 animate-fadeInUp delay-100"> Collaborative Excellence</h2>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6 animate-fadeInUp delay-200">
                                    <strong className="text-gray-900">GSSR CONSTRUCSUN LLP</strong> works in association with Deccon Engineering and believes in a collaborative approach towards project completion. We prioritize our clients' vision and goals to achieve success.
                                </p>
                                <div className="p-6 bg-gray-50 border-l-4 border-orange-500 rounded-r-xl animate-fadeInUp delay-300">
                                    <p className="italic text-gray-700 font-medium">
                                        "With our team of experts and commitment to excellence, our aim is to become a leading name in the construction industry."
                                    </p>
                                </div>
                            </div>

                            <div className="animate-fadeInUp delay-400">
                                <h3 className="text-2xl font-bold text-gray-900 mb-4">GSSR Survey Division</h3>
                                <p className="text-gray-600 leading-relaxed mb-4">
                                    A fully qualified territory-based land surveying firm providing all levels of engineering and construction surveying services. Our surveying team consists of experts with extensive experience on a number of highly successful large-scale projects.
                                </p>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 font-medium">
                                    <li className="flex items-center animate-slideInUp"><span className="text-green-500 mr-2">✓</span> Fully Insured & Qualified</li>
                                    <li className="flex items-center animate-slideInUp delay-100"><span className="text-green-500 mr-2">✓</span> Latest Surveying Equipment</li>
                                    <li className="flex items-center animate-slideInUp delay-200"><span className="text-green-500 mr-2">✓</span> Laser Scanning Ready</li>
                                    <li className="flex items-center animate-slideInUp delay-300"><span className="text-green-500 mr-2">✓</span> Remote Sensing Capable</li>
                                </ul>
                            </div>
                        </div>

                        <div className="relative h-full min-h-[500px] rounded-2xl overflow-hidden shadow-2xl group animate-fadeInRight">
                            <img
                                src="https://images.unsplash.com/photo-1581094794329-cd136ce4ebd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                                alt="Surveying Team"
                                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Vision, Mission, Values */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Vision */}
                        <div className="bg-white p-10 rounded-2xl shadow-lg border-b-4 border-blue-500 hover:-translate-y-2 transition-transform duration-300 animate-slideInUp">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6 text-3xl animate-zoomIn">👁️</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 animate-fadeInUp">Vision</h3>
                            <p className="text-gray-600 leading-relaxed animate-fadeInUp delay-100">
                                To provide International standard solutions and Geometrics data to the constantly developing world.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="bg-white p-10 rounded-2xl shadow-lg border-b-4 border-orange-500 hover:-translate-y-2 transition-transform duration-300 animate-slideInUp delay-100">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-3xl animate-zoomIn delay-100">🚀</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 animate-fadeInUp">Mission</h3>
                            <p className="text-gray-600 leading-relaxed animate-fadeInUp delay-100">
                                To provide superior quality services and education that Employees are proud of, Investors seek for long term returns, and Clients prefer to their contractors.
                            </p>
                        </div>

                        {/* Values */}
                        <div className="bg-white p-10 rounded-2xl shadow-lg border-b-4 border-green-500 hover:-translate-y-2 transition-transform duration-300 animate-slideInUp delay-200">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6 text-3xl animate-zoomIn delay-200">💎</div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 animate-fadeInUp">Values</h3>
                            <p className="text-gray-600 leading-relaxed animate-fadeInUp delay-100">
                                We believe in quality and standards rather than quantity. We focus on building relationships founded on trust and delivered results.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Personnel & Equipment */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12">
                        {/* Personnel */}
                        <div className="flex-1 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-10 rounded-3xl relative overflow-hidden animate-fadeInLeft">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <h3 className="text-3xl font-bold mb-6 relative z-10 animate-fadeInUp">Our Personnel</h3>
                            <p className="text-gray-300 leading-relaxed mb-6 relative z-10 animate-fadeInUp delay-100">
                                GSSR operate a small, tight-knit and highly qualified team of surveyors. The team has been together for a long period and operate uniformly by structured surveying systems and written operating procedures.
                            </p>
                            <p className="text-gray-300 leading-relaxed relative z-10 border-t border-white/10 pt-6 animate-fadeInUp delay-200">
                                There is a strong focus on supporting one another to achieve a high level of teamwork, professional development, communication and consistently high-level surveying practice.
                            </p>
                        </div>

                        {/* Equipment */}
                        <div className="flex-1 bg-blue-50 p-10 rounded-3xl border border-blue-100 relative animate-fadeInRight">
                            <h3 className="text-3xl font-bold text-gray-900 mb-6 animate-fadeInUp">Advanced Equipment</h3>
                            <p className="text-gray-600 leading-relaxed mb-8 animate-fadeInUp delay-100">
                                GSSR utilize the latest engineering surveying equipment as a standard for all survey teams. Additional support is provided as required utilizing high precision laser scanning equipment and UAV mounted remote sensing, thermal and Micasence multispectral equipment.
                            </p>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {['Digital Level', 'Total Station', 'DGPS', 'Drone', 'Photogrammetry & GIS', 'LIDAR'].map((item, idx) => (
                                    <div key={item} className="bg-white p-3 rounded-lg shadow-sm text-center text-sm font-semibold text-blue-800 border border-blue-100 animate-slideInUp" style={{ animationDelay: `${idx * 50}ms` }}>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Comprehensive Capabilities (The "Services" List from Prompt) */}
            <section className="py-24 bg-gray-900 text-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-bold tracking-widest uppercase animate-fadeInDown">What We Do</span>
                        <h2 className="text-4xl font-bold mt-3 mb-6 animate-fadeInUp">Comprehensive Capabilities</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto animate-fadeInUp delay-100">
                            GSSR undertakes projects in Land Survey, GNSS, Construction, Mining, Transportation, Energy, Agriculture, GIS & Mapping, and Smart City Development.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CapabilityCard
                            title="Civil & General Construction"
                            icon="🏗️"
                            items={[
                                "Highway and road construction and upgrade",
                                "Tunneling roadway infrastructure surveys",
                                "Residential, commercial & industrial",
                                "High rise construction set out",
                                "Subdivision engineering surveys"
                            ]}
                            delay={0}
                        />
                        <CapabilityCard
                            title="Pipeline & Infrastructure"
                            icon="🔧"
                            items={[
                                "Pipeline alignment and ROW setout",
                                "As-built conformance & submittals",
                                "Infrastructure settlement monitoring",
                                "Directional drilling alignment & monitoring",
                                "Shore crossing survey support"
                            ]}
                            delay={1}
                        />
                        <CapabilityCard
                            title="Mining & Plant"
                            icon="⛏️"
                            items={[
                                "Processing Mill Upgrade & duplication",
                                "Paste fill plant & Tailings facilities",
                                "Plant upgrade and shutdown projects",
                                "Tailings dam & Airstrip construction",
                                "Underground Construction surveying"
                            ]}
                            delay={2}
                        />
                        <CapabilityCard
                            title="Aerial Surveying"
                            icon="🚁"
                            items={[
                                "Large scale photogrammetric surveys",
                                "Survey grade topographic data",
                                "Thermal & Multispectral imagery",
                                "Asset inspection & Pipeline corridors",
                                "Extended range UAV systems"
                            ]}
                            delay={3}
                        />
                        <CapabilityCard
                            title="Engineering Support"
                            icon="📐"
                            items={[
                                "Civil construction surveying",
                                "Structural and mechanical surveying",
                                "Volumetric surveys & calibration",
                                "Structural monitoring",
                                "As-built surveys"
                            ]}
                            delay={4}
                        />
                        <CapabilityCard
                            title="Land & Development"
                            icon="🗺️"
                            items={[
                                "Urban and rural land development",
                                "Large and small scale topographic surveys",
                                "Feature surveys",
                                "High-rise & multi-level building surveys",
                                "Construction development survey"
                            ]}
                            delay={5}
                        />
                    </div>
                </div>
            </section>

            {/* 6. Technology Deep Dive */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="space-y-20">
                        {/* DGPS */}
                        <div className="flex flex-col lg:flex-row gap-12 items-center animate-slideInUp">
                            <div className="lg:w-1/2 animate-fadeInLeft">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                    <img src="/assets/rsi.png" alt="DGPS Technology" className="w-full h-80 object-cover bg-gray-100" /> {/* Placeholder/Using Asset */}
                                    <div className="absolute inset-0 bg-blue-900/10"></div>
                                </div>
                            </div>
                            <div className="lg:w-1/2 animate-fadeInRight">
                                <h3 className="text-3xl font-bold text-gray-900 mb-6 animate-fadeInUp">Differential Global Positioning System (DGPS)</h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6 animate-fadeInUp delay-100">
                                    Differential correction techniques are used to enhance the quality of location data gathered using global positioning system (GPS) receivers. Differential correction can be applied in real-time directly in the field or while post processing the data in the office.
                                </p>
                                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 animate-fadeInUp delay-200">
                                    <p className="text-blue-800 font-medium">
                                        Combining real-time and post-processing methods provides flexibility during data collection and improves data integrity.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Drone */}
                        <div className="flex flex-col lg:flex-row-reverse gap-12 items-center animate-slideInUp delay-100">
                            <div className="lg:w-1/2 animate-fadeInRight">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                    <img src="/assets/drone.jpg" alt="Drone Technology" className="w-full h-80 object-cover" />
                                    <div className="absolute inset-0 bg-orange-600/10"></div>
                                </div>
                            </div>
                            <div className="lg:w-1/2 animate-fadeInLeft">
                                <h3 className="text-3xl font-bold text-gray-900 mb-6 animate-fadeInUp">Drone Technology</h3>
                                <p className="text-gray-600 text-lg leading-relaxed mb-6 animate-fadeInUp delay-100">
                                    Capturing huge amounts of large scale data in a short span of time has always been a difficult task. UAV/Drone survey has come as a boon to the geospatial industry for data acquisition. GSSR uses fixed wing and quad copter to acquire images of the area and perform accurate photogrammetry works.
                                </p>
                                <h4 className="font-bold text-gray-900 mb-4 animate-fadeInUp delay-200">Key Applications:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {['Land Survey', 'Mining Survey', 'Inaccessible Sites', 'Heritage Survey', 'Agriculture Survey', 'Construction Monitoring'].map((tag, idx) => (
                                        <span key={tag} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors animate-slideInUp" style={{ animationDelay: `${idx * 50}ms` }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. Clients Section */}
            <ClientsSlideshow />
        </div>
    );
}

// Helper Component for Capabilities
function CapabilityCard({ title, icon, items, delay = 0 }) {
    return (
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-blue-500 transition-colors duration-300 group animate-slideInUp" style={{ animationDelay: `${delay * 100}ms` }}>
            <div className="w-14 h-14 bg-gray-700 rounded-xl flex items-center justify-center text-3xl mb-6 group-hover:bg-blue-600 transition-colors duration-300 animate-zoomIn" style={{ animationDelay: `${delay * 100 + 100}ms` }}>
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4 animate-fadeInUp" style={{ animationDelay: `${delay * 100 + 150}ms` }}>{title}</h3>
            <ul className="space-y-3">
                {items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-400 text-sm animate-fadeInUp" style={{ animationDelay: `${delay * 100 + 150 + idx * 50}ms` }}>
                        <span className="text-blue-500 mr-2 mt-1">•</span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
}
