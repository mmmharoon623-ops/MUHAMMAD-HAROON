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
                        <div className="w-12 h-1 bg-charcoal"></div>
                        <span className="text-charcoal font-black uppercase tracking-[0.3em] text-[0.6rem]">Get In Touch</span>
                    </div>
                    <h2 className="text-5xl font-black text-gray-900 leading-tight uppercase tracking-tighter">Legal <span className="underline underline-offset-8 decoration-gray-200">Consultation</span></h2>
                    <p className="text-lg text-gray-600 mt-6 max-w-2xl leading-relaxed font-semibold">Schedule a consultation for professional legal advice, academic collaboration, or research inquiries.</p>
                </div>

                <div className="grid lg:grid-cols-5 gap-16">
                    {/* Left Side */}
                    <div className="lg:col-span-2">
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-2xl font-black text-gray-900 mb-8 italic uppercase tracking-tight">Professional Channels</h3>
                                <div className="space-y-8">
                                    <div className="flex items-start gap-6">
                                        <div className="w-14 h-14 bg-charcoal rounded-none flex items-center justify-center shrink-0 shadow-2xl">
                                            <span className="material-symbols-outlined text-white text-2xl">call</span>
                                        </div>
                                        <div>
                                            <div className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] mb-1 opacity-60">Call / WhatsApp</div>
                                            <div className="text-xl font-black text-gray-900">0092-336-6239623</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-charcoal rounded-none flex items-center justify-center shrink-0 shadow-2xl">
                                            <span className="material-symbols-outlined text-white text-2xl">mail</span>
                                        </div>
                                        <div>
                                            <div className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] mb-1 opacity-60">Email Me</div>
                                            <a
                                                href="https://mail.google.com/mail/?view=cm&fs=1&to=mmmharoon623@gmail.com"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xl font-black text-gray-900 break-all hover:underline underline-offset-4 decoration-black transition-all"
                                            >
                                                mmmharoon623@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-5">
                                        <div className="w-14 h-14 bg-charcoal rounded-none flex items-center justify-center shrink-0 shadow-2xl">
                                            <span className="material-symbols-outlined text-white text-2xl">location_on</span>
                                        </div>
                                        <div>
                                            <div className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] mb-1 opacity-60">Office</div>
                                            <div className="text-xl font-black text-gray-900 uppercase tracking-tight">Islamabad, Pakistan</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="p-10 bg-gray-50 rounded-none border-l-8 border-charcoal">
                                <h4 className="text-sm font-black text-gray-900 mb-4 flex items-center gap-2 uppercase tracking-widest">
                                    <span className="material-symbols-outlined text-black font-black">badge</span>
                                    Research Impact
                                </h4>
                                <a
                                    href="https://orcid.org/0000-0003-1980-5127?lang=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-xs font-black text-black hover:bg-black hover:text-white px-4 py-2 border border-black transition-all uppercase tracking-widest"
                                >
                                    VIEW ORCID PROFILE
                                    <span className="material-symbols-outlined text-base">open_in_new</span>
                                </a>
                            </div>

                            <div>
                                <h4 className="font-black text-gray-900 mb-6 uppercase tracking-widest text-xs">Professional Presence</h4>
                                <div className="flex gap-4">
                                    <a href="https://www.linkedin.com/in/muhammad-haroon-a3a000b6" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-charcoal rounded-none flex items-center justify-center text-white hover:bg-black transition-all shadow-xl">
                                        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                    </a>
                                    <a href="https://wa.me/923366239623" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-charcoal rounded-none flex items-center justify-center text-white hover:bg-black transition-all shadow-xl">
                                        <span className="material-symbols-outlined text-3xl font-black">chat</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="lg:col-span-3">
                        <div className="bg-white border border-gray-100 rounded-none p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.05)] hover:border-black transition-all duration-500">
                            {formState === 'success' ? (
                                <div className="h-[500px] flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                                    <div className="w-24 h-24 bg-gray-100 rounded-none flex items-center justify-center mb-6">
                                        <span className="material-symbols-outlined text-black text-5xl font-black">check</span>
                                    </div>
                                    <h3 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tighter">Message Sent!</h3>
                                    <p className="text-gray-600 font-bold">Thank you for your inquiry. I will get back to you shortly.</p>
                                </div>
                            ) : (
                                <form
                                    action="https://formsubmit.co/985b4ef1da966ee1aba9aeb2a159d0dd"
                                    method="POST"
                                    onSubmit={handleSubmit}
                                    className="space-y-8"
                                >
                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                            <label className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] ml-1 opacity-60">Full Name</label>
                                            <input
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-b-2 border-transparent rounded-none px-6 py-5 focus:border-black focus:bg-white outline-none transition-all font-black text-gray-900 placeholder:text-gray-300 uppercase text-xs tracking-widest"
                                                placeholder="Muhammad Haroon"
                                                type="text"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] ml-1 opacity-60">Email Address</label>
                                            <input
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-b-2 border-transparent rounded-none px-6 py-5 focus:border-black focus:bg-white outline-none transition-all font-black text-gray-900 placeholder:text-gray-300 uppercase text-xs tracking-widest"
                                                placeholder="haroon@example.com"
                                                type="email"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="space-y-3">
                                            <label className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] ml-1 opacity-60">Phone Number</label>
                                            <input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-b-2 border-transparent rounded-none px-6 py-5 focus:border-black focus:bg-white outline-none transition-all font-black text-gray-900 placeholder:text-gray-300 uppercase text-xs tracking-widest"
                                                placeholder="0092-XXX-XXXXXXX"
                                                type="tel"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] ml-1 opacity-60">Subject</label>
                                            <select
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full bg-gray-50 border-b-2 border-transparent rounded-none px-6 py-5 focus:border-black focus:bg-white outline-none transition-all font-black text-gray-900 appearance-none uppercase text-xs tracking-widest"
                                                required
                                            >
                                                <option>Legal Consultation</option>
                                                <option>Academic Collaboration</option>
                                                <option>Research Inquiry</option>
                                                <option>General Question</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <label className="text-[0.6rem] font-black text-black uppercase tracking-[0.2em] ml-1 opacity-60">Your Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className="w-full bg-gray-50 border-b-2 border-transparent rounded-none px-6 py-5 focus:border-black focus:bg-white outline-none resize-none transition-all font-black text-gray-900 placeholder:text-gray-300 uppercase text-xs tracking-widest"
                                            placeholder="How can I assist you with Shariah or Statutory law?"
                                            rows="5"
                                            required
                                        ></textarea>
                                    </div>

                                    <button
                                        disabled={formState === 'submitting'}
                                        className="w-full bg-black text-white py-6 rounded-none font-black text-sm uppercase tracking-[0.3em] hover:bg-charcoal hover:shadow-2xl transition-all transform flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {formState === 'submitting' ? (
                                            <>
                                                <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                                                SENDING...
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined font-black">send</span>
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
