import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { 
  Mail, 
  MessageCircle, 
  Database, 
  ClipboardList, 
  Share2, 
  FileText,
  Calendar,
  Search
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Mail,
  MessageCircle,
  Database,
  ClipboardList,
  Share2,
  FileText,
  Calendar,
  Search
};

export function Services() {
  const { data } = usePortfolio();
  const { services, backgrounds, theme } = data;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName] || FileText;
    return Icon;
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section relative"
      style={{
        backgroundImage: backgrounds.servicesBackground
          ? `url(${backgrounds.servicesBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.servicesBackground ? 'transparent' : '#f8f5f2'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.servicesBackground && (
        <div className="absolute inset-0 bg-white/85" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            What I Can Do for You
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            Comprehensive virtual assistant services tailored to help your business thrive
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = getIcon(service.icon);
            return (
              <div
                key={service.id}
                className="reveal card group cursor-pointer"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                  backgroundColor: '#ffffff'
                }}
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <Icon 
                    className="w-7 h-7"
                    style={{ color: theme.accentColor }}
                  />
                </div>

                <h3 
                  className="text-xl font-semibold mb-3"
                  style={{ color: theme.primaryColor }}
                >
                  {service.title}
                </h3>

                <p 
                  className="leading-relaxed"
                  style={{ color: theme.textColor || '#333' }}
                >
                  {service.description}
                </p>

                <div 
                  className="mt-6 pt-4 border-t opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ borderColor: theme.borderColor || '#e0e0e0' }}
                >
                  <span 
                    className="text-sm font-medium flex items-center gap-2"
                    style={{ color: theme.accentColor }}
                  >
                    Learn more
                    <svg 
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 reveal">
          <p 
            className="text-lg mb-4"
            style={{ color: theme.textColor || '#333' }}
          >
            Need something else? Let's discuss your specific requirements.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 font-medium transition-all duration-300 hover:scale-105"
            style={{ 
              backgroundColor: theme.primaryColor,
              color: 'white',
              borderRadius: theme.buttonStyle === 'pill' ? '50px' : theme.buttonStyle === 'square' ? '0' : '8px'
            }}
          >
            Get in Touch
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
