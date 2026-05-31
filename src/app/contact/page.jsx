"use client";

import React, { useState } from 'react';

export default function ContactPage() {
    const [formState, setFormState] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormState({
            ...formState,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formState);
        alert('Thank you for your message. We will get back to you shortly.');
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2670&auto=format&fit=crop')" }}>
                    <div className="absolute inset-0 bg-stone-900/85"></div>
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-amber-500 z-10"></div>
                </div>
                <div className="relative z-10 text-center container mx-auto px-6">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fadeInUp">Get in Touch</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light animate-fadeInUp delay-100">
                        We are here to assist you with all your surveying and engineering needs.
                    </p>
                </div>
            </section>

            <section className="py-20 bg-stone-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Information */}
                        <div className="space-y-12">
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                                <div className="w-20 h-1.5 bg-amber-600 rounded-full mb-8"></div>
                                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                    Reach out to our team for consultations, project estimates, or any inquiries regarding our services.
                                </p>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-14 h-14 bg-amber-100 flex items-center justify-center flex-shrink-0 text-2xl text-amber-700">
                                    📍
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Our Office</h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        10/5, 7th Street, Periyar Nagar,<br />
                                        Velachery West,<br />
                                        Chennai - 600088, Tamil Nadu, India
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0 text-2xl text-orange-600">
                                    📞
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Phone</h3>
                                    <div className="text-gray-600 space-y-1">
                                        <p>+91 9840066122</p>
                                        <p>+91 9677666122</p>
                                        <p>+91 9840566122</p>
                                        <p>044 22455477</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start space-x-6">
                                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-2xl text-green-600">
                                    ✉️
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
                                    <p className="text-gray-600 hover:text-blue-600 transition-colors">
                                        gsdeccon@gmail.com
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h3>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                                            placeholder="John Doe"
                                            value={formState.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                                            placeholder="john@example.com"
                                            value={formState.email}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                                        placeholder="+91 ..."
                                        value={formState.phone}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div>
                                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all outline-none"
                                        value={formState.subject}
                                        onChange={handleChange}
                                    >
                                        <option value="">Select a Topic</option>
                                        <option value="Surveying Services">Surveying Services</option>
                                        <option value="Project Enquiry">Project Enquiry</option>
                                        <option value="Career">Career Opportunities</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="5"
                                        required
                                        className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-amber-500 focus:bg-white focus:ring-2 focus:ring-amber-200 transition-all outline-none resize-none"
                                        placeholder="How can we help you?"
                                        value={formState.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-4 bg-amber-600 text-white font-bold rounded-lg shadow-lg hover:bg-amber-700 hover:shadow-xl transition-all transform hover:-translate-y-1"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="h-[400px] w-full bg-slate-200 relative">
                <iframe
                    title="GSSR Office Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.6749870183187!2d80.22019707507646!3d12.986663587330058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676100c5c4ad%3A0xc304a0e281515234!2s7th%20St%2C%20Periyar%20Nagar%2C%20Velachery%2C%20Chennai%2C%20Tamil%20Nadu%20600042!5e0!3m2!1sen!2sin!4v1709600000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                {/* Helper overlay to make map interactive only when needed or just style it */}
                <div className="absolute inset-0 pointer-events-none border-t-4 border-amber-500/20"></div>
            </section>
        </div>
    );
}
