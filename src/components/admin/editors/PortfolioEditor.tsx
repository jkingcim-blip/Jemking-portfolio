import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Undo, Plus, Trash2, GripVertical, X, ImagePlus } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

export function PortfolioEditor() {
  const { data, updatePortfolio } = usePortfolio();
  const [portfolio, setPortfolio] = useState(data.portfolio);
  const [isSaving, setIsSaving] = useState(false);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const handleSave = () => {
    setIsSaving(true);
    updatePortfolio(portfolio);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setPortfolio(data.portfolio);
  };

  const addItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: 'New Project',
      category: 'Category',
      description: 'Project description',
      images: [],
      thumbnail: ''
    };
    setPortfolio([...portfolio, newItem]);
    setExpandedItem(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<typeof portfolio[0]>) => {
    setPortfolio(portfolio.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const removeItem = (id: string) => {
    setPortfolio(portfolio.filter(p => p.id !== id));
    if (expandedItem === id) {
      setExpandedItem(null);
    }
  };

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newPortfolio = [...portfolio];
      [newPortfolio[index], newPortfolio[index - 1]] = [newPortfolio[index - 1], newPortfolio[index]];
      setPortfolio(newPortfolio);
    } else if (direction === 'down' && index < portfolio.length - 1) {
      const newPortfolio = [...portfolio];
      [newPortfolio[index], newPortfolio[index + 1]] = [newPortfolio[index + 1], newPortfolio[index]];
      setPortfolio(newPortfolio);
    }
  };

  const addImageToItem = (itemId: string, image: string) => {
    const item = portfolio.find(p => p.id === itemId);
    if (item) {
      const newImages = [...item.images, image];
      updateItem(itemId, { 
        images: newImages,
        thumbnail: item.thumbnail || image // Set first image as thumbnail if none exists
      });
    }
  };

  const removeImageFromItem = (itemId: string, imageIndex: number) => {
    const item = portfolio.find(p => p.id === itemId);
    if (item) {
      const newImages = item.images.filter((_, i) => i !== imageIndex);
      updateItem(itemId, { 
        images: newImages,
        thumbnail: newImages[0] || '' // Update thumbnail if removed image was the thumbnail
      });
    }
  };

  const setThumbnail = (itemId: string, image: string) => {
    updateItem(itemId, { thumbnail: image });
  };

  const hasChanges = JSON.stringify(portfolio) !== JSON.stringify(data.portfolio);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Portfolio Projects</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addItem}>
            <Plus className="w-4 h-4 mr-2" />
            Add Project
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
        {portfolio.map((item, index) => (
          <div key={item.id} className="border rounded-lg bg-gray-50 overflow-hidden">
            {/* Header - Always visible */}
            <div 
              className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-100"
              onClick={() => setExpandedItem(expandedItem === item.id ? null : item.id)}
            >
              <div className="flex flex-col gap-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveItem(index, 'up');
                  }}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    moveItem(index, 'down');
                  }}
                  disabled={index === portfolio.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              {/* Thumbnail preview */}
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0">
                {item.thumbnail || item.images[0] ? (
                  <img 
                    src={item.thumbnail || item.images[0]} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <ImagePlus className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h4 className="font-medium">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.category}</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">
                  {item.images.length} image{item.images.length !== 1 ? 's' : ''}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeItem(item.id);
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Expanded content */}
            {expandedItem === item.id && (
              <div className="p-4 border-t bg-white">
                <div className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Project Title</Label>
                      <Input
                        value={item.title}
                        onChange={(e) => updateItem(item.id, { title: e.target.value })}
                        placeholder="Project title"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Input
                        value={item.category}
                        onChange={(e) => updateItem(item.id, { category: e.target.value })}
                        placeholder="e.g., Inbox Management"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={item.description}
                      onChange={(e) => updateItem(item.id, { description: e.target.value })}
                      placeholder="Project description"
                      rows={3}
                    />
                  </div>

                  {/* Images */}
                  <div className="space-y-2">
                    <Label>Project Images</Label>
                    <p className="text-sm text-gray-500">
                      First image will be used as thumbnail. Click an image to set it as thumbnail.
                    </p>
                    
                    {/* Image grid */}
                    {item.images.length > 0 && (
                      <div className="grid grid-cols-4 gap-2 mb-4">
                        {item.images.map((image, imgIndex) => (
                          <div key={imgIndex} className="relative group">
                            <img
                              src={image}
                              alt={`Image ${imgIndex + 1}`}
                              className={`w-full aspect-square object-cover rounded-lg cursor-pointer ${
                                item.thumbnail === image ? 'ring-2 ring-blue-500' : ''
                              }`}
                              onClick={() => setThumbnail(item.id, image)}
                            />
                            <button
                              onClick={() => removeImageFromItem(item.id, imgIndex)}
                              className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            {item.thumbnail === image && (
                              <span className="absolute bottom-1 left-1 px-2 py-0.5 bg-blue-500 text-white text-xs rounded">
                                Thumbnail
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add image */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                      <ImageUpload
                        value=""
                        onChange={(image) => addImageToItem(item.id, image)}
                        placeholder="Add new image"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {portfolio.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No projects added yet. Click "Add Project" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
