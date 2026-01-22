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
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><a href="#about" className="hover:text-white">About</a></li>
                            <li><a href="#education" className="hover:text-white">Education</a></li>
                            <li><a href="#experience" className="hover:text-white">Experience</a></li>
                            <li><a href="#research" className="hover:text-white">Research</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Practice Areas</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Civil Litigation</li>
                            <li>Criminal Defense</li>
                            <li>Family Law</li>
                            <li>Shariah Law</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li>Islamabad, Pakistan</li>
                            <li>+92-336-6239623</li>
                            <li>mmmharoon623@gmail.com</li>
                        </ul>
                        <div className="flex gap-3 mt-4">
                            <a href="#" className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                            <a href="#" className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700">
                                <span className="material-symbols-outlined text-sm">mail</span>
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
