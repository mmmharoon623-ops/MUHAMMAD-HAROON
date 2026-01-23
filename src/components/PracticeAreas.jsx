export default function PracticeAreas() {
    const areas = [
        {
            title: "Criminal Law",
            icon: "gavel",
            desc: "Representing cases before District, Sessions, and High Courts across various criminal matters within Shariah and statutory frameworks.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        },
        {
            title: "Civil Litigation",
            icon: "account_balance",
            desc: "Expertise in property disputes, contract enforcement, and civil rights litigation with a comparative legal approach.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        },
        {
            title: "Family Law",
            icon: "family_restroom",
            desc: "Skilled in family matters including child marriage laws, marriageable age disputes, and inheritance/succession according to Islamic Law.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        },
        {
            title: "Narcotics & FIA",
            icon: "local_police",
            desc: "Specialized defense and representation in narcotics cases and Federal Investigation Agency (FIA) matters.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        },
        {
            title: "Corporate Law",
            icon: "business_center",
            desc: "Advising on corporate governance, documentation, and litigation for businesses within the legal framework of Pakistan.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        },
        {
            title: "Cyber Law",
            icon: "fossil",
            desc: "Legal representation and advisory services for digital crimes, data protection, and cyber-related legal challenges.",
            color: "from-white to-[#FAFAFA]",
            iconColor: "text-charcoal"
        }
    ];

    return (
        <section className="bg-gray-50 py-24 border-b border-gray-100" id="practice">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-20">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-12 h-1 bg-charcoal rounded-full"></div>
                        <span className="text-charcoal font-black uppercase tracking-[0.2em] text-sm">Our Expertise</span>
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 leading-tight">Practice <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-400">Areas</span></h2>
                    <p className="text-lg text-gray-600 mt-6 max-w-2xl leading-relaxed">Providing professional legal representation and advocacy across diverse domains, anchored in a deep understanding of Shari‘ah and Statutory Law.</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {areas.map((area, i) => (
                        <div key={i} className={`group bg-gradient-to-br ${area.color} border border-gray-100 rounded-sm p-10 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden`}>
                            <div className="absolute -right-8 -bottom-8 opacity-[0.02] group-hover:scale-150 transition-transform duration-700">
                                <span className="material-symbols-outlined text-[10rem]">{area.icon}</span>
                            </div>

                            <div className={`w-16 h-16 bg-white rounded-lg shadow-sm border border-gray-50 flex items-center justify-center mb-10 group-hover:scale-110 transition-transform duration-500`}>
                                <span className={`material-symbols-outlined text-4xl ${area.iconColor}`}>{area.icon}</span>
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-black transition-colors">{area.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-semibold text-sm">
                                {area.desc}
                            </p>

                            <div className="mt-8 flex items-center gap-2 text-[0.65rem] font-black text-gray-400 group-hover:text-black transition-colors tracking-widest">
                                LEARN MORE
                                <span className="material-symbols-outlined text-base">east</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
