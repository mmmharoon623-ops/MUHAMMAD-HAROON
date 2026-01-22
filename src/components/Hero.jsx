import profileImg from '../haroon.jpg';

export default function Hero() {
    return (
        <section className="bg-white py-16">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Content */}
                    <div className="lg:pt-16">
                        <div className="text-sm text-gray-500  uppercase tracking-wide">I BELIEVE IN JUSTICE</div>
                        <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-none">
                            Bridging <span className="text-amber-600">Shariah</span><br />& Modern Law
                        </h1>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            My journey as a Ph.D Scholar & Advocate reflects my unwavering commitment to integrating Islamic Principles into the legal landscape. I am eager to contribute at the intersection of Common and Islamic Jurisprudence, both in academia and the legal profession.
                        </p>
                        <div className="flex flex-wrap gap-3 mb-8">
                            <a
                                href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#0077b5] text-white px-5 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                LinkedIn
                            </a>
                            <a
                                href="https://wa.me/923366239623"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#25D366] text-white px-5 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <span className="material-symbols-outlined text-2xl">chat</span>
                                WhatsApp
                            </a>
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-gray-900 text-white px-5 py-3 rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <span className="material-symbols-outlined text-2xl">mail</span>
                                Email Me
                            </a>
                        </div>
                        <div className="flex gap-6 text-sm text-gray-600 font-medium">
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-amber-600 text-xl">verified</span>
                                High Court Advocate
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="material-symbols-outlined text-amber-600 text-xl">school</span>
                                Ph.D Candidate
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative lg:-mt-12">
                        <div className="bg-white rounded-3xl p-3 relative border-4 border-gray-50 shadow-2xl overflow-hidden group">
                            <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-xl shadow-xl z-20 border border-gray-100 transform group-hover:scale-105 transition-transform">
                                <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Available for</div>
                                <div className="font-extrabold text-gray-900 text-sm">Legal Consultation</div>
                            </div>
                            <div className="w-full relative overflow-hidden rounded-2xl bg-gray-50">
                                <img
                                    src={profileImg}
                                    alt="Muhammad Haroon"
                                    className="w-full h-auto grayscale contrast-110 brightness-95 group-hover:grayscale-0 transition-all duration-1000 ease-in-out"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
