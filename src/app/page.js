"use client";
import Link from 'next/link';
import ClientsSlideshow from '../components/ClientsSlideshow';

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center text-white overflow-hidden">
        {/* Background Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center z-0 transform hover:scale-105 transition-transform duration-[20s]"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-blue-900/40"></div>
          {/* Blueprint Grid Overlay */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center md:text-left">
          <div className="md:max-w-3xl animate-fadeInUp">
            <span className="inline-block py-2 px-4 rounded-full bg-blue-600/20 border border-blue-400/30 text-blue-300 font-semibold mb-6 tracking-widest uppercase backdrop-blur-md">
              Collaborative Excellence
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
              GSSR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">CONSTRUCSUN</span> LLP
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light leading-relaxed">
              Working in association with Deccon Engineering. We prioritize your vision with a collaborative approach to achieve construction excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="px-8 py-4 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-500/30 flex items-center justify-center group"
              >
                Our Services
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About / Vision Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image Grid */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800" alt="Construction Site" className="rounded-2xl shadow-xl w-full h-64 object-cover transform translate-y-8 animate-fadeInLeft" />
                <img src="https://images.unsplash.com/photo-1581094794329-cd136ce4ebd9?auto=format&fit=crop&q=80&w=800" alt="Surveying Equipment" className="rounded-2xl shadow-xl w-full h-64 object-cover animate-fadeInRight delay-200" />
              </div>
              {/* Floating Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-900 text-white p-6 rounded-full shadow-2xl border-4 border-white text-center w-40 h-40 flex flex-col items-center justify-center z-10 animate-zoomIn delay-300">
                <span className="text-4xl font-bold animate-pulse-slow">10+</span>
                <span className="text-xs uppercase tracking-wide mt-1">Years of Excellence</span>
              </div>
            </div>

            {/* Content */}
            <div className="lg:pl-8 animate-fadeInRight delay-400">
              <h4 className="text-blue-600 font-bold uppercase tracking-widest mb-4 animate-fadeInUp">Who We Are</h4>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight animate-fadeInUp delay-100">
                Building the Future with <br /><span className="text-blue-600">Precision & Partnership</span>
              </h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p className="animate-fadeInUp delay-200">
                  <strong className="text-gray-900">GSSR Consructsun LLP</strong> works in association with Deccon Engineering and believes in a collaborative approach towards project completion. We prioritize our clients' vision and goals to achieve success.
                </p>
                <div className="pl-6 border-l-4 border-orange-500 italic text-gray-700 animate-fadeInUp delay-300">
                  "With our team of experts and commitment to excellence, our aim is to become a leading name in the construction industry."
                </div>
                <p className="animate-fadeInUp delay-400">
                  We look forward to serving our clients in the long term, building relationships founded on trust, quality, and delivered results.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Survey Division Highlight */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-900/10 skew-x-12 transform origin-top"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/10 rounded-full filter blur-3xl"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fadeInDown">GSSR Survey Division</h2>
            <div className="w-24 h-1 bg-orange-500 mx-auto mb-8 animate-slideInUp"></div>
            <p className="text-xl text-gray-300 leading-relaxed animate-fadeInUp delay-100">
              A fully qualified territory-based land surveying firm providing all levels of engineering and construction surveying services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group animate-slideInUp">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">👷</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Expert Team</h3>
              <p className="text-gray-400">
                Our surveying team consists of experts with extensive experience on a number of highly successful large-scale projects.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group animate-slideInUp delay-100">
              <div className="w-16 h-16 bg-orange-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🛡️</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Fully Insured & Qualified</h3>
              <p className="text-gray-400">
                We maintain the highest standards of safety and compliance, giving you peace of mind on every project site.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors group animate-slideInUp delay-200">
              <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-3xl">🛰️</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Latest Technology</h3>
              <p className="text-gray-400">
                Kitted out with the latest surveying stations, laser scanning, and remote sensing equipment for unmatched accuracy.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/services" className="inline-block px-10 py-4 border border-blue-500 text-blue-400 font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all uppercase tracking-wide animate-fadeInUp delay-300">
              Explore Survey Services
            </Link>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fadeInUp">Ready to Start Your Project?</h2>
          <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto animate-fadeInUp delay-100">
            Contact GSSR Consructsun LLP today for collaborative engineering and precision surveying solutions.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-800 px-10 py-4 rounded-lg font-bold shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all text-lg animate-slideInUp delay-200"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Clients Section */}
      <ClientsSlideshow />
    </div>
  );
}
