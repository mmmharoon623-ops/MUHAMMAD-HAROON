export default function Experience() {
    const experiences = [
        {
            title: "Associate (Advocate District, Sessions & High Court)",
            company: "Muhammadan Legal Links LLP, Islamabad",
            period: "Dec 2025 – Present",
            date: "12/2025",
            current: true,
            desc: "Dealing with clients, conducting legal research, drafting pleadings, and representing cases before District, Sessions, and High Courts across Criminal, Civil, Family, Narcotics, FIA, Corporate, and Cyber law matters, within the framework of Shariah and statutory law."
        },
        {
            title: "Associate (Research Officer) - Remote",
            company: "Gujranwala Law Chambers",
            period: "Sep 2025 – Present",
            date: "09/2025",
            current: true,
            desc: "Conducting comprehensive legal research, preparing case briefs, drafting legal documents, and assisting senior advocates. Work includes comparative analysis of statutory and Shariah principles and providing remote legal support."
        },
        {
            title: "Associate (Advocate District & Sessions Court)",
            company: "Malik Karim Bakhsh Awan Legal Chamber, Islamabad",
            period: "Sep 2019 – Aug 2025",
            date: "09/2019 – 08/2025",
            current: false,
            desc: "Dealing with clients, conducting legal research, drafting pleadings, and representing cases before District, Sessions, and High Courts."
        },
        {
            title: "Lecturer (Visiting Faculty)",
            company: "Fatima Jinnah Women University",
            period: "Feb 2024 – Jul 2024",
            date: "02/2024 – 07/2024",
            current: false,
            desc: "Taught legal courses with a focus on Sharī'ah and its contemporary applications. Designed course materials, delivered lectures, evaluated student performance, and mentored students to develop critical thinking and analytical abilities."
        },
        {
            title: "Lecturer (Resource Person)",
            company: "Allama Iqbal Open University",
            period: "Feb 2023 – Present",
            date: "02/2023",
            current: true,
            desc: "Delivering online lectures under the Faculty of Arabic and Islamic Culture. Guiding students in assignments and assessments, utilizing digital tools and LMS for interactive education, and providing academic counseling."
        },
    ];

    return (
        <section className="bg-charcoal py-32 relative overflow-hidden" id="experience">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:60px_60px]"></div>
            </div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                <h2 className="text-4xl font-black text-white mb-16 uppercase tracking-tighter">Legal <span className="underline underline-offset-8 decoration-white/20">Experience</span></h2>

                <div className="space-y-10">
                    {experiences.map((exp, i) => (
                        <div key={i} className="bg-white rounded-none p-12 border border-white/10 hover:shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] transition-all duration-500 hover:border-white transform hover:-translate-y-2">
                            <div className="flex justify-between items-start mb-8 gap-6 flex-col md:flex-row">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-6 flex-wrap">
                                        <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tight">{exp.title}</h3>
                                        {exp.current && (
                                            <span className="bg-black text-white px-4 py-1 rounded-none text-[0.65rem] font-black uppercase tracking-widest shadow-xl">
                                                CURRENT
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-black font-black uppercase tracking-[0.2em] text-xs mb-6 border-l-4 border-black pl-4">{exp.company}</p>
                                    <p className="text-gray-600 leading-relaxed font-semibold italic text-base">
                                        {exp.desc}
                                    </p>
                                </div>
                                <div className="shrink-0">
                                    <div className="text-black text-[0.7rem] font-black uppercase tracking-[0.25em] bg-gray-50 border border-gray-200 px-6 py-3 rounded-none inline-block">{exp.period}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
