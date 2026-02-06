import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Save, Undo } from 'lucide-react';

export function ContactEditor() {
  const { data, updateContact } = usePortfolio();
  const [contact, setContact] = useState(data.contact);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    updateContact(contact);
    setTimeout(() => setIsSaving(false), 500);
  };

  const handleReset = () => {
    setContact(data.contact);
  };

  const hasChanges = JSON.stringify(contact) !== JSON.stringify(data.contact);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Contact Information</h3>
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
        {/* Location */}
        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            value={contact.location}
            onChange={(e) => setContact({ ...contact, location: e.target.value })}
            placeholder="e.g., Remote - Philippines"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            placeholder="your@email.com"
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            placeholder="+63 XXX XXX XXXX"
          />
        </div>

        {/* CTA Message */}
        <div className="space-y-2">
          <Label htmlFor="ctaMessage">Call-to-Action Message</Label>
          <Textarea
            id="ctaMessage"
            value={contact.ctaMessage}
            onChange={(e) => setContact({ ...contact, ctaMessage: e.target.value })}
            placeholder="Enter your CTA message"
            rows={3}
          />
        </div>
      </div>
    </div>
  );
}
