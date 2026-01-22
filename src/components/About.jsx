export default function About() {
    const education = [
        {
            icon: "psychology",
            title: "Doctor of Philosophy / Ph. D",
            desc: "Islamic Law & Jurisprudence",
            institution: "Dept. of Islamic Law and Jurisprudence / AIOU",
            period: "02/2023 – 06/2026",
            thesis: "“The Doctrine of ‘Maraḍ-al-Mawt’ and it’s Legal Implications in the Light of Sharī‘ah and Law: An Analytical and Comparative Analysis”",
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            icon: "menu_book",
            title: "Master of Laws / LL.M (General)",
            desc: "Critical Analysis in the Light of Islamic Law",
            institution: "School of Law / Bahria University, Islamabad",
            period: "08/2020 – 10/2022",
            thesis: "“Child Marriage Laws In Pakistan: A Critical Analysis in the Light of Islamic Law”",
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            icon: "school",
            title: "LL. B (Hons) Shari‘ah & Law",
            desc: "Integrated Shariah and Modern Law",
            institution: "Faculty of Shari‘ah & Law / IIUI",
            period: "09/2014 – 08/2019",
            gpa: "3.09/4.00",
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            icon: "auto_stories",
            title: "Bachelors of Arts",
            institution: "Faculty of Shari‘ah & Law / IIUI",
            period: "09/2014 – 08/2019",
            gpa: "3.62/4.00",
            color: "text-green-600",
            bg: "bg-green-50"
        },
        {
            icon: "mosque",
            title: "Shahadat-ul-Aalmiyyah",
            desc: "M.A-Arabic & Islamic Studies",
            institution: "Wafaq-ul-Madaris Al-Arabia Pakistan",
            period: "09/2019 – 05/2020",
            gpa: "65%",
            color: "text-teal-600",
            bg: "bg-teal-50"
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
                        <div className="w-8 h-px bg-amber-600"></div>
                        <span className="text-amber-600 font-bold uppercase tracking-widest text-xs">Academic Excellence</span>
                        <div className="w-8 h-px bg-amber-600"></div>
                    </div>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">Education & Certifications</h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">My academic journey reflects a rigorous foundation in both Islamic Jurisprudence and contemporary legal systems, bridging the gap between tradition and modernity.</p>
                </div>

                {/* Education */}
                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    {education.map((edu, i) => (
                        <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-amber-200 transform hover:-translate-y-1">
                            <div className={`w-16 h-16 ${edu.bg} rounded-full flex items-center justify-center mx-auto mb-4 shadow-md`}>
                                <span className={`material-symbols-outlined text-3xl ${edu.color}`}>{edu.icon}</span>
                            </div>
                            <div className="text-xs text-gray-500 mb-2 text-center">{edu.period}</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">{edu.title}</h3>
                            {edu.desc && <p className="text-gray-600 text-sm mb-2 text-center">{edu.desc}</p>}
                            <p className="text-gray-500 text-xs text-center mb-2">{edu.institution}</p>
                            {edu.thesis && <p className="text-xs text-gray-500 border-t border-gray-200 pt-2 mt-2"><span className="font-semibold">Thesis:</span> {edu.thesis}</p>}
                            {edu.gpa && <p className="text-xs text-amber-600 font-semibold text-center">GPA: {edu.gpa}</p>}
                        </div>
                    ))}
                </div>

                {/* Certificates */}
                <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Certificates</h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {certificates.map((cert, i) => (
                            <div key={i} className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-amber-200">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                                        <span className="material-symbols-outlined text-amber-600">verified</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-semibold text-gray-900 text-sm mb-1">{cert.name}</div>
                                        <div className="text-xs text-gray-500">{cert.org}</div>
                                        <div className="text-xs text-amber-600 font-medium mt-1">{cert.year}</div>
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
