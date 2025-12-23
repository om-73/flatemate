import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Users, Building2, Sparkles, Shield, Heart } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background image with blur */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&q=80')`,
          filter: 'blur(3px)',
          transform: 'scale(1.1)',
        }}
      />

      {/* Lavender gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-primary/20" />

      {/* Floating gradient blobs */}
      <div className="blob w-96 h-96 top-20 -left-20 animate-blob" />
      <div
        className="blob w-80 h-80 top-40 right-10 animate-blob"
        style={{ animationDelay: '-2s' }}
      />
      <div
        className="blob w-72 h-72 bottom-20 left-1/3 animate-blob"
        style={{ animationDelay: '-4s' }}
      />

      {/* Content */}
      <div className="container relative z-10 px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-8 animate-fade-in shadow-soft">
              <Sparkles className="h-4 w-4 icon-hover" />
              <span>Match by lifestyle, budget & vibe</span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-heading mb-6 animate-slide-up leading-tight">
              Find Your{' '}
              <span className="gradient-text">Perfect Space</span>
              <br />
              <span className="text-primary">+ Perfect People</span>
            </h1>

            {/* Subheading */}
            <p
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 animate-slide-up font-body"
              style={{ animationDelay: '0.1s' }}
            >
              Match by lifestyle, budget, vibe and trust. Connect with compatible
              flatmates and discover your ideal living space.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-slide-up"
              style={{ animationDelay: '0.2s' }}
            >
              <Link to="/listings">
                <Button variant="lavender" size="xl" className="group">
                  <Building2 className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Find a Flat
                </Button>
              </Link>
              <Link to="/flatmates">
                <Button variant="outline" size="xl" className="group">
                  <Users className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Find a Flatmate
                </Button>
              </Link>
            </div>

            {/* Trust badges */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10 animate-fade-in"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-5 w-5 text-primary icon-hover" />
                <span>Verified Profiles</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Heart className="h-5 w-5 text-primary icon-hover" />
                <span>95% Match Rate</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-5 w-5 text-primary icon-hover" />
                <span>10K+ Users</span>
              </div>
            </div>
          </div>

          {/* Right side - Illustration/Stats Card */}
          <div
            className="hidden lg:block animate-slide-up"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="relative">
              {/* Decorative card */}
              <div className="glass rounded-3xl p-8 shadow-lavender animate-float">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 bg-accent/50 rounded-2xl">
                    <div className="text-4xl font-bold gradient-text font-heading">10K+</div>
                    <div className="text-sm text-muted-foreground mt-1">Active Users</div>
                  </div>
                  <div className="text-center p-4 bg-accent/50 rounded-2xl">
                    <div className="text-4xl font-bold gradient-text font-heading">5K+</div>
                    <div className="text-sm text-muted-foreground mt-1">Flat Listings</div>
                  </div>
                  <div className="text-center p-4 bg-accent/50 rounded-2xl">
                    <div className="text-4xl font-bold gradient-text font-heading">95%</div>
                    <div className="text-sm text-muted-foreground mt-1">Match Rate</div>
                  </div>
                  <div className="text-center p-4 bg-accent/50 rounded-2xl">
                    <div className="text-4xl font-bold gradient-text font-heading">50+</div>
                    <div className="text-sm text-muted-foreground mt-1">Cities</div>
                  </div>
                </div>

                {/* Floating avatars */}
                <div className="flex justify-center -space-x-3 mt-6">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-12 h-12 rounded-full border-2 border-background bg-accent overflow-hidden shadow-soft"
                    >
                      <img
                        src={`https://i.pravatar.cc/48?img=${i + 10}`}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-background bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold shadow-soft">
                    +2K
                  </div>
                </div>
                <p className="text-center text-sm text-muted-foreground mt-3">
                  Join our growing community
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-soft">
        <div className="w-6 h-10 rounded-full border-2 border-primary/50 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}
