import { useParams, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUsers } from '@/lib/mockData';
import {
  MapPin,
  Wallet,
  Home,
  MessageCircle,
  ArrowLeft,
  User,
  Sparkles,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { ChatPopover } from '@/components/ChatPopover';

const Profile = () => {
  const { id } = useParams();
  const user = mockUsers.find((u) => u.id === id);
  const [isChatOpen, setIsChatOpen] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center pt-16">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
            <Link to="/flatmates">
              <Button className="rounded-xl">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Flatmates
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const getMatchColor = (score: number) => {
    if (score >= 80) return 'bg-match-high';
    if (score >= 50) return 'bg-match-medium';
    return 'bg-match-low';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Back Button */}
          <Link to="/flatmates" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Flatmates
          </Link>

          {/* Profile Card */}
          <div className="bg-card rounded-2xl shadow-card overflow-hidden animate-fade-in">
            {/* Header with gradient */}
            <div className="h-32 gradient-primary relative">
              {user.matchScore && (
                <div
                  className={`absolute top-4 right-4 w-16 h-16 rounded-full ${getMatchColor(
                    user.matchScore
                  )} flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg`}
                >
                  {user.matchScore}%
                </div>
              )}
            </div>

            <div className="px-6 pb-8">
              {/* Avatar */}
              <div className="-mt-16 mb-4">
                <Avatar className="h-32 w-32 ring-4 ring-card shadow-lg">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="gradient-primary text-primary-foreground text-3xl">
                    {user.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Name & Basic Info */}
              <div className="mb-6">
                <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
                <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                  <span>{user.age} years old</span>
                  <span>•</span>
                  <span className="capitalize">{user.gender}</span>
                  <span>•</span>
                  <Badge variant="secondary" className="rounded-full capitalize">
                    {user.nature}
                  </Badge>
                </div>
                <p className="text-primary font-medium mt-2">{user.occupation}</p>
              </div>

              {/* About */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  About Me
                </h2>
                <p className="text-muted-foreground">{user.about}</p>
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Preferred Location</span>
                  </div>
                  <p className="text-muted-foreground">{user.preferredLocation}</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Home className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">BHK Preference</span>
                  </div>
                  <p className="text-muted-foreground">{user.preferredBhk}</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-1">
                    <Wallet className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium">Budget Range</span>
                  </div>
                  <p className="text-muted-foreground">
                    ₹{user.budgetMin.toLocaleString()} - ₹{user.budgetMax.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Lifestyle Tags */}
              <div className="mb-6">
                <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Lifestyle & Interests
                </h2>
                <div className="flex flex-wrap gap-2">
                  {user.lifestyleTags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-full px-4 py-2 text-sm"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Preferences Checklist */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold mb-3">Preferences</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  <div className="flex items-center gap-2">
                    {user.smoking ? (
                      <CheckCircle className="h-5 w-5 text-match-medium" />
                    ) : (
                      <XCircle className="h-5 w-5 text-match-high" />
                    )}
                    <span className="text-sm">{user.smoking ? 'Smoker' : 'Non-Smoker'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {user.petFriendly ? (
                      <CheckCircle className="h-5 w-5 text-match-high" />
                    ) : (
                      <XCircle className="h-5 w-5 text-match-low" />
                    )}
                    <span className="text-sm">{user.petFriendly ? 'Pet Friendly' : 'No Pets'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-match-high" />
                    <span className="text-sm capitalize">{user.cleanliness} Cleanliness</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <Button
                onClick={() => setIsChatOpen(true)}
                size="lg"
                className="w-full sm:w-auto rounded-xl gradient-primary shadow-soft hover:shadow-neon transition-all duration-300"
              >
                <MessageCircle className="h-5 w-5 mr-2" />
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <ChatPopover
        user={{ id: user.id, name: user.name, avatar: user.avatar }}
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
};

export default Profile;
