import { User } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { MessageCircle, MapPin, Wallet, Home, Eye, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';

interface FlatmateCardProps {
  user: User;
  onMessage?: (user: User) => void;
  onTagClick?: (tag: string) => void;
}

export function FlatmateCard({ user, onMessage, onTagClick }: FlatmateCardProps) {
  const getMatchColor = (score: number) => {
    if (score >= 80) return 'bg-match-high';
    if (score >= 50) return 'bg-match-medium';
    return 'bg-match-low';
  };

  const getMatchLabel = (score: number) => {
    if (score >= 80) return 'High Match';
    if (score >= 50) return 'Moderate Match';
    return 'Low Match';
  };

  return (
    <div className="group relative bg-card card-lavender overflow-hidden transition-all duration-300">
      {/* Match Score Badge */}
      {user.matchScore && (
        <Tooltip>
          <TooltipTrigger asChild>
            <div
              className={`absolute top-4 right-4 z-10 w-14 h-14 rounded-full ${getMatchColor(
                user.matchScore
              )} flex items-center justify-center text-primary-foreground font-bold text-sm shadow-lg cursor-help border-2 border-background`}
            >
              {user.matchScore}%
            </div>
          </TooltipTrigger>
          <TooltipContent className="bg-card shadow-lavender">
            <p>{getMatchLabel(user.matchScore)} based on personality filters</p>
          </TooltipContent>
        </Tooltip>
      )}

      {/* Card Content */}
      <div className="p-6">
        {/* Profile Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <Avatar className="h-16 w-16 ring-2 ring-primary/30 shadow-soft">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback className="gradient-lavender text-primary-foreground text-lg font-bold">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            {/* Verification badge */}
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-background">
              <CheckCircle className="h-3 w-3 text-primary-foreground" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold font-heading truncate">{user.name}</h3>
            <p className="text-sm text-muted-foreground font-body">
              {user.age} • {user.gender.charAt(0).toUpperCase() + user.gender.slice(1)}
            </p>
            <p className="text-sm text-primary font-medium">{user.occupation}</p>
          </div>
        </div>

        {/* Personality Badge */}
        <Badge
          variant="secondary"
          className="mb-3 rounded-full capitalize bg-accent text-accent-foreground border-0"
        >
          {user.nature}
        </Badge>

        {/* About */}
        <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
          {user.about}
        </p>

        {/* Match Progress Bar */}
        {user.matchScore && (
          <div className="mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted-foreground">Compatibility</span>
              <span className="text-primary font-medium">{user.matchScore}%</span>
            </div>
            <Progress
              value={user.matchScore}
              className="h-2 bg-muted"
              style={{
                ['--progress-foreground' as string]: 'hsl(var(--primary))',
              }}
            />
          </div>
        )}

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm font-body">
            <MapPin className="h-4 w-4 text-primary icon-hover" />
            <span className="truncate">{user.preferredLocation}</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-body">
            <Home className="h-4 w-4 text-primary icon-hover" />
            <span>{user.preferredBhk}</span>
          </div>
          <div className="flex items-center gap-2 text-sm font-body">
            <Wallet className="h-4 w-4 text-primary icon-hover" />
            <span>₹{user.budgetMin.toLocaleString()} - ₹{user.budgetMax.toLocaleString()}</span>
          </div>
        </div>

        {/* Lifestyle Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {user.lifestyleTags.slice(0, 4).map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="rounded-full text-xs cursor-pointer hover:bg-accent hover:border-primary hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              onClick={() => onTagClick?.(tag)}
            >
              {tag}
            </Badge>
          ))}
          {user.lifestyleTags.length > 4 && (
            <Badge variant="outline" className="rounded-full text-xs">
              +{user.lifestyleTags.length - 4}
            </Badge>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Link to={`/profile/${user.id}`} className="flex-1">
            <Button variant="outline" className="w-full group/btn">
              <Eye className="h-4 w-4 mr-2 group-hover/btn:scale-110 transition-transform" />
              View Profile
            </Button>
          </Link>
          <Button
            variant="lavender"
            size="icon"
            onClick={() => onMessage?.(user)}
          >
            <MessageCircle className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
