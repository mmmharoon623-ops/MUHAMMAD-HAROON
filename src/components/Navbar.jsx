import { useState, useEffect } from 'react';
import Logo from './Logo';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isContactSection, setIsContactSection] = useState(false);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    // Track scroll to hide contact button when near contact section
    useEffect(() => {
        const handleScroll = () => {
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                const rect = contactSection.getBoundingClientRect();
                setIsContactSection(rect.top < 100);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
                <div className="flex items-center gap-3 relative z-50">
                    <Logo className="w-9 h-9" />
                    <span className="text-black font-extrabold tracking-tighter text-lg uppercase whitespace-nowrap">Muhammad Haroon</span>
                </div>

                {/* Desktop Menu */}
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

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden relative z-50 p-2 text-charcoal focus:outline-none"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    <span className="material-symbols-outlined text-3xl">
                        {isOpen ? 'close' : 'menu'}
                    </span>
                </button>

                {/* Mobile Menu Overlay */}
                <div className={`fixed inset-0 bg-white z-40 transition-all duration-300 md:hidden flex flex-col items-center justify-center space-y-8 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
                    <a onClick={() => setIsOpen(false)} href="#education" className="text-2xl font-black text-charcoal hover:text-gray-600 uppercase tracking-tight">Education</a>
                    <a onClick={() => setIsOpen(false)} href="#practice" className="text-2xl font-black text-charcoal hover:text-gray-600 uppercase tracking-tight">Practice Areas</a>
                    <a onClick={() => setIsOpen(false)} href="#experience" className="text-2xl font-black text-charcoal hover:text-gray-600 uppercase tracking-tight">Experience</a>
                    <a onClick={() => setIsOpen(false)} href="#research" className="text-2xl font-black text-charcoal hover:text-gray-600 uppercase tracking-tight">Research</a>
                    <a onClick={() => setIsOpen(false)} href="#conferences" className="text-2xl font-black text-charcoal hover:text-gray-600 uppercase tracking-tight">Conferences</a>
                    <a
                        onClick={() => setIsOpen(false)}
                        href="#contact"
                        className="bg-charcoal text-white px-8 py-3 rounded-sm font-black text-lg uppercase tracking-[0.2em] shadow-lg mt-4"
                    >
                        Contact Now
                    </a>
                </div>
            </div>
        </nav>
    );
}
