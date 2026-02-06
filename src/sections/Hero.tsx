import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase } from 'lucide-react';

export function Hero() {
  const { data } = usePortfolio();
  const { hero, backgrounds, theme } = data;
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

  const getButtonClass = () => {
    switch (theme.buttonStyle) {
      case 'pill':
        return 'rounded-full';
      case 'square':
        return 'rounded-none';
      default:
        return 'rounded-lg';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden"
      style={{
        backgroundImage: backgrounds.heroBackground
          ? `url(${backgrounds.heroBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.heroBackground ? 'transparent' : '#f8f5f2'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.heroBackground && (
        <div className="absolute inset-0 bg-white/80" />
      )}

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <div className="reveal">
              <span 
                className="inline-block px-4 py-2 text-sm font-medium mb-6"
                style={{ 
                  backgroundColor: `${data.theme.accentColor}15`,
                  color: data.theme.accentColor,
                  borderRadius: theme.buttonStyle === 'pill' ? '50px' : '8px'
                }}
              >
                Virtual Assistant & Operations Specialist
              </span>
            </div>

            <h1 
              className="reveal font-bold mb-6"
              style={{ 
                color: data.theme.primaryColor,
                animationDelay: '0.1s'
              }}
            >
              {hero.headline}
            </h1>

            <p 
              className="reveal text-lg md:text-xl mb-8 max-w-xl"
              style={{ 
                color: data.theme.textColor || '#333',
                animationDelay: '0.2s'
              }}
            >
              {hero.subheadline}
            </p>

            <div 
              className="reveal flex flex-wrap gap-4"
              style={{ animationDelay: '0.3s' }}
            >
              <Button
                asChild
                className={`${getButtonClass()} px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105`}
                style={{ 
                  backgroundColor: data.theme.primaryColor,
                  color: 'white'
                }}
              >
                <a href={hero.ctaPrimary.url}>
                  <Briefcase className="w-5 h-5 mr-2" />
                  {hero.ctaPrimary.text}
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                className={`${getButtonClass()} px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105`}
                style={{ 
                  borderColor: data.theme.primaryColor,
                  color: data.theme.primaryColor
                }}
              >
                <a href={hero.ctaSecondary.url}>
                  {hero.ctaSecondary.text}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </a>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 reveal" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div 
                className="absolute -inset-4 rounded-3xl opacity-20"
                style={{ backgroundColor: data.theme.accentColor }}
              />
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                {hero.image ? (
                  <img
                    src={hero.image}
                    alt={hero.headline}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: `${data.theme.accentColor}20` }}
                  >
                    <div className="text-center p-8">
                      <div 
                        className="w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${data.theme.accentColor}30` }}
                      >
                        <Briefcase 
                          className="w-12 h-12"
                          style={{ color: data.theme.accentColor }}
                        />
                      </div>
                      <p style={{ color: data.theme.mutedColor || '#888' }}>
                        Professional portrait
                      </p>
                    </div>
                  </div>
                )}
              </div>


            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div 
          className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-2"
          style={{ borderColor: data.theme.primaryColor }}
        >
          <div 
            className="w-1.5 h-3 rounded-full animate-pulse"
            style={{ backgroundColor: data.theme.primaryColor }}
          />
        </div>
      </div>
    </section>
  );
}
