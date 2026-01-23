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
                            <span className="block text-xl uppercase tracking-[0.3em] text-charcoal/60 mb-4 font-black">Muhammad Haroon</span>
                            Bridging <span className="underline underline-offset-8 decoration-1 decoration-gray-200">Shariah</span><br />& Modern Law
                        </h1>
                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            My journey as a Ph.D Scholar & Advocate reflects my unwavering commitment to integrating Islamic Principles into the legal landscape. I am eager to contribute at the intersection of Common and Islamic Jurisprudence, both in academia and the legal profession.
                        </p>
                        <div className="flex flex-wrap gap-3 mb-8">
                            <a
                                href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn Profile of Muhammad Haroon"
                                className="bg-[#2B2B2B] text-white px-5 py-3 rounded-lg font-bold hover:bg-black hover:shadow-2xl transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                LinkedIn
                            </a>
                            <a
                                href="https://wa.me/923366239623"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Chat with Muhammad Haroon on WhatsApp"
                                className="bg-[#2B2B2B] text-white px-5 py-3 rounded-lg font-bold hover:bg-black hover:shadow-2xl transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <span className="material-symbols-outlined text-xl">chat</span>
                                WhatsApp
                            </a>
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Email Muhammad Haroon"
                                className="bg-black text-white px-5 py-3 rounded-lg font-bold hover:bg-charcoal hover:shadow-2xl transition-all flex items-center gap-2 shadow-lg text-sm whitespace-nowrap"
                            >
                                <span className="material-symbols-outlined text-xl">mail</span>
                                Email Me
                            </a>
                        </div>
                        <div className="flex gap-6 text-sm text-gray-600 font-medium">
                            <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                                <span className="material-symbols-outlined text-charcoal text-lg">verified</span>
                                High Court Advocate
                            </div>
                            <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                                <span className="material-symbols-outlined text-charcoal text-lg">school</span>
                                Ph.D Candidate
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative lg:-mt-12">
                        <div className="w-full relative pointer-events-none">
                            <img
                                src={profileImg}
                                alt="Muhammad Haroon"
                                className="w-full h-auto"
                                loading="eager"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
