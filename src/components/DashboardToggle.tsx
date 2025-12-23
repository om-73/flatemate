import { Button } from '@/components/ui/button';
import { Users, Building2 } from 'lucide-react';

interface DashboardToggleProps {
  activeTab: 'flatmates' | 'listings';
  onTabChange: (tab: 'flatmates' | 'listings') => void;
}

export function DashboardToggle({ activeTab, onTabChange }: DashboardToggleProps) {
  return (
    <div className="inline-flex items-center p-1.5 bg-muted rounded-2xl shadow-soft">
      <Button
        variant="ghost"
        onClick={() => onTabChange('flatmates')}
        className={`rounded-xl px-6 py-3 transition-all duration-300 ${
          activeTab === 'flatmates'
            ? 'gradient-primary text-primary-foreground shadow-soft'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <Users className="h-4 w-4 mr-2" />
        Find Flatmates
      </Button>
      <Button
        variant="ghost"
        onClick={() => onTabChange('listings')}
        className={`rounded-xl px-6 py-3 transition-all duration-300 ${
          activeTab === 'listings'
            ? 'gradient-primary text-primary-foreground shadow-soft'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <Building2 className="h-4 w-4 mr-2" />
        Flat Listings
      </Button>
    </div>
  );
}
