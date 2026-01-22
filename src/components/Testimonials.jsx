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

    const references = [
        {
            name: "Dr. Mohyuddin Hashimi",
            title: "Dean Faculty of Arabic & Islamic Studies",
            org: "AIOU",
            email: "mohyuddin.hashmi@aiou.edu.pk",
            phone: "+92-51-9250278"
        },
        {
            name: "Dr. Tahira Ifraq",
            title: "Lecturer, Department of Shari'ah",
            org: "AIOU, Islamabad",
            email: "Tahira.ifraq@aiou.edu.pk",
            phone: "+92-305-5375494"
        }
    ];

    const colorMap = {
        blue: { bg: "bg-blue-50", text: "text-blue-600" },
        purple: { bg: "bg-purple-50", text: "text-purple-600" },
        amber: { bg: "bg-amber-50", text: "text-amber-600" },
        green: { bg: "bg-green-50", text: "text-green-600" }
    };

    return (
        <>
            {/* Skills */}
            <section className="bg-white py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Skills & Abilities</h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {skills.map((skill, i) => (
                            <div key={i} className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-amber-200 transform hover:-translate-y-1">
                                <div className={`w-14 h-14 ${colorMap[skill.color].bg} rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md`}>
                                    <span className={`material-symbols-outlined text-2xl ${colorMap[skill.color].text}`}>{skill.icon}</span>
                                </div>
                                <h3 className="font-bold text-gray-900 mb-4 text-center">{skill.category}</h3>
                                <ul className="space-y-2">
                                    {skill.items.map((item, j) => (
                                        <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                                            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-1.5 shrink-0"></span>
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
            <section className="bg-gray-50 py-20">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12">Professional Memberships</h2>

                    <div className="grid md:grid-cols-2 gap-6 mb-16">
                        {memberships.map((member, i) => (
                            <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-amber-200">
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center shrink-0 shadow-md">
                                        <span className="material-symbols-outlined text-amber-600 text-2xl">workspace_premium</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <h3 className="font-bold text-gray-900">{member.title}</h3>
                                            {member.current && (
                                                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full text-xs font-semibold">
                                                    ACTIVE
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-600 mb-1">{member.org}</p>
                                        <p className="text-sm text-gray-600 mb-2">{member.council}</p>
                                        <p className="text-xs text-amber-600 font-medium">{member.date || member.date1}</p>
                                        {member.date2 && <p className="text-xs text-amber-600 font-medium">{member.date2}</p>}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* References */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">References</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {references.map((ref, i) => (
                                <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
                                    <h4 className="font-bold text-gray-900 text-lg mb-1">{ref.name}</h4>
                                    <p className="text-sm text-amber-600 font-medium mb-3">{ref.title}</p>
                                    <p className="text-sm text-gray-600 mb-3">{ref.org}</p>
                                    <div className="space-y-2 text-sm text-gray-500">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base">mail</span>
                                            {ref.email}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base">call</span>
                                            {ref.phone}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
