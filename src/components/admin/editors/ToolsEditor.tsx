import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Undo, Plus, Trash2, GripVertical } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

export function ToolsEditor() {
  const { data, updateTools } = usePortfolio();
  const [tools, setTools] = useState(data.tools);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateTools(tools);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setTools(data.tools);
  };

  const addTool = () => {
    const newTool = {
      id: Date.now().toString(),
      name: 'New Tool',
      icon: ''
    };
    setTools([...tools, newTool]);
  };

  const updateTool = (id: string, updates: Partial<typeof tools[0]>) => {
    setTools(tools.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const removeTool = (id: string) => {
    setTools(tools.filter(t => t.id !== id));
  };

  const moveTool = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newTools = [...tools];
      [newTools[index], newTools[index - 1]] = [newTools[index - 1], newTools[index]];
      setTools(newTools);
    } else if (direction === 'down' && index < tools.length - 1) {
      const newTools = [...tools];
      [newTools[index], newTools[index + 1]] = [newTools[index + 1], newTools[index]];
      setTools(newTools);
    }
  };

  const hasChanges = JSON.stringify(tools) !== JSON.stringify(data.tools);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Tools & Platforms</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addTool}>
            <Plus className="w-4 h-4 mr-2" />
            Add Tool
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
        {tools.map((tool, index) => (
          <div key={tool.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-3">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveTool(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => moveTool(index, 'down')}
                  disabled={index === tools.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label>Tool Name</Label>
                  <Input
                    value={tool.name}
                    onChange={(e) => updateTool(tool.id, { name: e.target.value })}
                    placeholder="e.g., Slack, Notion"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Icon (Optional)</Label>
                  <ImageUpload
                    value={tool.icon}
                    onChange={(icon) => updateTool(tool.id, { icon })}
                    placeholder="Upload tool icon"
                  />
                </div>
              </div>

              <button
                onClick={() => removeTool(tool.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {tools.length === 0 && (
          <div className="col-span-2 text-center py-8 text-gray-500">
            No tools added yet. Click "Add Tool" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
