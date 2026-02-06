import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Undo, Plus, Trash2, GripVertical, Eye, EyeOff } from 'lucide-react';
import { ImageUpload } from './ImageUpload';
import { Switch } from '@/components/ui/switch';

export function PlatformsEditor() {
  const { data, updatePlatforms } = usePortfolio();
  const [platforms, setPlatforms] = useState(data.platforms);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updatePlatforms(platforms);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setPlatforms(data.platforms);
  };

  const addPlatform = () => {
    const newPlatform = {
      id: Date.now().toString(),
      name: 'New Platform',
      url: 'https://',
      icon: '',
      enabled: true
    };
    setPlatforms([...platforms, newPlatform]);
  };

  const updatePlatform = (id: string, updates: Partial<typeof platforms[0]>) => {
    setPlatforms(platforms.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const removePlatform = (id: string) => {
    setPlatforms(platforms.filter(p => p.id !== id));
  };

  const movePlatform = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newPlatforms = [...platforms];
      [newPlatforms[index], newPlatforms[index - 1]] = [newPlatforms[index - 1], newPlatforms[index]];
      setPlatforms(newPlatforms);
    } else if (direction === 'down' && index < platforms.length - 1) {
      const newPlatforms = [...platforms];
      [newPlatforms[index], newPlatforms[index + 1]] = [newPlatforms[index + 1], newPlatforms[index]];
      setPlatforms(newPlatforms);
    }
  };

  const hasChanges = JSON.stringify(platforms) !== JSON.stringify(data.platforms);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Hire Platforms</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addPlatform}>
            <Plus className="w-4 h-4 mr-2" />
            Add Platform
          </Button>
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

      <div className="space-y-4">
        {platforms.map((platform, index) => (
          <div key={platform.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-4">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => movePlatform(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => movePlatform(index, 'down')}
                  disabled={index === platforms.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-1 grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Platform Name</Label>
                  <Input
                    value={platform.name}
                    onChange={(e) => updatePlatform(platform.id, { name: e.target.value })}
                    placeholder="e.g., Upwork"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Profile URL</Label>
                  <Input
                    value={platform.url}
                    onChange={(e) => updatePlatform(platform.id, { url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Icon (Optional)</Label>
                  <ImageUpload
                    value={platform.icon}
                    onChange={(icon) => updatePlatform(platform.id, { icon })}
                    placeholder="Upload platform icon"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Switch
                      checked={platform.enabled}
                      onCheckedChange={(checked) => updatePlatform(platform.id, { enabled: checked })}
                    />
                    <span className="flex items-center gap-2">
                      {platform.enabled ? (
                        <>
                          <Eye className="w-4 h-4" />
                          Visible
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-4 h-4" />
                          Hidden
                        </>
                      )}
                    </span>
                  </Label>
                  <p className="text-sm text-gray-500">
                    {platform.enabled 
                      ? 'This platform will be visible on your website' 
                      : 'This platform will be hidden from your website'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => removePlatform(platform.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {platforms.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No platforms added yet. Click "Add Platform" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
