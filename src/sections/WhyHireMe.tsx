import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Check, Star } from 'lucide-react';

export function WhyHireMe() {
  const { data } = usePortfolio();
  const { benefits, stats, backgrounds, theme } = data;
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
      id="why-hire-me"
      className="section relative"
      style={{
        backgroundImage: backgrounds.whyHireMeBackground
          ? `url(${backgrounds.whyHireMeBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.whyHireMeBackground ? 'transparent' : '#ffffff'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.whyHireMeBackground && (
        <div className="absolute inset-0 bg-white/90" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            Why Hire Me?
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            Here's what makes me the right choice for your business
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.id}
              className="reveal relative"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div 
                className="card h-full relative overflow-hidden group"
                style={{ backgroundColor: '#ffffff' }}
              >
                {/* Number Badge */}
                <div 
                  className="absolute top-4 right-4 text-5xl font-bold opacity-10"
                  style={{ color: theme.accentColor }}
                >
                  {benefit.number}
                </div>

                {/* Icon */}
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${theme.accentColor}15` }}
                >
                  <Star 
                    className="w-7 h-7"
                    style={{ color: theme.accentColor }}
                  />
                </div>

                {/* Content */}
                <h3 
                  className="text-xl font-semibold mb-3"
                  style={{ color: theme.primaryColor }}
                >
                  {benefit.title}
                </h3>

                <p 
                  className="leading-relaxed"
                  style={{ color: theme.textColor || '#333' }}
                >
                  {benefit.description}
                </p>

                {/* Check marks */}
                <div className="mt-6 flex items-center gap-2">
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${theme.accentColor}20` }}
                  >
                    <Check 
                      className="w-4 h-4"
                      style={{ color: theme.accentColor }}
                    />
                  </div>
                  <span 
                    className="text-sm font-medium"
                    style={{ color: theme.accentColor }}
                  >
                    Verified Skill
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 reveal">
          {(stats || []).map((stat, index) => (
            <div 
              key={stat.id || index}
              className="text-center p-6 rounded-xl"
              style={{ backgroundColor: `${theme.accentColor}10` }}
            >
              <p 
                className="text-3xl md:text-4xl font-bold mb-2"
                style={{ color: theme.primaryColor }}
              >
                {stat.value}
              </p>
              <p 
                className="text-sm"
                style={{ color: theme.mutedColor || '#888' }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
