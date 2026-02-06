import { useState, useEffect } from 'react';
import { PortfolioProvider, usePortfolio } from '@/context/PortfolioContext';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { WhyHireMe } from '@/sections/WhyHireMe';
import { Tools } from '@/sections/Tools';
import { Portfolio } from '@/sections/Portfolio';
import { Certifications } from '@/sections/Certifications';
import { Platforms } from '@/sections/Platforms';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminPanel } from '@/components/admin/AdminPanel';
import { EditModeBar } from '@/components/admin/EditModeBar';
import { Settings, Menu, X } from 'lucide-react';
import './App.css';

function PortfolioContent() {
  const { isAdmin, data } = usePortfolio();
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Apply theme settings
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', data.theme.primaryColor);
    root.style.setProperty('--accent-color', data.theme.accentColor);
    root.style.setProperty('--section-spacing', `${data.theme.sectionSpacing}px`);
    root.style.setProperty('--font-family', data.theme.fontFamily);
    
    // Apply global background if set
    if (data.backgrounds.globalBackground) {
      document.body.style.backgroundImage = `url(${data.backgrounds.globalBackground})`;
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundAttachment = 'fixed';
      document.body.style.backgroundPosition = 'center';
    } else {
      document.body.style.backgroundImage = '';
    }
  }, [data.theme, data.backgrounds.globalBackground]);

  const handleAdminClick = () => {
    if (isAdmin) {
      setShowAdminPanel(true);
    } else {
      setShowLogin(true);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Services', id: 'services' },
    { label: 'Tools', id: 'tools' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <div className="portfolio-app">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('hero')}
              className="text-xl font-bold"
              style={{ color: data.theme.primaryColor }}
            >
              JEK
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium hover:opacity-70 transition-opacity"
                  style={{ color: data.theme.textColor || '#333' }}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: data.theme.primaryColor }}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left py-3 text-sm font-medium"
                  style={{ color: data.theme.textColor || '#333' }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Admin Button - Only visible when needed */}
      <button
        onClick={handleAdminClick}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110"
        aria-label={isAdmin ? "Open Admin Panel" : "Admin Login"}
      >
        <Settings className="w-5 h-5" />
      </button>

      {/* Edit Mode Bar for Admin */}
      {isAdmin && <EditModeBar onOpenPanel={() => setShowAdminPanel(true)} />}

      {/* Admin Login Modal */}
      {showLogin && (
        <AdminLogin 
          onClose={() => setShowLogin(false)} 
          onSuccess={() => {
            setShowLogin(false);
            setShowAdminPanel(true);
          }}
        />
      )}

      {/* Admin Panel */}
      {showAdminPanel && isAdmin && (
        <AdminPanel onClose={() => setShowAdminPanel(false)} />
      )}

      {/* Main Content */}
      <main className="portfolio-main pt-16">
        <Hero />
        <About />
        <Services />
        <WhyHireMe />
        <Tools />
        <Portfolio />
        <Certifications />
        <Platforms />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}

export default App;
