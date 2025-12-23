import { Link } from 'react-router-dom';
import { Home, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

const cityLinks = ['Mumbai', 'Bangalore', 'Delhi', 'Pune', 'Hyderabad', 'Chennai'];
const collegeLinks = ['IIT Delhi', 'IIM Bangalore', 'BITS Pilani', 'VIT Vellore', 'Christ University'];

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground relative overflow-hidden">
      {/* Geometric lines background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="0.2" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="0.2" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.1" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.1" />
        </svg>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <div className="h-12 w-12 rounded-xl bg-footer-foreground/10 flex items-center justify-center group-hover:shadow-glow transition-all duration-300">
                <Home className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold font-heading">FlatMateConnect</span>
            </Link>
            <p className="text-sm opacity-80 mb-6 font-body max-w-sm">
              Find your perfect flatmate with smart matching and verified listings.
              Building communities, one match at a time.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Linkedin, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="h-10 w-10 rounded-xl bg-footer-foreground/10 flex items-center justify-center hover:bg-footer-foreground hover:text-footer transition-all duration-300 hover:shadow-glow"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Cities */}
          <div>
            <h3 className="font-semibold font-heading mb-4 text-lg">Popular Cities</h3>
            <ul className="space-y-2">
              {cityLinks.map((city) => (
                <li key={city}>
                  <Link
                    to={`/listings?city=${city}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colleges */}
          <div>
            <h3 className="font-semibold font-heading mb-4 text-lg">Near Colleges</h3>
            <ul className="space-y-2">
              {collegeLinks.map((college) => (
                <li key={college}>
                  <Link
                    to={`/listings?near=${college}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline"
                  >
                    {college}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Contact */}
          <div>
            <h3 className="font-semibold font-heading mb-4 text-lg">Company</h3>
            <ul className="space-y-2 mb-6">
              <li>
                <Link to="/about" className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline">
                  Support & FAQs
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm opacity-80 hover:opacity-100 transition-opacity link-underline">
                  Privacy Policy
                </Link>
              </li>
            </ul>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Mail className="h-4 w-4" />
                support@flatmateconnect.com
              </div>
              <div className="flex items-center gap-2 text-sm opacity-80">
                <Phone className="h-4 w-4" />
                +91 98765 43210
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-footer-foreground/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm opacity-60">
            © {new Date().getFullYear()} FlatMateConnect. All rights reserved.
          </p>
          <p className="text-sm opacity-60 flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-destructive animate-pulse" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
