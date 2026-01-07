import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Our Story", path: "/our-story" },
  { name: "Menu", path: "/menu" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="w-full bg-cream px-6">
  <div className="flex items-center justify-between h-20 max-w-7xl mx-auto">

    {/* Left: Logo + Brand */}
    <Link to="/" className="flex items-center gap-3">
      <img
        src="/logo.jpeg"
        alt="M & M Eats"
        className="h-10 w-10 object-contain"
      />
      <span className="font-serif text-2xl font-semibold text-wine tracking-tight whitespace-nowrap">
        M & M EATS
      </span>
    </Link>

    {/* Middle: Nav links */}
    <nav className="flex items-center gap-10 text-lg text-brown">
      <Link to="/" className="hover:text-wine">Home</Link>
      <Link to="/our-story" className="hover:text-wine">Our Story</Link>
      <Link to="/menu" className="hover:text-wine">Menu</Link>
      <Link to="/gallery" className="hover:text-wine">Gallery</Link>
      <Link to="/contact" className="hover:text-wine">Contact</Link>
    </nav>

    {/* Right: Button */}
    <a href="/contact">
      <button className="bg-wine text-white px-6 py-2 rounded-full hover:bg-wine/90 whitespace-nowrap" >
        Book a Table
      </button>
    </a>

  </div>
</div>

    </nav>
  );
};

export default Navbar;
