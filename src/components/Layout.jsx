import React, { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Industries', href: '/industries' },
  { label: 'Why Clarksons', href: '/why-clarksons' },
  { label: 'Projects', href: '/projects' },
  { label: 'Smart City', href: '/smart-city' },
  { label: 'Equipment', href: '/equipment' },
  { label: 'Contact', href: '/contact' },
];

export default function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-warm-white text-dark-oak">
      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-espresso/97 backdrop-blur-md shadow-2xl py-2' : 'bg-espresso/60 backdrop-blur-sm py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center cursor-pointer">
            <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/48d8fd883_Clarksonlogo-8-02.png" alt="Clarksons Nigeria Limited" className="h-20 md:h-24 w-auto object-contain" />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 text-sm font-body font-medium transition-colors duration-300 ${
                  location.pathname === link.href ? 'text-gold' : 'text-warm-white/80 hover:text-gold'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="ml-4 px-6 py-2.5 bg-gold text-espresso font-body font-semibold text-sm rounded-full hover:bg-gold/90 transition-all duration-300"
            >
              Get In Touch
            </Link>
          </div>

          <button className="lg:hidden text-warm-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-espresso/98 backdrop-blur-lg border-t border-walnut/30 px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-3 text-warm-white/80 hover:text-gold hover:bg-rich-brown/50 rounded transition-all font-body"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contact" className="block w-full mt-4 px-6 py-3 bg-gold text-espresso font-body font-semibold rounded-full text-center">
              Get In Touch
            </Link>
          </div>
        )}
      </nav>

      <main>
        <Outlet />
      </main>

      {/* FOOTER */}
      <footer className="bg-espresso border-t border-walnut/15">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="mb-4">
                <img src="https://media.base44.com/images/public/69facd10585b7afc6806b12f/48d8fd883_Clarksonlogo-8-02.png" alt="Clarksons Nigeria Limited" className="h-16 w-auto object-contain" />
              </div>
              <p className="font-body text-sand/50 text-sm leading-relaxed mb-6">
                Trusted Engineering. Quality Construction. Delivered On Time, Every Time.
              </p>
              <div className="w-12 h-0.5 bg-gold/30" />
            </div>

            {[
              { title: 'Services', links: [['Civil Engineering','/services'],['Structural Works','/services'],['Water Works','/services'],['Electrical Works','/services'],['General Contracts','/services'],['Smart City','/smart-city']] },
              { title: 'Company',  links: [['About Us','/about'],['Our Projects','/projects'],['Equipment','/equipment'],['Industries','/industries'],['Why Clarksons','/why-clarksons']] },
              { title: 'Contact',  links: [['Abuja Office','/contact'],['Lagos Office','/contact'],['USA Office','/contact'],['info@clarksonsnig.com','/contact']] },
            ].map((group) => (
              <div key={group.title}>
                <h4 className="font-body text-warm-white font-semibold text-sm tracking-wide mb-4">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map(([label, href]) => (
                    <li key={label}>
                      <Link to={href} className="font-body text-sand/50 text-sm hover:text-gold transition-colors duration-300">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="border-t border-walnut/10">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-body text-sand/40 text-xs">© {new Date().getFullYear()} Clarksons Nig Ltd. All rights reserved.</p>
            <p className="font-body text-sand/30 text-xs">A subsidiary of Casa Chanan Group</p>
          </div>
        </div>
      </footer>
    </div>
  );
}