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
        <section className="bg-gray-50 py-20" id="experience">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-12">Legal Experience</h2>

                <div className="space-y-6">
                    {experiences.map((exp, i) => (
                        <div key={i} className="bg-white rounded-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:border-amber-200 transform hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                                        <h3 className="text-xl font-bold text-gray-900">{exp.title}</h3>
                                        {exp.current && (
                                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                                                CURRENT
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-amber-600 font-semibold mb-3">{exp.company}</p>
                                    <p className="text-gray-600 leading-relaxed">{exp.desc}</p>
                                </div>
                                <div className="text-right ml-4">
                                    <div className="text-gray-500 text-sm font-medium bg-gray-50 px-3 py-1 rounded-lg">{exp.period}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
