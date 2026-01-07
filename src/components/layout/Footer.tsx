import { Link } from "react-router-dom";
import { Heart, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-espresso text-cream">
      {/* Main Footer */}
      <div className="container-romantic section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-2xl font-semibold text-cream">
                M & M <span className="text-rose">EATS</span>
              </span>
            </Link>
            <p className="text-cream/70 text-sm leading-relaxed mb-6">
              Where moments taste better. A cozy corner in Lucknow for dates,
              gatherings, and unforgettable memories.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/m.and.m_eats/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-cream/10 hover:bg-cream/20 transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-6">Explore</h4>
            <ul className="space-y-3">
              {[
                { name: "Our Story", path: "/our-story" },
                { name: "Menu", path: "/menu" },
                { name: "Gallery", path: "/gallery" },
                { name: "Gatherings", path: "/gatherings" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-cream/70 hover:text-rose text-sm transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg mb-6">Find Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 text-rose" />
                <span>
                  Shop no. B 24, Kisaan Bazaar, Vibhuti Khand, Gomti Nagar,
                  Lucknow, UP 226010
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Phone size={18} className="flex-shrink-0 text-rose" />
                <a href="tel:+919876543210" className="hover:text-rose transition-colors">
                  +91 92780 77706
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-cream/70">
                <Mail size={18} className="flex-shrink-0 text-rose" />
                <a href="mailto:hello@mmmeats.com" className="hover:text-rose transition-colors">
                  hello@mmmeats.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-lg mb-6">Hours</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li className="flex justify-between">
                <span>Tue - Sun</span>
                <span>11:00 AM - 12:00 AM</span>
              </li>
              <li className="flex justify-between">
                <span>Monday</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container-romantic py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-cream/50">
            <p>© 2024 M & M EATS. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart size={14} className="text-rose fill-rose" /> at M & M EATS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
