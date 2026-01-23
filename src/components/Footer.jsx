import Logo from './Logo';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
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
                        <h4 className="font-semibold mb-4 text-amber-500 uppercase text-xs tracking-widest">Navigation</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#practice" className="hover:text-white transition-colors">Practice Areas</a></li>
                            <li><a href="#experience" className="hover:text-white transition-colors">Experience</a></li>
                            <li><a href="#research" className="hover:text-white transition-colors">Research</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500 uppercase text-xs tracking-widest">Expertise</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Civil Litigation</li>
                            <li>Criminal Law</li>
                            <li>Family Law</li>
                            <li>Shariah Law</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-amber-500 uppercase text-xs tracking-widest">Communication</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Islamabad, Pakistan</li>
                            <li>+92-336-6239623</li>
                            <li>mmmharoon623@gmail.com</li>
                        </ul>
                        <div className="flex gap-3 mt-6">
                            <a
                                href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-amber-600 transition-all hover:-translate-y-1 shadow-lg"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-amber-600 transition-all hover:-translate-y-1 shadow-lg"
                            >
                                <span className="material-symbols-outlined text-xl">mail</span>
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
