import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ImageUpload } from './ImageUpload';
import { Save, Undo } from 'lucide-react';

export function HeroEditor() {
  const { data, updateHero } = usePortfolio();
  const [hero, setHero] = useState(data.hero);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateHero(hero);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setHero(data.hero);
  };

  const hasChanges = JSON.stringify(hero) !== JSON.stringify(data.hero);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Hero Section</h3>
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

      <div className="grid gap-6">
        {/* Headline */}
        <div className="space-y-2">
          <Label htmlFor="headline">Headline</Label>
          <Input
            id="headline"
            value={hero.headline}
            onChange={(e) => setHero({ ...hero, headline: e.target.value })}
            placeholder="Enter headline"
          />
        </div>

        {/* Subheadline */}
        <div className="space-y-2">
          <Label htmlFor="subheadline">Subheadline</Label>
          <Textarea
            id="subheadline"
            value={hero.subheadline}
            onChange={(e) => setHero({ ...hero, subheadline: e.target.value })}
            placeholder="Enter subheadline"
            rows={3}
          />
        </div>

        {/* CTA Primary */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ctaPrimaryText">Primary CTA Text</Label>
            <Input
              id="ctaPrimaryText"
              value={hero.ctaPrimary.text}
              onChange={(e) => setHero({ 
                ...hero, 
                ctaPrimary: { ...hero.ctaPrimary, text: e.target.value }
              })}
              placeholder="e.g., Hire Me"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ctaPrimaryUrl">Primary CTA URL</Label>
            <Input
              id="ctaPrimaryUrl"
              value={hero.ctaPrimary.url}
              onChange={(e) => setHero({ 
                ...hero, 
                ctaPrimary: { ...hero.ctaPrimary, url: e.target.value }
              })}
              placeholder="e.g., #contact"
            />
          </div>
        </div>

        {/* CTA Secondary */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="ctaSecondaryText">Secondary CTA Text</Label>
            <Input
              id="ctaSecondaryText"
              value={hero.ctaSecondary.text}
              onChange={(e) => setHero({ 
                ...hero, 
                ctaSecondary: { ...hero.ctaSecondary, text: e.target.value }
              })}
              placeholder="e.g., View My Work"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ctaSecondaryUrl">Secondary CTA URL</Label>
            <Input
              id="ctaSecondaryUrl"
              value={hero.ctaSecondary.url}
              onChange={(e) => setHero({ 
                ...hero, 
                ctaSecondary: { ...hero.ctaSecondary, url: e.target.value }
              })}
              placeholder="e.g., #portfolio"
            />
          </div>
        </div>

        {/* Hero Image */}
        <div className="space-y-2">
          <Label>Hero Image</Label>
          <ImageUpload
            value={hero.image}
            onChange={(image) => setHero({ ...hero, image })}
            placeholder="Upload professional portrait"
          />
        </div>
      </div>
    </div>
  );
}
