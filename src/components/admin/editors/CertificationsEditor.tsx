import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Save, Undo, Plus, Trash2, GripVertical } from 'lucide-react';
import { ImageUpload } from './ImageUpload';

export function CertificationsEditor() {
  const { data, updateCertifications } = usePortfolio();
  const [certifications, setCertifications] = useState(data.certifications);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateCertifications(certifications);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setCertifications(data.certifications);
  };

  const addCertification = () => {
    const newCert = {
      id: Date.now().toString(),
      title: 'New Certification',
      issuer: 'Issuer Name',
      date: new Date().getFullYear().toString(),
      image: '',
      url: ''
    };
    setCertifications([...certifications, newCert]);
  };

  const updateCertification = (id: string, updates: Partial<typeof certifications[0]>) => {
    setCertifications(certifications.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  const removeCertification = (id: string) => {
    setCertifications(certifications.filter(c => c.id !== id));
  };

  const moveCertification = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index > 0) {
      const newCerts = [...certifications];
      [newCerts[index], newCerts[index - 1]] = [newCerts[index - 1], newCerts[index]];
      setCertifications(newCerts);
    } else if (direction === 'down' && index < certifications.length - 1) {
      const newCerts = [...certifications];
      [newCerts[index], newCerts[index + 1]] = [newCerts[index + 1], newCerts[index]];
      setCertifications(newCerts);
    }
  };

  const hasChanges = JSON.stringify(certifications) !== JSON.stringify(data.certifications);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Certifications</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={addCertification}>
            <Plus className="w-4 h-4 mr-2" />
            Add Certification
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
        {certifications.map((cert, index) => (
          <div key={cert.id} className="border rounded-lg p-4 bg-gray-50">
            <div className="flex items-start gap-3">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => moveCertification(index, 'up')}
                  disabled={index === 0}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
                <button
                  onClick={() => moveCertification(index, 'down')}
                  disabled={index === certifications.length - 1}
                  className="p-1 hover:bg-gray-200 rounded disabled:opacity-30"
                >
                  <GripVertical className="w-4 h-4 rotate-90" />
                </button>
              </div>

              <div className="flex-1 space-y-3">
                <div className="space-y-2">
                  <Label>Certificate Title</Label>
                  <Input
                    value={cert.title}
                    onChange={(e) => updateCertification(cert.id, { title: e.target.value })}
                    placeholder="e.g., Virtual Assistant Mastery"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label>Issuer</Label>
                    <Input
                      value={cert.issuer}
                      onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                      placeholder="e.g., Udemy"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Date</Label>
                    <Input
                      value={cert.date}
                      onChange={(e) => updateCertification(cert.id, { date: e.target.value })}
                      placeholder="e.g., 2024"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Verification URL (Optional)</Label>
                  <Input
                    value={cert.url || ''}
                    onChange={(e) => updateCertification(cert.id, { url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>

                <div className="space-y-2">
                  <Label>Certificate Image</Label>
                  <ImageUpload
                    value={cert.image}
                    onChange={(image) => updateCertification(cert.id, { image })}
                    placeholder="Upload certificate image"
                  />
                </div>
              </div>

              <button
                onClick={() => removeCertification(cert.id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {certifications.length === 0 && (
          <div className="col-span-2 text-center py-8 text-gray-500">
            No certifications added yet. Click "Add Certification" to get started.
          </div>
        )}
      </div>
    </div>
  );
}
