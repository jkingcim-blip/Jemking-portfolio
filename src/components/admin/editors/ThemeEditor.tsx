import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Save, Undo } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const fontOptions = [
  { value: 'Inter', label: 'Inter (Modern)' },
  { value: 'Georgia', label: 'Georgia (Classic)' },
  { value: 'system-ui', label: 'System UI' },
  { value: 'Arial', label: 'Arial' },
  { value: 'Roboto', label: 'Roboto' },
];

const buttonStyleOptions = [
  { value: 'rounded', label: 'Rounded' },
  { value: 'pill', label: 'Pill' },
  { value: 'square', label: 'Square' },
];

export function ThemeEditor() {
  const { data, updateTheme } = usePortfolio();
  const [theme, setTheme] = useState(data.theme);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateTheme(theme);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setTheme(data.theme);
  };

  const hasChanges = JSON.stringify(theme) !== JSON.stringify(data.theme);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Theme Customization</h3>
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
        {/* Primary Color */}
        <div className="space-y-2">
          <Label htmlFor="primaryColor">Primary Color</Label>
          <div className="flex items-center gap-4">
            <input
              id="primaryColor"
              type="color"
              value={theme.primaryColor}
              onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
              className="w-16 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={theme.primaryColor}
              onChange={(e) => setTheme({ ...theme, primaryColor: e.target.value })}
              className="flex-1 px-3 py-2 border rounded-lg"
              placeholder="#1a2b4c"
            />
          </div>
          <p className="text-sm text-gray-500">
            Used for headings, buttons, and primary elements
          </p>
        </div>

        {/* Accent Color */}
        <div className="space-y-2">
          <Label htmlFor="accentColor">Accent Color</Label>
          <div className="flex items-center gap-4">
            <input
              id="accentColor"
              type="color"
              value={theme.accentColor}
              onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
              className="w-16 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={theme.accentColor}
              onChange={(e) => setTheme({ ...theme, accentColor: e.target.value })}
              className="flex-1 px-3 py-2 border rounded-lg"
              placeholder="#4a6fa5"
            />
          </div>
          <p className="text-sm text-gray-500">
            Used for links, highlights, and secondary elements
          </p>
        </div>

        {/* Font Family */}
        <div className="space-y-2">
          <Label>Font Family</Label>
          <Select
            value={theme.fontFamily}
            onValueChange={(value) => setTheme({ ...theme, fontFamily: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {fontOptions.map((font) => (
                <SelectItem key={font.value} value={font.value}>
                  {font.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Section Spacing */}
        <div className="space-y-2">
          <Label>Section Spacing: {theme.sectionSpacing}px</Label>
          <Slider
            value={[theme.sectionSpacing]}
            onValueChange={(value) => setTheme({ ...theme, sectionSpacing: value[0] })}
            min={60}
            max={200}
            step={10}
          />
          <p className="text-sm text-gray-500">
            Vertical padding for each section
          </p>
        </div>

        {/* Button Style */}
        <div className="space-y-2">
          <Label>Button Style</Label>
          <Select
            value={theme.buttonStyle}
            onValueChange={(value: 'rounded' | 'pill' | 'square') => 
              setTheme({ ...theme, buttonStyle: value })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {buttonStyleOptions.map((style) => (
                <SelectItem key={style.value} value={style.value}>
                  {style.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Preview */}
        <div className="border rounded-lg p-6 space-y-4">
          <h4 className="font-medium">Preview</h4>
          <div className="space-y-4">
            <div 
              className="text-2xl font-bold"
              style={{ 
                color: theme.primaryColor,
                fontFamily: theme.fontFamily
              }}
            >
              Sample Heading
            </div>
            <p style={{ color: theme.accentColor, fontFamily: theme.fontFamily }}>
              Sample link text
            </p>
            <div className="flex gap-2">
              <button
                className={`px-6 py-2 text-white transition-all ${
                  theme.buttonStyle === 'pill' ? 'rounded-full' : 
                  theme.buttonStyle === 'square' ? 'rounded-none' : 'rounded-lg'
                }`}
                style={{ backgroundColor: theme.primaryColor }}
              >
                Primary Button
              </button>
              <button
                className={`px-6 py-2 border-2 transition-all ${
                  theme.buttonStyle === 'pill' ? 'rounded-full' : 
                  theme.buttonStyle === 'square' ? 'rounded-none' : 'rounded-lg'
                }`}
                style={{ 
                  borderColor: theme.primaryColor,
                  color: theme.primaryColor
                }}
              >
                Secondary Button
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
