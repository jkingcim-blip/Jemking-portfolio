import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Undo, Plus, Trash2, GripVertical } from 'lucide-react';

export function StatsEditor() {
  const { data, updateStats } = usePortfolio();
  const [stats, setStats] = useState(data.stats || []);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateStats(stats);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setStats(data.stats || []);
  };

  const addStat = () => {
    const newStat = {
      id: Date.now().toString(),
      value: '0',
      label: 'New Stat'
    };
    setStats([...stats, newStat]);
  };

  const updateStat = (id: string, updates: Partial<typeof stats[0]>) => {
    setStats(stats.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const removeStat = (id: string) => {
    setStats(stats.filter(s => s.id !== id));
  };

  const moveStat = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newStats = [...stats];
      [newStats[index], newStats[index - 1]] = [newStats[index - 1], newStats[index]];
      setStats(newStats);
    } else if (direction === 'down' && index < stats.length - 1) {
      const newStats = [...stats];
      [newStats[index], newStats[index + 1]] = [newStats[index + 1], newStats[index]];
      setStats(newStats);
    }
  };

  const hasChanges = JSON.stringify(stats) !== JSON.stringify(data.stats || []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Stats (Why Hire Me Section)</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addStat}>
            <Plus className="w-4 h-4 mr-2" />
            Add Stat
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

      <div className="grid md:grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={stat.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-3">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveStat(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => moveStat(index, 'down')}
                  disabled={index === stats.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-1 grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Value</Label>
                  <Input
                    value={stat.value}
                    onChange={(e) => updateStat(stat.id, { value: e.target.value })}
                    placeholder="e.g., 50+"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Label</Label>
                  <Input
                    value={stat.label}
                    onChange={(e) => updateStat(stat.id, { label: e.target.value })}
                    placeholder="e.g., Clients Served"
                  />
                </div>
              </div>

              <button
                onClick={() => removeStat(stat.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {stats.length === 0 && (
          <div className="col-span-2 text-center py-8 text-gray-500">
            No stats added yet. Click "Add Stat" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
