import { useState } from 'react';
import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { X, Download, Upload, RotateCcw, AlertTriangle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

// Import section editors
import { HeroEditor } from './editors/HeroEditor';
import { AboutEditor } from './editors/AboutEditor';
import { ServicesEditor } from './editors/ServicesEditor';
import { BenefitsEditor } from './editors/BenefitsEditor';
import { ToolsEditor } from './editors/ToolsEditor';
import { PortfolioEditor } from './editors/PortfolioEditor';
import { CertificationsEditor } from './editors/CertificationsEditor';
import { PlatformsEditor } from './editors/PlatformsEditor';
import { ContactEditor } from './editors/ContactEditor';
import { StatsEditor } from './editors/StatsEditor';
import { ThemeEditor } from './editors/ThemeEditor';
import { BackgroundsEditor } from './editors/BackgroundsEditor';
import { SecurityEditor } from './editors/SecurityEditor';

interface AdminPanelProps {
  onClose: () => void;
}

export function AdminPanel({ onClose }: AdminPanelProps) {
  const { exportData, importData, resetToDefaults } = usePortfolio();
  const [activeTab, setActiveTab] = useState('hero');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importError, setImportError] = useState('');

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importData(content);
      if (success) {
        setImportError('');
        alert('Data imported successfully!');
      } else {
        setImportError('Failed to import data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    resetToDefaults();
    setShowResetConfirm(false);
    alert('All data has been reset to defaults.');
  };

  return (
    <div className="fixed inset-0 z-[1000] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Admin Panel</h2>
            <p className="text-sm text-gray-500">Manage your portfolio content</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Export/Import */}
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
              <Button variant="outline" size="sm" asChild>
                <span>
                  <Upload className="w-4 h-4 mr-2" />
                  Import
                </span>
              </Button>
            </label>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setShowResetConfirm(true)}
              className="text-red-600 hover:text-red-700"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {importError && (
          <div className="px-4 py-2 bg-red-50 text-red-600 text-sm">
            {importError}
          </div>
        )}

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
          <div className="border-b px-4">
            <TabsList className="flex flex-wrap h-auto py-2 gap-1">
              <TabsTrigger value="hero">Hero</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
              <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
              <TabsTrigger value="certifications">Certs</TabsTrigger>
              <TabsTrigger value="platforms">Platforms</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="theme">Theme</TabsTrigger>
              <TabsTrigger value="backgrounds">Backgrounds</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-auto p-4">
            <TabsContent value="hero" className="mt-0 h-full">
              <HeroEditor />
            </TabsContent>
            <TabsContent value="about" className="mt-0 h-full">
              <AboutEditor />
            </TabsContent>
            <TabsContent value="services" className="mt-0 h-full">
              <ServicesEditor />
            </TabsContent>
            <TabsContent value="benefits" className="mt-0 h-full">
              <BenefitsEditor />
            </TabsContent>
            <TabsContent value="stats" className="mt-0 h-full">
              <StatsEditor />
            </TabsContent>
            <TabsContent value="tools" className="mt-0 h-full">
              <ToolsEditor />
            </TabsContent>
            <TabsContent value="portfolio" className="mt-0 h-full">
              <PortfolioEditor />
            </TabsContent>
            <TabsContent value="certifications" className="mt-0 h-full">
              <CertificationsEditor />
            </TabsContent>
            <TabsContent value="platforms" className="mt-0 h-full">
              <PlatformsEditor />
            </TabsContent>
            <TabsContent value="contact" className="mt-0 h-full">
              <ContactEditor />
            </TabsContent>
            <TabsContent value="theme" className="mt-0 h-full">
              <ThemeEditor />
            </TabsContent>
            <TabsContent value="backgrounds" className="mt-0 h-full">
              <BackgroundsEditor />
            </TabsContent>
            <TabsContent value="security" className="mt-0 h-full">
              <SecurityEditor />
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Reset Confirmation Dialog */}
      <Dialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Reset All Data?
            </DialogTitle>
            <DialogDescription>
              This will reset all your portfolio data to default values. This action cannot be undone.
              Make sure to export your current data first if you want to keep it.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowResetConfirm(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleReset}>
              Reset Everything
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
