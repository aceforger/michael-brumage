import { useState } from 'react';
import { siteConfig } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 overflow-hidden bg-deep-space">
      <div className="absolute top-0 left-0 w-80 h-80 bg-electric-blue/5 rounded-full blur-3xl"></div>
      <div className="relative w-full max-w-4xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16 reveal">
          <span className="text-solar-yellow text-sm uppercase tracking-[0.2em] font-bold">Get in Touch</span>
          <h2 className="font-display text-4xl md:text-5xl text-white mt-4">Contact Michael</h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="h-px w-14 bg-gradient-to-r from-transparent to-electric-blue/60"></span>
            <span className="text-2xl">🚀</span>
            <span className="h-px w-14 bg-gradient-to-l from-transparent to-rocket-orange/60"></span>
          </div>
        </div>
        <div className="grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 space-y-4 reveal">
            <div className="bg-white/5 backdrop-blur-sm border border-electric-blue/10 rounded-3xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-electric-blue/20 rounded-full flex items-center justify-center text-xl">📧</div>
                <div>
                  <span className="text-cloud-white/40 text-xs uppercase tracking-wider">Email</span>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="block text-white hover:text-solar-yellow transition-colors text-sm font-bold">{siteConfig.contactEmail}</a>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-electric-blue/10 rounded-3xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-rocket-orange/20 rounded-full flex items-center justify-center text-xl">📞</div>
                <div>
                  <span className="text-cloud-white/40 text-xs uppercase tracking-wider">Phone</span>
                  <a href={`tel:${siteConfig.contactPhone}`} className="block text-white hover:text-solar-yellow transition-colors text-sm font-bold">{siteConfig.contactPhone}</a>
                </div>
              </div>
            </div>
          </div>
          <div className="md:col-span-3 reveal" style={{ transitionDelay: '200ms' }}>
            <form onSubmit={handleSubmit} className="bg-white/5 backdrop-blur-sm border border-electric-blue/10 rounded-3xl p-8 shadow-xl space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-cloud-white/50 text-sm mb-1 uppercase tracking-wider text-xs font-bold">Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 bg-cosmic-navy/50 border border-electric-blue/20 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-solar-yellow/50 transition-all duration-300" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-cloud-white/50 text-sm mb-1 uppercase tracking-wider text-xs font-bold">Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 bg-cosmic-navy/50 border border-electric-blue/20 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-solar-yellow/50 transition-all duration-300" placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-cloud-white/50 text-sm mb-1 uppercase tracking-wider text-xs font-bold">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" className="w-full px-4 py-3 bg-cosmic-navy/50 border border-electric-blue/20 rounded-xl text-white placeholder-white/20 focus:outline-none focus:border-solar-yellow/50 transition-all duration-300 resize-none" placeholder="Write your message..."></textarea>
              </div>
              <button type="submit" className="w-full sm:w-auto px-8 py-4 bg-rocket-orange text-white font-bold rounded-full hover:bg-solar-yellow hover:text-cosmic-navy transition-all duration-300 shadow-xl hover:shadow-rocket-orange/30 flex items-center justify-center gap-2 group">
                {submitted ? '✅ Message Sent!' : (<>Send Message 🚀</>)}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}