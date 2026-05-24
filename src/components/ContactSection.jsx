import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const offices = [
  {
    city: 'Abuja',
    address: 'Federal Capital Territory, Abuja, Nigeria',
  },
  {
    city: 'Lagos',
    address: 'Victoria Island, Lagos, Nigeria',
  },
  {
    city: 'USA',
    address: 'United States Office',
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1500));
    toast.success('Message sent successfully. We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
    setSending(false);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-espresso" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-gold font-body text-sm tracking-[0.25em] uppercase mb-3 font-semibold">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl text-warm-white font-bold mb-4">
            Let's Build the Future{' '}
            <span className="text-gold">Together.</span>
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Offices */}
            {offices.map((office) => (
              <div key={office.city} className="flex gap-4">
                <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-body text-warm-white font-semibold text-base">{office.city} Office</h4>
                  <p className="font-body text-sand/60 text-sm mt-1">{office.address}</p>
                </div>
              </div>
            ))}

            <div className="border-t border-walnut/20 pt-8 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-body text-warm-white text-sm">+234 (0) 800 CLARKSONS</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-gold/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="font-body text-warm-white text-sm">info@clarksonsnig.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="bg-rich-brown/60 border border-walnut/20 rounded-lg p-8 space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="font-body text-sand/80 text-sm mb-2 block">Full Name</label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    required
                    className="bg-espresso/50 border-walnut/30 text-warm-white placeholder:text-sand/40 focus:border-gold"
                  />
                </div>
                <div>
                  <label className="font-body text-sand/80 text-sm mb-2 block">Email Address</label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="bg-espresso/50 border-walnut/30 text-warm-white placeholder:text-sand/40 focus:border-gold"
                  />
                </div>
              </div>
              <div>
                <label className="font-body text-sand/80 text-sm mb-2 block">Phone Number</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+234 ..."
                  className="bg-espresso/50 border-walnut/30 text-warm-white placeholder:text-sand/40 focus:border-gold"
                />
              </div>
              <div>
                <label className="font-body text-sand/80 text-sm mb-2 block">Your Message</label>
                <Textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  rows={5}
                  required
                  className="bg-espresso/50 border-walnut/30 text-warm-white placeholder:text-sand/40 focus:border-gold resize-none"
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-gold text-espresso font-body font-semibold py-6 hover:bg-gold/90 transition-all duration-300"
              >
                {sending ? 'Sending...' : 'Send Message'}
                {!sending && <Send className="w-4 h-4 ml-2" />}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}