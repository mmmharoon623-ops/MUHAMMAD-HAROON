import { useState } from 'react';

export default function Contact() {
    const [formState, setFormState] = useState('idle'); // idle, submitting, success
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: 'Legal Consultation',
        message: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormState('submitting');

        // Simulating form submission (using FormSubmit.co approach)
        try {
            const response = await fetch("https://formsubmit.co/ajax/985b4ef1da966ee1aba9aeb2a159d0dd", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setFormState('success');
                setFormData({ name: '', email: '', phone: '', subject: 'Legal Consultation', message: '' });
                setTimeout(() => setFormState('idle'), 5000);
            }
        } catch (error) {
            console.error("Submission error:", error);
            setFormState('idle');
            alert("There was an error sending your message. Please try again.");
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section className="bg-white py-24" id="contact">
            <div className="max-w-6xl mx-auto px-6">
                <div className="mb-20">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-12 h-1 bg-amber-600 rounded-full"></div>
                        <span className="text-amber-600 font-black uppercase tracking-[0.2em] text-sm">Get In Touch</span>
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 leading-tight">Legal <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-500">Consultation</span></h2>
                    <p className="text-lg text-gray-600 mt-6 max-w-2xl leading-relaxed">Schedule a consultation for professional legal advice, academic collaboration, or research inquiries.</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-16">
                    {/* Left Side */}
                    <div className="lg:col-span-2">
                        <div className="space-y-10">
                            <div>
                                <h3 className="text-2xl font-black text-gray-900 mb-6 italic">Professional Channels</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center shrink-0 shadow-xl">
                                            <span className="material-symbols-outlined text-white text-2xl">call</span>
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Call / WhatsApp</div>
                                            <div className="text-xl font-bold text-gray-900">0092-336-6239623</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center shrink-0 shadow-xl">
                                            <span className="material-symbols-outlined text-white text-2xl">mail</span>
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Email Me</div>
                                            <a
                                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xl font-bold text-gray-900 break-all hover:text-amber-600 transition-colors"
                                            >
                                                mmmharoon623@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-gray-900 rounded-2xl flex items-center justify-center shrink-0 shadow-xl">
                                            <span className="material-symbols-outlined text-white text-2xl">location_on</span>
                                        </div>
                                        <div>
                                            <div className="text-xs font-black text-amber-600 uppercase tracking-widest mb-1">Office</div>
                                            <div className="text-xl font-bold text-gray-900">Islamabad, Pakistan</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100">
                                <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-amber-600">badge</span>
                                    Research Impact
                                </h4>
                                <a
                                    href="https://orcid.org/0000-0003-1980-5127?lang=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors"
                                >
                                    VIEW ORCID PROFILE
                                    <span className="material-symbols-outlined text-base">open_in_new</span>
                                </a>
                            </div>

                            <div>
                                <h4 className="font-bold text-gray-900 mb-4">Professional Presence</h4>
                                <div className="flex gap-4">
                                    <a href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#0077b5] rounded-2xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg">
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                    </a>
                                    <a href="https://wa.me/923366239623" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#25D366] rounded-2xl flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg">
                                        <span className="material-symbols-outlined text-3xl font-bold">chat</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-3">
                        <div className="bg-white border border-gray-100 rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)]">
                            {formState === 'success' ? (
                                <div className="h-[500px] flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                                        <span className="material-symbols-outlined text-green-600 text-5xl font-bold">check</span>
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2">Message Sent!</h3>
                                    <p className="text-gray-600">Thank you for your inquiry. I will get back to you shortly.</p>
                                </div>
                            ) : (
                                <form
                                    action="https://formsubmit.co/985b4ef1da966ee1aba9aeb2a159d0dd"
                                    method="POST"
                                    onSubmit={handleSubmit}
                                    className="space-y-8"
                                >
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                                            <input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 focus:ring-4 focus:ring-amber-50 outline-none transition-all font-bold text-gray-900"
                                                placeholder="Muhammad Haroon"
                                                type="text"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 focus:ring-4 focus:ring-amber-50 outline-none transition-all font-bold text-gray-900"
                                                placeholder="haroon@example.com"
                                                type="email"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Phone Number</label>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 focus:ring-4 focus:ring-amber-50 outline-none transition-all font-bold text-gray-900"
                                                placeholder="0092-XXX-XXXXXXX"
                                                type="tel"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Subject</label>
                                            <select
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-none rounded-2xl px-6 py-5 focus:ring-4 focus:ring-amber-50 outline-none transition-all font-bold text-gray-900 appearance-none"
                                                required
                                            >
                                                <option>Legal Consultation</option>
                                                <option>Academic Collaboration</option>
                                                <option>Research Inquiry</option>
                                                <option>General Question</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Your Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full bg-gray-50 border-none rounded-[2rem] px-6 py-5 focus:ring-4 focus:ring-amber-50 outline-none resize-none transition-all font-bold text-gray-900"
                                            placeholder="How can I assist you with Shariah or Statutory law?"
                                            rows="6"
                                            required
                                        ></textarea>
                                    </div>

                                    <button
                                        disabled={formState === 'submitting'}
                                        className="w-full bg-gray-900 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-amber-600 hover:shadow-2xl hover:scale-[1.02] transition-all transform flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {formState === 'submitting' ? (
                                            <>
                                                <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                SENDING...
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined font-bold">send</span>
                                                SEND MESSAGE
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
