import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Check, User } from 'lucide-react';

export function About() {
  const { data } = usePortfolio();
  const { about, backgrounds, theme } = data;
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
      id="about"
      className="section relative"
      style={{
        backgroundImage: backgrounds.aboutBackground
          ? `url(${backgrounds.aboutBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.aboutBackground ? 'transparent' : '#ffffff'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.aboutBackground && (
        <div className="absolute inset-0 bg-white/90" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="reveal">
            <div className="relative">
              <div 
                className="absolute -inset-4 rounded-3xl opacity-10"
                style={{ backgroundColor: theme.primaryColor }}
              />
              <div 
                className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl"
              >
                {about.image ? (
                  <img
                    src={about.image}
                    alt={about.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: `${theme.accentColor}15` }}
                  >
                    <div className="text-center p-8">
                      <div 
                        className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${theme.accentColor}25` }}
                      >
                        <User 
                          className="w-10 h-10"
                          style={{ color: theme.accentColor }}
                        />
                      </div>
                      <p style={{ color: theme.mutedColor || '#888' }}>
                        About photo
                      </p>
                    </div>
                  </div>
                )}
              </div>


            </div>
          </div>

          {/* Content */}
          <div className="reveal" style={{ animationDelay: '0.2s' }}>
            <span 
              className="inline-block text-sm font-medium mb-4"
              style={{ color: theme.accentColor }}
            >
              About Me
            </span>

            <h2 
              className="font-bold mb-6"
              style={{ color: theme.primaryColor }}
            >
              Hi, I'm {about.name}
            </h2>

            <p 
              className="text-lg mb-8 leading-relaxed"
              style={{ color: theme.textColor || '#333' }}
            >
              {about.professionalSummary}
            </p>

            {/* Skills */}
            <div className="mb-8">
              <h3 
                className="text-lg font-semibold mb-4"
                style={{ color: theme.primaryColor }}
              >
                Core Skills
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {about.skills.map((skill, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-2"
                  >
                    <div 
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${theme.accentColor}20` }}
                    >
                      <Check 
                        className="w-3 h-3"
                        style={{ color: theme.accentColor }}
                      />
                    </div>
                    <span style={{ color: theme.textColor || '#333' }}>
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Traits */}
            <div>
              <h3 
                className="text-lg font-semibold mb-4"
                style={{ color: theme.primaryColor }}
              >
                What Sets Me Apart
              </h3>
              <div className="flex flex-wrap gap-2">
                {about.traits.map((trait, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 text-sm font-medium rounded-full"
                    style={{ 
                      backgroundColor: `${theme.accentColor}15`,
                      color: theme.accentColor
                    }}
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>


          </div>
        </div>
      </div>
    </section>
  );
}
