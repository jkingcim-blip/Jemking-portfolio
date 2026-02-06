import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Undo, Plus, GripVertical, Trash2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const iconOptions = [
  { value: 'Mail', label: 'Mail' },
  { value: 'MessageCircle', label: 'Message Circle' },
  { value: 'Database', label: 'Database' },
  { value: 'ClipboardList', label: 'Clipboard List' },
  { value: 'Share2', label: 'Share' },
  { value: 'FileText', label: 'File Text' },
  { value: 'Calendar', label: 'Calendar' },
  { value: 'Search', label: 'Search' },
];

export function ServicesEditor() {
  const { data, updateServices } = usePortfolio();
  const [services, setServices] = useState(data.services);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateServices(services);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setServices(data.services);
  };

  const addService = () => {
    const newService = {
      id: Date.now().toString(),
      title: 'New Service',
      description: 'Service description',
      icon: 'FileText'
    };
    setServices([...services, newService]);
  };

  const updateService = (id: string, updates: Partial<typeof services[0]>) => {
    setServices(services.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const removeService = (id: string) => {
    setServices(services.filter(s => s.id !== id));
  };

  const moveService = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newServices = [...services];
      [newServices[index], newServices[index - 1]] = [newServices[index - 1], newServices[index]];
      setServices(newServices);
    } else if (direction === 'down' && index < services.length - 1) {
      const newServices = [...services];
      [newServices[index], newServices[index + 1]] = [newServices[index + 1], newServices[index]];
      setServices(newServices);
    }
  };

  const hasChanges = JSON.stringify(services) !== JSON.stringify(data.services);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Services</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addService}>
            <Plus className="w-4 h-4 mr-2" />
            Add Service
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
        {services.map((service, index) => (
          <div key={service.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-4">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveService(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => moveService(index, 'down')}
                  disabled={index === services.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-1 grid gap-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Service Title</Label>
                    <Input
                      value={service.title}
                      onChange={(e) => updateService(service.id, { title: e.target.value })}
                      placeholder="Service title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Icon</Label>
                    <Select
                      value={service.icon}
                      onValueChange={(value) => updateService(service.id, { icon: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {iconOptions.map((icon) => (
                          <SelectItem key={icon.value} value={icon.value}>
                            {icon.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={service.description}
                    onChange={(e) => updateService(service.id, { description: e.target.value })}
                    placeholder="Service description"
                    rows={2}
                  />
                </div>
              </div>

              <button
                onClick={() => removeService(service.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {services.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No services added yet. Click "Add Service" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
