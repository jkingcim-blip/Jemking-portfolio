import { usePortfolio } from '@/context/PortfolioContext';
import { Briefcase, Heart, ArrowUp } from 'lucide-react';

export function Footer() {
  const { data } = usePortfolio();
  const { theme, contact } = data;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      className="relative"
      style={{ backgroundColor: theme.primaryColor }}
    >
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                {data.about.name}
              </span>
            </div>
            <p className="text-white/70 max-w-md mb-6">
              Virtual Assistant & Operations Specialist helping entrepreneurs stay organized, 
              productive, and stress-free through reliable admin support and tech-driven systems.
            </p>
            
            {/* Quick Contact */}
            <div className="space-y-2">
              <a 
                href={`mailto:${contact.email}`}
                className="block text-white/70 hover:text-white transition-colors"
              >
                {contact.email}
              </a>
              <p className="text-white/70">{contact.location}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', href: '#hero' },
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Portfolio', href: '#portfolio' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {data.services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a 
                    href="#services"
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div 
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.1)' }}
      >
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm flex items-center gap-1">
              © {currentYear} {data.about.name}. Made with 
              <Heart className="w-4 h-4 text-red-400 fill-red-400" /> 
              All rights reserved.
            </p>

            {/* Scroll to Top */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
