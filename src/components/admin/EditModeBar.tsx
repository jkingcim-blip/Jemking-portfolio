import { usePortfolio } from '@/context/PortfolioContext';
import { Button } from '@/components/ui/button';
import { Edit3, LogOut, Settings } from 'lucide-react';

interface EditModeBarProps {
  onOpenPanel: () => void;
}

export function EditModeBar({ onOpenPanel }: EditModeBarProps) {
  const { logout, session } = usePortfolio();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-primary text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <span className="font-medium">Edit Mode</span>
              <span className="text-white/60 text-sm ml-2">
                Logged in as {session?.username}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenPanel}
              className="text-white hover:bg-white/20"
            >
              <Settings className="w-4 h-4 mr-2" />
              Admin Panel
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-white hover:bg-white/20"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
