export default function Research() {
    const papers = [
        {
            topic: "Marriageable Ages & Penalization on Early Marriages in Pakistan: A Critical Analysis",
            journal: "Jihat-ul-Islam, VOL: 16, Is.: 02, 'Y' Category",
            period: "01/2023–06/2023",
            coAuthor: "Muhammad Yousuf",
            link: "https://jihat-ul-islam.com.pk/journal/index.php/jihat-ul-islam/article/view/579/456"
        },
        {
            topic: "Current Challenges in Interfaith Relationships within the Muslim Ummah: A Study of Muhammad Hamidullah’s Contributions",
            journal: "Journal of Semitic religions, Vol: 02, Issue: 02, 'Y' Category",
            period: "07/2023–12/2023",
            coAuthor: "Khaleeq-ur-Rahman",
            link: "https://jsrpk.com/index.php/Journal/article/view/77/57"
        },
        {
            topic: "The Doctrine of Mush’a in Islamic Law: Legal Implications and Challenges in Modern Property Transactions",
            journal: "Journal Harf-o-Sukhan, Vol: 08, Issue: 03, 'Y' Category",
            period: "09/2024",
            coAuthor: "Ubaidullah Khan Qazi",
            link: "https://harf-o-sukhan.com/index.php/Harf-o-sukhan/article/view/1805/1732"
        },
        {
            topic: "Prophetic Methodology and Contemporary Laws on Orphan Care: An Analytical Study",
            journal: "Journal of Bahiseen, Vol. 02, Is. 04, Oct-Dec 2024, 'Y' Category",
            period: "Oct-Dec 2024",
            coAuthor: "Paras Nazneen",
            link: "https://ojs.bahiseen.com/index.php/JoB/issue/view/6"
        },
        {
            topic: "Unconventional Marriages in Contemporary Islamic Law: Legal Validity, Ethical Concerns, and Social Implications",
            journal: "Journal Of Bahiseen, Vol. 03, Is. 02, 'Y' Category",
            period: "April-June 2025",
            coAuthor: "Dr. Tahira Ifraq",
            link: "https://ojs.bahiseen.com/index.php/JoB/article/view/35"
        },
        {
            topic: "Constitutional Bridges: Linking Pakistan’s Law with Global Human Rights through Judicial Interpretation",
            journal: "Pakistan Journal of Law, Analysis And Wisdom, Vol. 04, Is. 06, 'Y' Category",
            period: "June 2025",
            coAuthor: "Dr. Tahira Ifraq",
            link: "https://pjlaw.com.pk/index.php/Journal/article/view/v4i6-42-54"
        }
    ];

    const conferences = [
        {
            topic: "The Development of Islamic Finance in Contemporary Era: An Introductory Analysis",
            event: "3-Days’ Int’l Conference on 'Advancing Islamic Finance Principles, Practices & Regulatory Frameworks for Sustainable Growth'",
            org: "Faculty of Arabic & I.S, AIOU",
            period: "01/11/2023–03/11/2023"
        },
        {
            topic: "Integrating the Prophetic Model of Orphan care into Modern Legal Systems: Challenges & Opportunities",
            event: "2-Days’ International Conference: 'In Search of Global Peace: Guidance from the Sirah of the Last Holy Prophet Hazrat Muhammad ﷺ'",
            org: "National Rahmatul-lil-Aalameen Wa Kahtamun Nabiyyin Authority",
            period: "20/09/2024–21/09/2024"
        }
    ];

    const projects = [
        {
            name: "Technical Editing in Research & Usage of Microsoft Word in Thesis Writing",
            org: "ORIC / Faculty of Arabic, AIOU",
            period: "08/2022-12/2022"
        },
        {
            name: "Right to Private Defense and the five Maqasid-ud-Shariah: a comparative Analysis of Common Law & Islamic Law",
            org: "ORIC / Department of Shariah, AIOU",
            period: "01/2024-04/2024"
        }
    ];

    return (
        <section className="bg-white py-24" id="research">
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-12 h-1 bg-charcoal"></div>
                            <span className="text-charcoal font-black uppercase tracking-[0.3em] text-[0.6rem]">Scholarly Contributions</span>
                        </div>
                        <h2 className="text-5xl font-black text-gray-900 leading-tight uppercase tracking-tighter">Research & <span className="underline underline-offset-8 decoration-gray-200">Publications</span></h2>
                    </div>
                </div>

                {/* Research Papers */}
                <div className="mb-24">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-12 bg-charcoal rounded-sm flex items-center justify-center shadow-2xl">
                            <span className="material-symbols-outlined text-white text-2xl">description</span>
                        </div>
                        <h3 className="text-3xl font-black text-gray-900 italic uppercase tracking-tight">Peer-Reviewed Papers</h3>
                    </div>
                    <div className="grid lg:grid-cols-2 gap-8">
                        {papers.map((paper, i) => (
                            <a
                                href={paper.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={i}
                                className="group relative bg-white border border-gray-100 rounded-sm p-10 hover:border-black hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                            >
                                <div className="absolute top-10 right-10 text-gray-200 group-hover:text-black transition-colors">
                                    <span className="material-symbols-outlined text-3xl">north_east</span>
                                </div>
                                <div className="mb-6 text-black text-[0.65rem] font-black uppercase tracking-widest bg-gray-50 border border-gray-100 inline-block px-4 py-2 rounded-none">{paper.period}</div>
                                <h4 className="text-xl font-black text-gray-900 mb-6 group-hover:text-charcoal transition-colors leading-snug pr-8 uppercase tracking-tight">{paper.topic}</h4>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 text-xs text-gray-600 font-bold uppercase tracking-widest">
                                        <span className="material-symbols-outlined text-lg opacity-40">auto_stories</span>
                                        <span className="italic">{paper.journal}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-gray-400 font-bold uppercase tracking-widest">
                                        <span className="material-symbols-outlined text-lg opacity-40">person</span>
                                        <span>Co-Author: {paper.coAuthor}</span>
                                    </div>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Conferences */}
                    <div>
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-charcoal rounded-sm flex items-center justify-center shadow-2xl">
                                <span className="material-symbols-outlined text-white text-2xl">groups</span>
                            </div>
                            <h3 id="conferences" className="text-3xl font-black text-gray-900 italic uppercase tracking-tight">Conferences</h3>
                        </div>
                        <div className="space-y-8">
                            {conferences.map((conf, i) => (
                                <div key={i} className="bg-white border-l-8 border-charcoal p-10 rounded-none hover:shadow-2xl transition-all duration-500 hover:border-black">
                                    <div className="text-black text-[0.6rem] font-black mb-4 uppercase tracking-[0.2em]">{conf.period}</div>
                                    <h4 className="text-xl font-black text-gray-900 mb-4 uppercase tracking-tighter">{conf.topic}</h4>
                                    <p className="text-gray-500 text-sm italic font-bold mb-4">{conf.event}</p>
                                    <div className="text-gray-400 text-[0.6rem] font-black uppercase tracking-widest">{conf.org}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Research Projects */}
                    <div>
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-charcoal rounded-sm flex items-center justify-center shadow-2xl">
                                <span className="material-symbols-outlined text-white text-2xl">account_tree</span>
                            </div>
                            <h3 className="text-3xl font-black text-gray-900 italic uppercase tracking-tight">Research Projects</h3>
                        </div>
                        <div className="space-y-8">
                            {projects.map((proj, i) => (
                                <div key={i} className="group flex items-start gap-8 p-8 rounded-none border border-transparent hover:border-black hover:bg-white hover:shadow-2xl transition-all duration-500">
                                    <div className="w-14 h-14 bg-gray-50 border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-charcoal transition-colors duration-500">
                                        <span className="material-symbols-outlined text-charcoal group-hover:text-white transition-colors">task_alt</span>
                                    </div>
                                    <div>
                                        <div className="text-black text-[0.6rem] font-black mb-2 uppercase tracking-[0.2em]">{proj.period}</div>
                                        <h4 className="font-black text-gray-900 mb-2 uppercase text-lg tracking-tight">{proj.name}</h4>
                                        <div className="text-gray-400 text-xs font-bold uppercase tracking-widest">{proj.org}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
