import { useState, useEffect, useRef } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { X, ChevronLeft, ChevronRight, FolderOpen, ExternalLink } from 'lucide-react';

export function Portfolio() {
  const { data } = usePortfolio();
  const { portfolio, backgrounds, theme } = data;
  const sectionRef = useRef<HTMLElement>(null);
  
  const [selectedItem, setSelectedItem] = useState<typeof portfolio[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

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

  const openGallery = (item: typeof portfolio[0]) => {
    setSelectedItem(item);
    setCurrentImageIndex(0);
  };

  const closeGallery = () => {
    setSelectedItem(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => 
        prev === selectedItem.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedItem) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedItem.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="section relative"
      style={{
        backgroundImage: backgrounds.portfolioBackground
          ? `url(${backgrounds.portfolioBackground})`
          : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: backgrounds.portfolioBackground ? 'transparent' : '#ffffff'
      }}
    >
      {/* Overlay for background image */}
      {backgrounds.portfolioBackground && (
        <div className="absolute inset-0 bg-white/90" />
      )}

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 reveal">
          <div className="max-w-xl">
            <span 
              className="inline-block text-sm font-medium mb-4"
              style={{ color: theme.accentColor }}
            >
              My Work
            </span>
            <h2 
              className="font-bold mb-4"
              style={{ color: theme.primaryColor }}
            >
              Recent Projects
            </h2>
            <p 
              className="text-lg"
              style={{ color: theme.textColor || '#333' }}
            >
              Showcasing successful projects and client collaborations
            </p>
          </div>
          
          <a
            href="#contact"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: theme.accentColor }}
          >
            View All Projects
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {portfolio.map((item, index) => (
            <div
              key={item.id}
              className="reveal group cursor-pointer"
              style={{ animationDelay: `${index * 0.15}s` }}
              onClick={() => openGallery(item)}
            >
              <div 
                className="card overflow-hidden p-0"
                style={{ backgroundColor: '#ffffff' }}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  {item.thumbnail || item.images[0] ? (
                    <img
                      src={item.thumbnail || item.images[0]}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div 
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: `${theme.accentColor}15` }}
                    >
                      <FolderOpen 
                        className="w-16 h-16"
                        style={{ color: `${theme.accentColor}50` }}
                      />
                    </div>
                  )}
                  
                  {/* Overlay */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                    style={{ backgroundColor: `${theme.primaryColor}80` }}
                  >
                    <span 
                      className="px-6 py-3 text-white font-medium rounded-full"
                      style={{ backgroundColor: theme.accentColor }}
                    >
                      View Project
                    </span>
                  </div>

                  {/* Image Count Badge */}
                  {item.images.length > 1 && (
                    <div 
                      className="absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-medium"
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        color: theme.primaryColor
                      }}
                    >
                      {item.images.length} images
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <span 
                    className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-3"
                    style={{ 
                      backgroundColor: `${theme.accentColor}15`,
                      color: theme.accentColor
                    }}
                  >
                    {item.category}
                  </span>
                  
                  <h3 
                    className="text-xl font-semibold mb-2"
                    style={{ color: theme.primaryColor }}
                  >
                    {item.title}
                  </h3>
                  
                  <p 
                    className="line-clamp-2"
                    style={{ color: theme.textColor || '#333' }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Modal */}
      <Dialog open={!!selectedItem} onOpenChange={closeGallery}>
        <DialogContent 
          className="max-w-5xl w-[95vw] max-h-[90vh] p-0 overflow-hidden"
          style={{ backgroundColor: '#ffffff' }}
        >
          <DialogTitle className="sr-only">
            {selectedItem?.title || 'Project Gallery'}
          </DialogTitle>
          
          {selectedItem && (
            <div className="flex flex-col h-full">
              {/* Image Gallery */}
              <div className="relative aspect-video bg-gray-100">
                {selectedItem.images.length > 0 ? (
                  <>
                    <img
                      src={selectedItem.images[currentImageIndex]}
                      alt={`${selectedItem.title} - Image ${currentImageIndex + 1}`}
                      className="w-full h-full object-contain"
                    />
                    
                    {/* Navigation Arrows */}
                    {selectedItem.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <ChevronLeft className="w-6 h-6" style={{ color: theme.primaryColor }} />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                        >
                          <ChevronRight className="w-6 h-6" style={{ color: theme.primaryColor }} />
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    <div 
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full text-sm font-medium"
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.9)',
                        color: theme.primaryColor
                      }}
                    >
                      {currentImageIndex + 1} / {selectedItem.images.length}
                    </div>
                  </>
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ backgroundColor: `${theme.accentColor}15` }}
                  >
                    <FolderOpen 
                      className="w-24 h-24"
                      style={{ color: `${theme.accentColor}50` }}
                    />
                  </div>
                )}

                {/* Close Button */}
                <button
                  onClick={closeGallery}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
                >
                  <X className="w-5 h-5" style={{ color: theme.primaryColor }} />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <span 
                  className="inline-block text-xs font-medium px-3 py-1 rounded-full mb-3"
                  style={{ 
                    backgroundColor: `${theme.accentColor}15`,
                    color: theme.accentColor
                  }}
                >
                  {selectedItem.category}
                </span>
                
                <h3 
                  className="text-2xl font-semibold mb-3"
                  style={{ color: theme.primaryColor }}
                >
                  {selectedItem.title}
                </h3>
                
                <p 
                  className="text-lg leading-relaxed"
                  style={{ color: theme.textColor || '#333' }}
                >
                  {selectedItem.description}
                </p>

                {/* Thumbnail Navigation */}
                {selectedItem.images.length > 1 && (
                  <div className="flex gap-2 mt-6 overflow-x-auto pb-2">
                    {selectedItem.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === currentImageIndex ? 'border-blue-500' : 'border-transparent'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`Thumbnail ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
