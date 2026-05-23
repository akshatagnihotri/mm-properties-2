import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";
import { Menu, X, Heart, LogIn, LogOut, Shield } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { useAuth } from "@/hooks/useAuth";
import { useUserRole } from "@/hooks/useUserRole";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count } = useFavorites();
  const { user, signOut } = useAuth();
  const { isAdmin } = useUserRole();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Home", "About", "Services", "Properties", "Favorites", "Contact"];

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-gradient-navy/90 backdrop-blur-md shadow-luxury py-2"
          : "bg-navy-dark/80 backdrop-blur-md py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex flex-row items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 group perspective-1000">
          <div className="relative preserve-3d transition-transform duration-700 ease-out group-hover:[transform:rotateY(360deg)_rotateX(10deg)_scale(1.15)]">
            {/* Glow ring */}
            <span className="absolute inset-0 rounded-full bg-gradient-gold blur-lg opacity-60 group-hover:opacity-100 transition-opacity duration-500 animate-pulse-glow" />
            {/* Rotating gold ring */}
            <span className="absolute -inset-1 rounded-full border-2 border-gold/40 animate-rotate-slow" />
            <img
              src={logo}
              alt="MM Property's Real Estate"
              className={`relative h-14 w-14 rounded-full shadow-gold ring-2 ring-gold/50 transition-all duration-500 ${
                scrolled ? "h-12 w-12" : "h-14 w-14"
              }`}
            />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-display font-bold text-gradient-gold">
              MM Property's
            </span>
            <span className="block text-xs tracking-[0.3em] uppercase text-primary-foreground/70">
              Real Estate
            </span>
          </div>
        </a>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-primary-foreground/80 hover:text-gold transition-colors duration-300 text-sm tracking-wider uppercase font-medium relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-gradient-gold after:transition-all after:duration-300 hover:after:w-full inline-flex items-center gap-1.5"
              >
                {link}
                {link === "Favorites" && count > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gradient-gold text-navy-dark text-[10px] font-bold">
                    {count}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gold/50 bg-gold/10 text-gold hover:bg-gold/20 transition-colors text-sm uppercase tracking-wider"
            >
              <Shield size={16} />
              Admin
            </Link>
          )}
          {user ? (
            <button
              onClick={async () => {
                await signOut();
                toast.success("Signed out");
              }}
              aria-label="Sign out"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors text-sm uppercase tracking-wider"
            >
              <LogOut size={16} />
              Sign Out
            </button>
          ) : (
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gold/30 text-gold hover:bg-gold/10 transition-colors text-sm uppercase tracking-wider"
            >
              <LogIn size={16} />
              Sign In
            </Link>
          )}
          <a
            href="#contact"
            className="inline-flex px-6 py-2.5 bg-gradient-gold text-navy-dark font-semibold text-sm rounded-full shadow-gold hover:scale-105 transition-transform duration-300 uppercase tracking-wider"
          >
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden flex items-center gap-3">
          <a
            href="#favorites"
            aria-label={`View favorites (${count})`}
            className="relative text-gold"
          >
            <Heart size={24} fill={count > 0 ? "currentColor" : "none"} />
            {count > 0 && (
              <span className="absolute -top-1 -right-2 inline-flex items-center justify-center min-w-[16px] h-4 px-1 rounded-full bg-gradient-gold text-navy-dark text-[10px] font-bold">
                {count}
              </span>
            )}
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-primary-foreground"
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-gradient-navy border-t border-gold/20 animate-fade-in-up">
          <ul className="flex flex-col items-center gap-4 py-6">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-primary-foreground/80 hover:text-gold text-lg tracking-wider uppercase"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
