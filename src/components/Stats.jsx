export default function Stats() {
    return (
        <section className="bg-gray-50 py-16">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-12 h-px bg-amber-600"></div>
                        <span className="text-amber-600 font-medium uppercase tracking-wider text-sm">Mission Statement</span>
                        <div className="w-12 h-px bg-amber-600"></div>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Upholding Justice through <span className="text-amber-600">Shariah & Law</span>
                    </h2>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        As a dedicated legal professional and scholar, I am committed to bridging the principles of Islamic Jurisprudence with contemporary legal frameworks. Through rigorous research and practice, I strive to create solutions that honor both tradition and modernity.
                    </p>
                    <button className="bg-amber-600 text-white px-8 py-3 rounded font-medium hover:bg-amber-700">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
}
