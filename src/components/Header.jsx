"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Services', href: '/services' },
        { name: 'Project Gallery', href: '/gallery' },
        { name: 'Video Gallery', href: '/videos' },
        { name: 'Testimonials', href: '/testimonials' },
    ];

    return (
        <header className="bg-stone-900 fixed w-full top-0 z-50 border-b border-stone-800" style={{ borderTop: '3px solid #F59E0B' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo Section */}
                    <div className="flex-shrink-0 flex items-center cursor-pointer">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-amber-500 flex items-center justify-center flex-shrink-0">
                                <svg
                                    className="w-5 h-5 text-stone-900"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-xl tracking-tight text-white leading-none">GSSR CONSTRUCSUN</span>
                                <span className="text-amber-500 text-xs font-bold tracking-widest uppercase leading-none mt-0.5">LLP — Est. 2014</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-1 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="px-3 py-2 text-gray-300 hover:text-amber-400 font-medium transition-colors duration-200 text-sm uppercase tracking-wide relative group"
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        ))}
                    </nav>

                    {/* Contact Button */}
                    <div className="hidden md:flex items-center">
                        <Link
                            href="/contact"
                            className="bg-amber-500 text-stone-900 px-6 py-2.5 font-black hover:bg-amber-400 transition-all duration-200 shadow-lg text-sm uppercase tracking-widest"
                        >
                            Contact us
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-300 hover:text-amber-400 focus:outline-none"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-stone-800 border-t border-stone-700 absolute w-full shadow-2xl">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-3 text-base font-medium text-gray-300 hover:text-amber-400 hover:bg-stone-700 text-center uppercase tracking-wide"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/contact"
                            className="block w-full text-center px-5 py-3 mt-4 text-base font-black text-stone-900 bg-amber-500 hover:bg-amber-400 uppercase tracking-widest"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Contact us
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
