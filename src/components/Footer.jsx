import React from 'react';

const footerLinks = [
  {
    title: 'Services',
    links: ['Civil Engineering', 'Structural Works', 'Water Works', 'Electrical Works', 'General Contracts', 'Smart City'],
  },
  {
    title: 'Company',
    links: ['About Us', 'Our Projects', 'Equipment', 'Industries', 'Careers'],
  },
  {
    title: 'Contact',
    links: ['Abuja Office', 'Lagos Office', 'USA Office', 'info@clarksonsnig.com'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-walnut/15">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-heading text-2xl font-bold text-warm-white">CLARKSONS</span>
              <span className="block text-xs tracking-[0.3em] text-gold font-body font-medium uppercase">Nig Ltd</span>
            </div>
            <p className="font-body text-sand/50 text-sm leading-relaxed mb-6">
              Trusted Engineering. Quality Construction. Delivered On Time, Every Time.
            </p>
            <div className="w-12 h-0.5 bg-gold/30" />
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="font-body text-warm-white font-semibold text-sm tracking-wide mb-4">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <span className="font-body text-sand/50 text-sm hover:text-gold transition-colors duration-300 cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-walnut/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-sand/40 text-xs">
            © {new Date().getFullYear()} Clarksons Nig Ltd. All rights reserved.
          </p>
          <p className="font-body text-sand/30 text-xs">
            A subsidiary of Casa Chanan Group
          </p>
        </div>
      </div>
    </footer>
  );
}