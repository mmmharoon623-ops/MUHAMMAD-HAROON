import Logo from './Logo';

export default function Footer() {
    return (
        <footer className="bg-charcoal text-white py-12">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <Logo variant="inverted" className="w-9 h-9" />
                            <span className="text-white font-extrabold tracking-tighter text-lg uppercase">Muhammad Haroon</span>
                        </div>
                        <p className="text-gray-400 text-sm">Bridging Shariah & Modern Law for justice and integrity.</p>
                    </div>

                    <div>
                        <h4 className="font-black mb-6 text-white uppercase text-[0.65rem] tracking-[0.3em] opacity-40">Navigation</h4>
                        <ul className="space-y-3 text-gray-400 text-xs font-bold uppercase tracking-widest">
                            <li><a href="#education" className="hover:text-white hover:underline underline-offset-4 transition-all">Education</a></li>
                            <li><a href="#practice" className="hover:text-white hover:underline underline-offset-4 transition-all">Practice Areas</a></li>
                            <li><a href="#experience" className="hover:text-white hover:underline underline-offset-4 transition-all">Experience</a></li>
                            <li><a href="#research" className="hover:text-white hover:underline underline-offset-4 transition-all">Research</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black mb-6 text-white uppercase text-[0.65rem] tracking-[0.3em] opacity-40">Expertise</h4>
                        <ul className="space-y-3 text-gray-400 text-xs font-bold uppercase tracking-widest">
                            <li className="hover:text-white transition-colors">Civil Litigation</li>
                            <li className="hover:text-white transition-colors">Criminal Law</li>
                            <li className="hover:text-white transition-colors">Family Law</li>
                            <li className="hover:text-white transition-colors">Shariah Law</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-black mb-6 text-white uppercase text-[0.65rem] tracking-[0.3em] opacity-40">Communication</h4>
                        <ul className="space-y-3 text-gray-400 text-xs font-bold uppercase tracking-widest">
                            <li className="hover:text-white transition-colors">Islamabad, Pakistan</li>
                            <li className="hover:text-white transition-colors">+92-336-6239623</li>
                            <li className="hover:text-white transition-colors underline decoration-charcoal">mmmharoon623@gmail.com</li>
                        </ul>
                        <div className="flex gap-4 mt-8">
                            <a
                                href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Follow Muhammad Haroon on LinkedIn"
                                className="w-12 h-12 bg-charcoal rounded-none flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-2xl"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Send an Email to Muhammad Haroon"
                                className="w-12 h-12 bg-charcoal rounded-none flex items-center justify-center hover:bg-white hover:text-black transition-all shadow-2xl"
                            >
                                <span className="material-symbols-outlined text-2xl">mail</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
                    © 2025 Muhammad Haroon. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
