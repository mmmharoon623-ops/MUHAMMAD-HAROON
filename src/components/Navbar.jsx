import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar() {
    const [isContactSection, setIsContactSection] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const rect = contactSection.getBoundingClientRect();
                // If top of contact section is near or above the viewport top
                setIsContactSection(rect.top < 100);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                    <Logo className="w-9 h-9" />
                    <span className="text-black font-extrabold tracking-tighter text-lg uppercase whitespace-nowrap">Muhammad Haroon</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm">
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#education">Education</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#practice">Practice Areas</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#experience">Experience</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#research">Research</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#conferences">Conferences</a>

                    {!isContactSection && (
                        <a
                            href="#contact"
                            className="bg-charcoal text-white px-7 py-2.5 rounded-sm font-black hover:bg-black shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-all transform hover:-translate-y-0.5 active:scale-95 text-[0.65rem] uppercase tracking-[0.2em]"
                        >
                            Contact Now
                        </a>
                    )}
                </div>
            </div>
        </nav>
    );
}
