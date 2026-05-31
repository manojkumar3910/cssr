"use client";

import React from 'react';

const clients = [
    { name: 'TN', logo: '/assets/tn.png' },
    { name: 'RSI', logo: '/assets/rsi.png' },
    { name: 'CMDA', logo: '/assets/cmda.png' },
    { name: 'Godrej', logo: '/assets/goorej.png' },
    { name: 'DLF', logo: '/assets/dlf.png' },
    { name: 'Saveetha', logo: '/assets/saveetha.png' },
    { name: 'MRM', logo: '/assets/mrm.png' },
];

export default function ClientsSlideshow() {
    return (
        <section className="py-16 bg-stone-50 overflow-hidden border-t border-gray-100">
            <div className="container mx-auto px-6 text-center mb-12">
                <h2 className="text-3xl md:text-3xl font-bold text-gray-800 uppercase tracking-wide">Our Clients</h2>
                <div className="w-16 h-1 bg-amber-500 mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="relative w-full overflow-hidden">
                {/* Gradients for fading edges */}
                <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-stone-50 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-stone-50 to-transparent z-10 pointer-events-none"></div>

                <div className="w-max clients-scroll-container">
                    {/* Duplicate list multiple times to ensure seamless scrolling on large screens */}
                    {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
                        <div key={index} className="mx-8 md:mx-12 flex items-center justify-center transition-all duration-300 hover:opacity-100 cursor-pointer transform hover:scale-110">
                            <img
                                src={client.logo}
                                alt={client.name}
                                className="h-16 md:h-20 w-auto object-contain max-w-[150px]"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
