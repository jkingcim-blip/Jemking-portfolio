import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Undo, Plus, Trash2, GripVertical } from 'lucide-react';

export function BenefitsEditor() {
  const { data, updateBenefits } = usePortfolio();
  const [benefits, setBenefits] = useState(data.benefits);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateBenefits(benefits);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setBenefits(data.benefits);
  };

  const addBenefit = () => {
    const newBenefit = {
      id: Date.now().toString(),
      number: String(benefits.length + 1).padStart(2, '0'),
      title: 'New Benefit',
      description: 'Benefit description'
    };
    setBenefits([...benefits, newBenefit]);
  };

  const updateBenefit = (id: string, updates: Partial<typeof benefits[0]>) => {
    setBenefits(benefits.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const removeBenefit = (id: string) => {
    setBenefits(benefits.filter(b => b.id !== id));
  };

  const moveBenefit = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newBenefits = [...benefits];
      [newBenefits[index], newBenefits[index - 1]] = [newBenefits[index - 1], newBenefits[index]];
      setBenefits(newBenefits);
    } else if (direction === 'down' && index < benefits.length - 1) {
      const newBenefits = [...benefits];
      [newBenefits[index], newBenefits[index + 1]] = [newBenefits[index + 1], newBenefits[index]];
      setBenefits(newBenefits);
    }
  };

  const hasChanges = JSON.stringify(benefits) !== JSON.stringify(data.benefits);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Why Hire Me - Benefits</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addBenefit}>
            <Plus className="w-4 h-4 mr-2" />
            Add Benefit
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
        {benefits.map((benefit, index) => (
          <div key={benefit.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-4">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveBenefit(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => moveBenefit(index, 'down')}
                  disabled={index === benefits.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center font-bold">
                {benefit.number}
              </div>

              <div className="flex-1 grid gap-4">
                <div className="space-y-2">
                  <Label>Benefit Title</Label>
                  <Input
                    value={benefit.title}
                    onChange={(e) => updateBenefit(benefit.id, { title: e.target.value })}
                    placeholder="Benefit title"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={benefit.description}
                    onChange={(e) => updateBenefit(benefit.id, { description: e.target.value })}
                    placeholder="Benefit description"
                    rows={2}
                  />
                </div>
              </div>

              <button
                onClick={() => removeBenefit(benefit.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {benefits.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No benefits added yet. Click "Add Benefit" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
