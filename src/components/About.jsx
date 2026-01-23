export default function About() {
    const education = [
        {
            icon: "psychology",
            title: "Doctor of Philosophy / Ph. D",
            desc: "Islamic Law & Jurisprudence",
            institution: "Dept. of Islamic Law and Jurisprudence / AIOU",
            period: "02/2023 – 06/2026",
            thesis: "“The Doctrine of ‘Maraḍ-al-Mawt’ and it’s Legal Implications in the Light of Sharī‘ah and Law: An Analytical and Comparative Analysis”",
            color: "text-charcoal",
            bg: "bg-gray-100"
        },
        {
            icon: "menu_book",
            title: "Master of Laws / LL.M (General)",
            desc: "Critical Analysis in the Light of Islamic Law",
            institution: "School of Law / Bahria University, Islamabad",
            period: "08/2020 – 10/2022",
            thesis: "“Child Marriage Laws In Pakistan: A Critical Analysis in the Light of Islamic Law”",
            color: "text-charcoal",
            bg: "bg-gray-100"
        },
        {
            icon: "school",
            title: "LL. B (Hons) Shari‘ah & Law",
            desc: "Integrated Shariah and Modern Law",
            institution: "Faculty of Shari‘ah & Law / IIUI",
            period: "09/2014 – 08/2019",
            gpa: "3.09/4.00",
            color: "text-charcoal",
            bg: "bg-gray-100"
        },
        {
            icon: "auto_stories",
            title: "Bachelors of Arts",
            institution: "Faculty of Shari‘ah & Law / IIUI",
            period: "09/2014 – 08/2019",
            gpa: "3.62/4.00",
            color: "text-charcoal",
            bg: "bg-gray-100"
        },
        {
            icon: "mosque",
            title: "Shahadat-ul-Aalmiyyah",
            desc: "M.A-Arabic & Islamic Studies",
            institution: "Wafaq-ul-Madaris Al-Arabia Pakistan",
            period: "09/2019 – 05/2020",
            gpa: "65%",
            color: "text-charcoal",
            bg: "bg-gray-100"
        },
    ];

    const certificates = [
        { name: "Language Proficiency Certificate", org: "International Islamic University, Islamabad", year: "08/2019" },
        { name: "Family Law Clinic", org: "IIUI & Arizona State University, USA", year: "08/2017 – 09/2018" },
        { name: "Cert. In Professional Translation & Interpretation", org: "Dept. of Translation & Interpretation / IIUI", year: "09/2018 – 02/2019" },
        { name: "Certificate English Language Course", org: "National University of Modern Languages (NUML)", year: "09/2013 - 02/2014" },
        { name: "Foundation English Language Course", org: "National University of Modern Languages (NUML)", year: "02/2012 - 08/2013" },
    ];

    return (
        <section className="bg-white py-20" id="education">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-2 mb-3">
                        <div className="w-8 h-px bg-charcoal"></div>
                        <span className="text-charcoal font-black uppercase tracking-[0.3em] text-[0.6rem]">Academic Excellence</span>
                        <div className="w-8 h-px bg-charcoal"></div>
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-4 leading-tight uppercase tracking-tighter">Education & <span className="underline underline-offset-8 decoration-gray-200">Certifications</span></h2>
                </div>

                {/* Education */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {education.map((edu, i) => (
                        <div key={i} className="bg-white rounded-sm p-8 hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-black transform hover:-translate-y-2">
                            <div className={`w-16 h-16 ${edu.bg} rounded-none flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-100`}>
                                <span className={`material-symbols-outlined text-3xl ${edu.color}`}>{edu.icon}</span>
                            </div>
                            <div className="text-[0.65rem] text-charcoal font-black uppercase tracking-widest mb-4 justify-center flex opacity-60">{edu.period}</div>
                            <h3 className="text-lg font-black text-gray-900 mb-2 text-center uppercase tracking-tight">{edu.title}</h3>
                            {edu.desc && <p className="text-gray-600 text-xs mb-3 text-center font-bold italic">{edu.desc}</p>}
                            <p className="text-gray-400 text-[0.7rem] text-center mb-4 uppercase font-black tracking-tighter">{edu.institution}</p>
                            {edu.thesis && <p className="text-[0.7rem] text-gray-500 border-t border-gray-100 pt-4 mt-4 leading-relaxed"><span className="font-black text-black">Thesis:</span> {edu.thesis}</p>}
                            {edu.gpa && <p className="text-[0.7rem] text-black font-black text-center mt-4 tracking-widest">GPA: {edu.gpa}</p>}
                        </div>
                    ))}
                </div>

                {/* Certificates */}
                <div>
                    <h3 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tighter">Certificates</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {certificates.map((cert, i) => (
                            <div key={i} className="bg-gray-50 rounded-sm p-6 border border-transparent hover:border-charcoal hover:shadow-xl transition-all duration-500">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-white border border-gray-100 flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-charcoal">verified</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-black text-gray-900 text-sm mb-1 uppercase tracking-tight">{cert.name}</div>
                                        <div className="text-[0.65rem] text-gray-400 font-bold uppercase">{cert.org}</div>
                                        <div className="text-[0.65rem] text-black font-black mt-2 tracking-widest">{cert.year}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
