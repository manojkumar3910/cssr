import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-stone-900 text-white pt-16 pb-8" style={{ borderTop: '3px solid #F59E0B' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Column 1: Company Info */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold tracking-wider text-amber-500">
                            GSSR CONSTRUCSUN LLP
                        </h2>
                        <div className="text-gray-400 space-y-2 text-sm leading-relaxed">
                            <p>10/5, 7th Street, Periyar Nagar,</p>
                            <p>Velachery West,</p>
                            <p>Chennai - 600088 Tamil Nadu , India</p>
                        </div>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p className="flex items-center gap-2">
                                <span className="text-amber-500">📞</span> +91 9840066122
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="text-amber-500">📞</span> +91 9677666122
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="text-amber-500">📞</span> +91 9840566122
                            </p>
                            <p className="flex items-center gap-2">
                                <span className="text-amber-500">☎️</span> 044 22455477
                            </p>
                            <p className="flex items-center gap-2 mt-4">
                                <span className="text-amber-500">✉️</span> gsdeccon@gmail.com
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b-2 border-amber-500 inline-block pb-1">Quick Links</h3>
                        <ul className="space-y-4">
                            <li>
                                <Link href="/" className="text-gray-400 hover:text-amber-400 transition-colors uppercase text-sm tracking-wide block">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="text-gray-400 hover:text-amber-400 transition-colors uppercase text-sm tracking-wide block">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="text-gray-400 hover:text-amber-400 transition-colors uppercase text-sm tracking-wide block">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/gallery" className="text-gray-400 hover:text-amber-400 transition-colors uppercase text-sm tracking-wide block">
                                    Gallery
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-gray-400 hover:text-amber-400 transition-colors uppercase text-sm tracking-wide block">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Deccon House / Extra Content */}
                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-semibold mb-6 border-b-2 border-amber-500 inline-block pb-1">Deccon House</h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Building dreams with precision and excellence. We are committed to delivering top-notch engineering and contracting services across Tamil Nadu.
                        </p>
                        {/* Map Placeholder or Badge */}
                        <div className="w-full h-48 rounded-lg overflow-hidden border border-gray-700 shadow-lg relative group">
                            <iframe
                                width="100%"
                                height="100%"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight="0"
                                marginWidth="0"
                                src="https://maps.google.com/maps?q=10%2F5%2C%207th%20Street%2C%20Periyar%20Nagar%2C%20Velachery%20West%2C%20Chennai%20-%20600088&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                className="transition-opacity duration-500"
                                title="GSSR Location Map"
                            ></iframe>
                            <a
                                href="https://maps.app.goo.gl/SVSFk8p5YxcFqMHZ9"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute inset-0 z-10 bg-transparent block"
                                aria-label="Open in Google Maps"
                            ></a>
                        </div>
                    </div>

                    {/* Column 4: Newsletter or CTA (Optional based on modern design standards, filling 4th col) */}
                    {/* User didn't specify 4th column content explicitly other than Quick Links and the contact info. 
              The list "Deccon House HOME ABOUT US GALLERY CONTACT US Quick links" seems to be what they wanted in the footer.
              I'll organize "Deccon House" as a title maybe? Or just a section.
              The text provided: "Deccon House HOME ABOUT US GALLERY CONTACT US Quick links"
              I've put "HOME ABOUT US..." under "Quick Links".
              "Deccon House" I used as a title for the 3rd column.
           */}

                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>Copyright 2026 All Rights Reserved by GSSR CONSTRUCSUN LLP</p>
                    <p className="mt-2 md:mt-0">Designed by <span className='text-amber-500 font-medium'>Professional UI</span></p>
                </div>
            </div>
        </footer>
    );
}
