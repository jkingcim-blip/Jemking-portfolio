import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ImageUpload } from './ImageUpload';
import { Save, Undo, Plus, X } from 'lucide-react';

export function AboutEditor() {
  const { data, updateAbout } = usePortfolio();
  const [about, setAbout] = useState(data.about);
  const [isSaving, setIsSaving] = useState(false);
  const [newSkill, setNewSkill] = useState('');
  const [newTrait, setNewTrait] = useState('');

  const handleSave = () => {
    setIsSaving(true);
    updateAbout(about);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setAbout(data.about);
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setAbout({ ...about, skills: [...about.skills, newSkill.trim()] });
      setNewSkill('');
    }
  };

  const removeSkill = (index: number) => {
    setAbout({ ...about, skills: about.skills.filter((_, i) => i !== index) });
  };

  const addTrait = () => {
    if (newTrait.trim()) {
      setAbout({ ...about, traits: [...about.traits, newTrait.trim()] });
      setNewTrait('');
    }
  };

  const removeTrait = (index: number) => {
    setAbout({ ...about, traits: about.traits.filter((_, i) => i !== index) });
  };

  const hasChanges = JSON.stringify(about) !== JSON.stringify(data.about);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">About Section</h3>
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
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={about.name}
            onChange={(e) => setAbout({ ...about, name: e.target.value })}
            placeholder="Enter your full name"
          />
        </div>

        {/* Professional Summary */}
        <div className="space-y-2">
          <Label htmlFor="summary">Professional Summary</Label>
          <Textarea
            id="summary"
            value={about.professionalSummary}
            onChange={(e) => setAbout({ ...about, professionalSummary: e.target.value })}
            placeholder="Enter your professional summary"
            rows={5}
          />
        </div>

        {/* Skills */}
        <div className="space-y-2">
          <Label>Core Skills</Label>
          <div className="flex gap-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill"
              onKeyDown={(e) => e.key === 'Enter' && addSkill()}
            />
            <Button type="button" onClick={addSkill} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {about.skills.map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
              >
                {skill}
                <button
                  onClick={() => removeSkill(index)}
                  className="hover:text-blue-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Traits */}
        <div className="space-y-2">
          <Label>Personal Traits</Label>
          <div className="flex gap-2">
            <Input
              value={newTrait}
              onChange={(e) => setNewTrait(e.target.value)}
              placeholder="Add a trait"
              onKeyDown={(e) => e.key === 'Enter' && addTrait()}
            />
            <Button type="button" onClick={addTrait} variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {about.traits.map((trait, index) => (
              <span
                key={index}
                className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm"
              >
                {trait}
                <button
                  onClick={() => removeTrait(index)}
                  className="hover:text-green-900"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Profile Image */}
        <div className="space-y-2">
          <Label>Profile Image</Label>
          <ImageUpload
            value={about.image}
            onChange={(image) => setAbout({ ...about, image })}
            placeholder="Upload profile photo"
          />
        </div>
      </div>
    </div>
  );
}
