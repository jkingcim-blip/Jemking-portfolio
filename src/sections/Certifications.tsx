import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Award, Calendar, ExternalLink, FileCheck } from 'lucide-react';

export function Certifications() {
  const { data } = usePortfolio();
  const { certifications, backgrounds, theme } = data;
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
      id="certifications"
      className="section relative"
      style={{
        backgroundImage: backgrounds.certificationsBackground
          ? `url(${backgrounds.certificationsBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.certificationsBackground ? 'transparent' : '#f8f5f2'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.certificationsBackground && (
        <div className="absolute inset-0 bg-white/85" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <span 
            className="inline-block text-sm font-medium mb-4"
            style={{ color: theme.accentColor }}
          >
            Credentials
          </span>
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            Certifications
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            Professional certifications and continuous learning achievements
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className="reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className="card h-full flex flex-col"
                style={{ backgroundColor: '#ffffff' }}
              >
                {/* Certificate Image */}
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-6">
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${theme.accentColor}15` }}
                    >
                      <FileCheck 
                        className="w-16 h-16"
                        style={{ color: `${theme.accentColor}50` }}
                      />
                    </div>
                  )}
                  
                  {/* Award Badge */}
                  <div 
                    className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.accentColor }}
                  >
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 
                    className="text-lg font-semibold mb-2"
                    style={{ color: theme.primaryColor }}
                  >
                    {cert.title}
                  </h3>

                  <div className="flex items-center gap-4 mb-4">
                    <span 
                      className="text-sm font-medium"
                      style={{ color: theme.accentColor }}
                    >
                      {cert.issuer}
                    </span>
                    <span 
                      className="flex items-center gap-1 text-sm"
                      style={{ color: theme.mutedColor || '#888' }}
                    >
                      <Calendar className="w-4 h-4" />
                      {cert.date}
                    </span>
                  </div>
                </div>

                {/* Link */}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium mt-4 pt-4 border-t transition-colors hover:opacity-80"
                    style={{ 
                      color: theme.accentColor,
                      borderColor: theme.borderColor || '#e0e0e0'
                    }}
                  >
                    Verify Certificate
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Continuous Learning Note */}
        <div className="mt-16 text-center reveal">
          <div 
            className="inline-flex items-center gap-3 px-6 py-4 rounded-xl"
            style={{ backgroundColor: `${theme.accentColor}10` }}
          >
            <div 
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${theme.accentColor}20` }}
            >
              <Award 
                className="w-5 h-5"
                style={{ color: theme.accentColor }}
              />
            </div>
            <div className="text-left">
              <p 
                className="font-medium"
                style={{ color: theme.primaryColor }}
              >
                Committed to Continuous Learning
              </p>
              <p 
                className="text-sm"
                style={{ color: theme.mutedColor || '#888' }}
              >
                Regularly updating skills through courses and certifications
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
