import { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Footer } from '@/components/Footer';
import { SearchFilters, FilterState } from '@/components/SearchFilters';
import { FlatmateCard } from '@/components/FlatmateCard';
import { FlatListingCard } from '@/components/FlatListingCard';
import { DashboardToggle } from '@/components/DashboardToggle';
import { ChatPopover } from '@/components/ChatPopover';
import { OnboardingModal } from '@/components/OnboardingModal';
import { mockUsers, mockFlatListings, User, FlatListing } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

const Index = () => {
  const [activeTab, setActiveTab] = useState<'flatmates' | 'listings'>('flatmates');
  const [chatUser, setChatUser] = useState<{ id: string; name: string; avatar: string } | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState | null>(null);

  const handleMessage = (user: User) => {
    setChatUser({ id: user.id, name: user.name, avatar: user.avatar });
    setIsChatOpen(true);
  };

  const handleRequestJoin = (listing: FlatListing) => {
    setChatUser({ id: listing.id, name: listing.ownerName, avatar: listing.ownerAvatar });
    setIsChatOpen(true);
  };

  const handleTagClick = (tag: string) => {
    // Filter by tag
    console.log('Filter by tag:', tag);
  };

  // Filter users based on selected filters
  const filteredUsers = mockUsers.filter((user) => {
    if (!filters) return true;
    
    if (filters.gender && user.gender !== filters.gender) return false;
    if (filters.nature && user.nature !== filters.nature) return false;
    if (filters.petFriendly && !user.petFriendly) return false;
    if (filters.locality && !user.preferredLocation.toLowerCase().includes(filters.locality.toLowerCase())) return false;
    if (filters.bhk && user.preferredBhk !== filters.bhk) return false;
    if (user.budgetMin > filters.budgetRange[1] || user.budgetMax < filters.budgetRange[0]) return false;
    if (filters.selectedTags.length > 0) {
      const hasMatchingTag = filters.selectedTags.some((tag) => user.lifestyleTags.includes(tag));
      if (!hasMatchingTag) return false;
    }
    
    return true;
  });

  // Filter listings based on selected filters
  const filteredListings = mockFlatListings.filter((listing) => {
    if (!filters) return true;
    
    if (filters.locality && !listing.locality.toLowerCase().includes(filters.locality.toLowerCase())) return false;
    if (filters.bhk && listing.bhkType !== filters.bhk) return false;
    if (listing.rent > filters.budgetRange[1] || listing.rent < filters.budgetRange[0]) return false;
    if (filters.petFriendly && !listing.petFriendly) return false;
    
    return true;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <main className="flex-1 py-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Dashboard Toggle */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <DashboardToggle activeTab={activeTab} onTabChange={setActiveTab} />
            <Button
              onClick={() => setIsOnboardingOpen(true)}
              className="rounded-xl gradient-primary shadow-soft hover:shadow-neon transition-all"
            >
              <Plus className="h-4 w-4 mr-2" />
              {activeTab === 'flatmates' ? 'Create Profile' : 'List Your Flat'}
            </Button>
          </div>

          {/* Search & Filters */}
          <div className="mb-8">
            <SearchFilters onFiltersChange={setFilters} />
          </div>

          {/* Results Grid */}
          {activeTab === 'flatmates' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user, index) => (
                <div
                  key={user.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <FlatmateCard
                    user={user}
                    onMessage={handleMessage}
                    onTagClick={handleTagClick}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing, index) => (
                <div
                  key={listing.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <FlatListingCard
                    listing={listing}
                    onRequestJoin={handleRequestJoin}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {((activeTab === 'flatmates' && filteredUsers.length === 0) ||
            (activeTab === 'listings' && filteredListings.length === 0)) && (
            <div className="text-center py-20">
              <p className="text-xl text-muted-foreground">No results found</p>
              <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </main>

      <Footer />

      {/* Chat Popover */}
      <ChatPopover
        user={chatUser}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Onboarding Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        mode={activeTab === 'listings' ? 'list' : 'signup'}
      />
    </div>
  );
};

export default Index;
