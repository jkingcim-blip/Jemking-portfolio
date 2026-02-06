import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Briefcase, ExternalLink, Linkedin, Globe } from 'lucide-react';

export function Platforms() {
  const { data } = usePortfolio();
  const { platforms, backgrounds, theme } = data;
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

  const enabledPlatforms = platforms.filter(p => p.enabled);

  const getPlatformIcon = (platformName: string) => {
    const nameLower = platformName.toLowerCase();
    if (nameLower.includes('upwork')) return Briefcase;
    if (nameLower.includes('linkedin')) return Linkedin;
    if (nameLower.includes('fiverr')) return Globe;
    return ExternalLink;
  };

  return (
    <section
      ref={sectionRef}
      id="platforms"
      className="section relative"
      style={{
        backgroundImage: backgrounds.platformsBackground
          ? `url(${backgrounds.platformsBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.platformsBackground ? 'transparent' : '#ffffff'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.platformsBackground && (
        <div className="absolute inset-0 bg-white/90" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            Find Me On
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            Connect with me on your preferred platform
          </p>
        </div>

        {/* Platforms Grid */}
        {enabledPlatforms.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {enabledPlatforms.map((platform, index) => {
              const Icon = getPlatformIcon(platform.name);
              return (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div 
                    className="card p-6 flex items-center gap-4 transition-all duration-300 group-hover:-translate-y-1"
                    style={{ backgroundColor: '#ffffff' }}
                  >
                    <div 
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${theme.accentColor}15` }}
                    >
                      {platform.icon ? (
                        <img 
                          src={platform.icon} 
                          alt={platform.name}
                          className="w-7 h-7 object-contain"
                        />
                      ) : (
                        <Icon 
                          className="w-7 h-7"
                          style={{ color: theme.accentColor }}
                        />
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 
                        className="font-semibold"
                        style={{ color: theme.primaryColor }}
                      >
                        {platform.name}
                      </h3>
                      <p 
                        className="text-sm flex items-center gap-1"
                        style={{ color: theme.mutedColor || '#888' }}
                      >
                        View Profile
                        <ExternalLink className="w-3 h-3" />
                      </p>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="text-center reveal">
            <p 
              className="text-lg"
              style={{ color: theme.mutedColor || '#888' }}
            >
              No platforms configured yet.
            </p>
          </div>
        )}


      </div>
    </section>
  );
}
