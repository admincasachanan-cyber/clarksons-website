import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', org: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    await new Promise(r => setTimeout(r, 1400));
    toast.success('Message sent. We will contact you shortly.');
    setForm({ name: '', email: '', phone: '', org: '', message: '' });
    setSending(false);
  };

  return (
    <>
      <section className="relative overflow-hidden" style={{ minHeight: '460px' }}>
        <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/15735ae3f_WhatsAppImage2026-05-15at95120AM.jpg" alt="Contact" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-espresso/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-16 flex flex-col justify-end">
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">Get In Touch</p>
          <h1 className="font-heading font-bold text-4xl md:text-6xl text-warm-white leading-tight">Contact Us</h1>
          <div className="w-16 h-1 bg-gold mt-4" />
        </div>
      </section>

      <section className="py-24 bg-espresso">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-4xl text-warm-white font-bold mb-4">
              Let's Build the Future <span className="text-gold">Together.</span>
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto" />
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2 space-y-8">
              {[{ city: 'Abuja', addr: 'Federal Capital Territory, Abuja, Nigeria' }, { city: 'Lagos', addr: 'Victoria Island, Lagos, Nigeria' }, { city: 'USA', addr: 'United States Office' }].map(o => (
                <div key={o.city} className="flex gap-4">
                  <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="font-body text-warm-white font-semibold">{o.city} Office</h4>
                    <p className="font-body text-sand/60 text-sm mt-1">{o.addr}</p>
                  </div>
                </div>
              ))}
              <div className="border-t border-walnut/20 pt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-gold" /></div>
                  <p className="font-body text-warm-white text-sm">+234 (0) 800 CLARKSONS</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-gold" /></div>
                  <p className="font-body text-warm-white text-sm">info@clarksonsnig.com</p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="bg-rich-brown/60 border border-walnut/20 rounded-lg p-8 space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sand/80 text-sm mb-2 block">Full Name *</label>
                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 bg-espresso/50 border border-walnut/30 text-warm-white placeholder:text-sand/30 font-body text-sm focus:outline-none focus:border-gold rounded transition-colors" />
                  </div>
                  <div>
                    <label className="font-body text-sand/80 text-sm mb-2 block">Email Address *</label>
                    <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-espresso/50 border border-walnut/30 text-warm-white placeholder:text-sand/30 font-body text-sm focus:outline-none focus:border-gold rounded transition-colors" />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sand/80 text-sm mb-2 block">Phone Number</label>
                    <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      placeholder="+234 ..."
                      className="w-full px-4 py-3 bg-espresso/50 border border-walnut/30 text-warm-white placeholder:text-sand/30 font-body text-sm focus:outline-none focus:border-gold rounded transition-colors" />
                  </div>
                  <div>
                    <label className="font-body text-sand/80 text-sm mb-2 block">Organisation</label>
                    <input value={form.org} onChange={e => setForm({ ...form, org: e.target.value })}
                      placeholder="Your company / agency"
                      className="w-full px-4 py-3 bg-espresso/50 border border-walnut/30 text-warm-white placeholder:text-sand/30 font-body text-sm focus:outline-none focus:border-gold rounded transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="font-body text-sand/80 text-sm mb-2 block">Your Message *</label>
                  <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    className="w-full px-4 py-3 bg-espresso/50 border border-walnut/30 text-warm-white placeholder:text-sand/30 font-body text-sm focus:outline-none focus:border-gold rounded transition-colors resize-none" />
                </div>
                <button type="submit" disabled={sending}
                  className="w-full py-4 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-colors disabled:opacity-60 flex items-center justify-center gap-2">
                  {sending ? 'Sending...' : <><Send className="w-4 h-4" /> Send Message</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}