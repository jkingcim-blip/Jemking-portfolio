import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Save, Undo, X } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

interface BackgroundSection {
  key: keyof typeof defaultBackgrounds;
  label: string;
}

const backgroundSections: BackgroundSection[] = [
  { key: 'heroBackground', label: 'Hero Section' },
  { key: 'aboutBackground', label: 'About Section' },
  { key: 'servicesBackground', label: 'Services Section' },
  { key: 'whyHireMeBackground', label: 'Why Hire Me Section' },
  { key: 'portfolioBackground', label: 'Portfolio Section' },
  { key: 'certificationsBackground', label: 'Certifications Section' },
  { key: 'contactBackground', label: 'Contact Section' },
  { key: 'globalBackground', label: 'Global Background (All Sections)' },
];

const defaultBackgrounds = {
  heroBackground: '',
  aboutBackground: '',
  servicesBackground: '',
  whyHireMeBackground: '',
  portfolioBackground: '',
  certificationsBackground: '',
  contactBackground: '',
  globalBackground: '',
};

export function BackgroundsEditor() {
  const { data, updateBackgrounds } = usePortfolio();
  const [backgrounds, setBackgrounds] = useState(data.backgrounds);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateBackgrounds(backgrounds);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setBackgrounds(data.backgrounds);
  };

  const updateBackground = (key: keyof typeof backgrounds, value: string) => {
    setBackgrounds({ ...backgrounds, [key]: value });
  };

  const clearBackground = (key: keyof typeof backgrounds) => {
    setBackgrounds({ ...backgrounds, [key]: '' });
  };

  const hasChanges = JSON.stringify(backgrounds) !== JSON.stringify(data.backgrounds);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Background Images</h3>
          <p className="text-sm text-gray-500">
            Add background images to any section. A light overlay will be applied for readability.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            disabled={!hasChanges}
          >
            <Undo className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            size="sm"
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
          >
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {backgroundSections.map((section) => (
          <div key={section.key} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <Label className="font-medium">{section.label}</Label>
              {backgrounds[section.key] && (
                <button
                  onClick={() => clearBackground(section.key)}
                  className="text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Remove
                </button>
              )}
            </div>

            {backgrounds[section.key] ? (
              <div className="relative">
                <img
                  src={backgrounds[section.key]}
                  alt={`${section.label} background`}
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
            ) : (
              <ImageUpload
                value={backgrounds[section.key]}
                onChange={(image) => updateBackground(section.key, image)}
                placeholder={`Upload ${section.label} background`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 mb-2">Tips for Background Images</h4>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>Use high-quality images (recommended: 1920x1080 or higher)</li>
          <li>Keep file sizes under 5MB for optimal performance</li>
          <li>Use subtle, low-contrast images for better text readability</li>
          <li>The global background will apply to all sections unless overridden</li>
          <li>A semi-transparent white overlay is automatically applied</li>
        </ul>
      </div>
    </div>
  );
}
