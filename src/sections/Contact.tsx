import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { MapPin, Mail, Phone, MessageSquare } from 'lucide-react';

export function Contact() {
  const { data } = usePortfolio();
  const { contact, backgrounds, theme } = data;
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

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section relative"
      style={{
        backgroundImage: backgrounds.contactBackground
          ? `url(${backgrounds.contactBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.contactBackground ? 'transparent' : '#f8f5f2'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.contactBackground && (
        <div className="absolute inset-0 bg-white/85" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            Contact Me
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            {contact.ctaMessage}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact Info */}
          <div className="reveal">
            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <MapPin 
                    className="w-6 h-6"
                    style={{ color: theme.accentColor }}
                  />
                </div>
                <div>
                  <h4 
                    className="font-medium mb-1"
                    style={{ color: theme.primaryColor }}
                  >
                    Location
                  </h4>
                  <p style={{ color: theme.textColor || '#333' }}>
                    {contact.location}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <Mail 
                    className="w-6 h-6"
                    style={{ color: theme.accentColor }}
                  />
                </div>
                <div>
                  <h4 
                    className="font-medium mb-1"
                    style={{ color: theme.primaryColor }}
                  >
                    Email
                  </h4>
                  <a 
                    href={`mailto:${contact.email}`}
                    style={{ color: theme.textColor || '#333' }}
                    className="hover:underline"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <Phone 
                    className="w-6 h-6"
                    style={{ color: theme.accentColor }}
                  />
                </div>
                <div>
                  <h4 
                    className="font-medium mb-1"
                    style={{ color: theme.primaryColor }}
                  >
                    Phone
                  </h4>
                  <a 
                    href={`tel:${contact.phone}`}
                    style={{ color: theme.textColor || '#333' }}
                    className="hover:underline"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Response Badge */}
            <div 
              className="mt-8 inline-flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ backgroundColor: `${theme.accentColor}10` }}
            >
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${theme.accentColor}20` }}
              >
                <MessageSquare 
                  className="w-5 h-5"
                  style={{ color: theme.accentColor }}
                />
              </div>
              <div>
                <p 
                  className="font-medium text-sm"
                  style={{ color: theme.primaryColor }}
                >
                  Quick Response
                </p>
                <p 
                  className="text-xs"
                  style={{ color: theme.mutedColor || '#888' }}
                >
                  I typically respond within 24 hours
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
