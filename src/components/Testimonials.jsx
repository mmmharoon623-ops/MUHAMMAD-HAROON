export default function Testimonials() {
    const memberships = [
        {
            title: "Advocate (Islamabad High Court)",
            org: "Islamabad High Court Bar Association",
            council: "Islamabad Bar Council",
            date: "05/01/2024 – Present",
            current: true
        },
        {
            title: "Advocate (District & Sessions Court)",
            org: "Islamabad Bar Association",
            council: "Islamabad Bar Council",
            date1: "27/09/2021 – Present",
            date2: "27/08/2020 – Present",
            current: true
        }
    ];

    const skills = [
        {
            category: "Communication Skills",
            items: [
                "Client engagement & legal advice",
                "Legal arguments presentation",
                "Negotiating settlements",
                "Simplifying complex legal concepts"
            ],
            icon: "forum",
            color: "blue"
        },
        {
            category: "Organizational Skills",
            items: [
                "Multi-court case management",
                "Legal team coordination",
                "Conference organization",
                "Workflow optimization"
            ],
            icon: "groups",
            color: "purple"
        },
        {
            category: "Legal Expertise",
            items: [
                "Shariah & statutory research",
                "Pleadings & contracts drafting",
                "Criminal, Civil, Family Law",
                "Corporate & Cyber Law"
            ],
            icon: "gavel",
            color: "amber"
        },
        {
            category: "Computer Skills",
            items: [
                "Legal research databases",
                "MS Office Suite mastery",
                "Technical editing",
                "Document transliteration"
            ],
            icon: "computer",
            color: "green"
        }
    ];

    const colorMap = {
        blue: { bg: "bg-gray-50", text: "text-charcoal" },
        purple: { bg: "bg-gray-50", text: "text-charcoal" },
        amber: { bg: "bg-gray-50", text: "text-charcoal" },
        green: { bg: "bg-gray-50", text: "text-charcoal" }
    };

    return (
        <>
            {/* Skills */}
            <section className="bg-white py-24">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-4xl font-black text-gray-900 mb-16 uppercase tracking-tighter">Skills & <span className="underline underline-offset-8 decoration-gray-200">Abilities</span></h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {skills.map((skill, i) => (
                            <div key={i} className="bg-white rounded-none p-10 border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:border-black transform hover:-translate-y-2">
                                <div className={`w-14 h-14 ${colorMap[skill.color].bg} rounded-none border border-gray-100 flex items-center justify-center mx-auto mb-8 shadow-sm group-hover:bg-charcoal transition-colors`}>
                                    <span className={`material-symbols-outlined text-3xl ${colorMap[skill.color].text}`}>{skill.icon}</span>
                                </div>
                                <h3 className="font-black text-gray-900 mb-6 text-center uppercase text-sm tracking-widest">{skill.category}</h3>
                                <ul className="space-y-4">
                                    {skill.items.map((item, j) => (
                                        <li key={j} className="flex items-start gap-3 text-xs text-gray-600 font-bold uppercase tracking-tight">
                                            <span className="w-1.5 h-1.5 bg-black rounded-none mt-1.5 shrink-0"></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Memberships */}
            <section className="bg-charcoal py-32 relative overflow-hidden" id="memberships">
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:60px_60px]"></div>
                </div>

                <div className="max-w-6xl mx-auto px-6 relative z-10">
                    <h2 className="text-4xl font-black text-white mb-16 uppercase tracking-tighter">Professional <span className="underline underline-offset-8 decoration-white/20">Memberships</span></h2>

                    <div className="grid md:grid-cols-2 gap-10">
                        {memberships.map((member, i) => (
                            <div key={i} className="bg-white rounded-none p-12 border border-white/10 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-white transform hover:-translate-y-2">
                                <div className="flex items-start gap-8 flex-col sm:flex-row">
                                    <div className="w-16 h-16 bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 shadow-sm">
                                        <span className="material-symbols-outlined text-charcoal text-4xl">workspace_premium</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-4 mb-4 flex-wrap">
                                            <h3 className="font-black text-gray-900 uppercase text-xl tracking-tight">{member.title}</h3>
                                            {member.current && (
                                                <span className="bg-black text-white px-4 py-1 rounded-none text-[0.65rem] font-black uppercase tracking-widest leading-none shadow-xl">
                                                    ACTIVE
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-500 font-black uppercase tracking-[0.2em] mb-3">{member.org}</p>
                                        <p className="text-xs text-gray-400 font-bold italic mb-6 border-l-2 border-gray-100 pl-4">{member.council}</p>
                                        <div className="space-y-1">
                                            <p className="text-[0.7rem] text-black font-black uppercase tracking-[0.25em] bg-gray-50 border border-gray-100 px-4 py-2 inline-block">{member.date || member.date1}</p>
                                            {member.date2 && (
                                                <div className="block mt-2">
                                                    <p className="text-[0.7rem] text-black font-black uppercase tracking-[0.25em] bg-gray-50 border border-gray-100 px-4 py-2 inline-block">{member.date2}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
