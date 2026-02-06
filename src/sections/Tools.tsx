import { useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { 
  Slack, 
  FileText, 
  Trello, 
  Calendar, 
  Mail, 
  Video,
  Database,
  Layout
} from 'lucide-react';

export function Tools() {
  const { data } = usePortfolio();
  const { tools, backgrounds, theme } = data;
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

  const getIcon = (toolName: string) => {
    // Try to match tool name to icon
    const nameLower = toolName.toLowerCase();
    if (nameLower.includes('slack')) return Slack;
    if (nameLower.includes('notion')) return FileText;
    if (nameLower.includes('trello')) return Trello;
    if (nameLower.includes('calendar')) return Calendar;
    if (nameLower.includes('mail') || nameLower.includes('gmail')) return Mail;
    if (nameLower.includes('zoom') || nameLower.includes('video')) return Video;
    if (nameLower.includes('database')) return Database;
    return Layout;
  };

  return (
    <section
      ref={sectionRef}
      id="tools"
      className="section relative"
      style={{
        backgroundImage: backgrounds.toolsBackground
          ? `url(${backgrounds.toolsBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.toolsBackground ? 'transparent' : '#f8f5f2'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.toolsBackground && (
        <div className="absolute inset-0 bg-white/85" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <h2 
            className="font-bold mb-4"
            style={{ color: theme.primaryColor }}
          >
            Tools & Platforms
          </h2>
          <p 
            className="text-lg"
            style={{ color: theme.textColor || '#333' }}
          >
            Proficient with industry-leading tools to streamline your workflow
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {tools.map((tool, index) => {
            const Icon = getIcon(tool.name);
            return (
              <div
                key={tool.id}
                className="reveal group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="card text-center p-6 transition-all duration-300 group-hover:-translate-y-2"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  <div 
                    className="w-16 h-16 mx-auto rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${theme.accentColor}15` }}
                  >
                    {tool.icon ? (
                      <img 
                        src={tool.icon} 
                        alt={tool.name}
                        className="w-8 h-8 object-contain"
                      />
                    ) : (
                      <Icon 
                        className="w-8 h-8"
                        style={{ color: theme.accentColor }}
                      />
                    )}
                  </div>

                  <h3 
                    className="font-medium"
                    style={{ color: theme.primaryColor }}
                  >
                    {tool.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center reveal">
          <div 
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
            style={{ backgroundColor: `${theme.accentColor}15` }}
          >
            <div 
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: theme.accentColor }}
            />
            <span 
              className="text-sm font-medium"
              style={{ color: theme.accentColor }}
            >
              Always learning new tools to better serve your needs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
