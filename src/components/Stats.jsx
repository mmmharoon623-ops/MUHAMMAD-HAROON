export default function Stats() {
    return (
        <section className="bg-charcoal py-32 relative overflow-hidden" id="stats">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <div className="w-12 h-px bg-white/30"></div>
                        <span className="text-white font-black uppercase tracking-[0.3em] text-[0.6rem]">Mission Statement</span>
                        <div className="w-12 h-px bg-white/30"></div>
                    </div>
                    <h2 className="text-5xl font-black text-white mb-8 uppercase tracking-tighter leading-none">
                        Upholding Justice through <span className="underline underline-offset-8 decoration-white/20">Shariah & Law</span>
                    </h2>
                    <p className="text-gray-300 leading-relaxed mb-12 font-medium text-xl max-w-2xl mx-auto italic">
                        "As a dedicated legal professional and scholar, I am committed to bridging the principles of Islamic Jurisprudence with contemporary legal frameworks to create authoritative, integrity-driven solutions."
                    </p>
                    <a href="#about" className="inline-block bg-white text-black px-12 py-5 rounded-none font-black hover:bg-black hover:text-white transition-all shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-1 uppercase tracking-widest text-xs">
                        Learn More
                    </a>
                </div>
            </div>
        </section>
    );
}
