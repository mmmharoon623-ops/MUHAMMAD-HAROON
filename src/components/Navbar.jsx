import Logo from './Logo';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
                <div className="flex items-center gap-3">
                    <Logo className="w-9 h-9" />
                    <span className="text-black font-extrabold tracking-tighter text-lg uppercase">Muhammad Haroon</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm">
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#about">About</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#education">Education</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#experience">Experience</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#research">Research</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#conferences">Conferences</a>
                    <a className="text-gray-600 hover:text-gray-900 transition-colors" href="#contact">Contact</a>
                    <button className="bg-amber-600 text-white px-5 py-2 rounded font-medium hover:bg-amber-700 shadow-md hover:shadow-lg transition-all">
                        Contact Now
                    </button>
                </div>
            </div>
        </nav>
    );
}
