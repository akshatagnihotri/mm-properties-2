import heroBg from "@/assets/hero-bg.jpg";
import logo from "@/assets/logo.png";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/80 via-navy/70 to-navy-dark/90" />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gold/10 blur-3xl animate-float" />
      <div className="absolute bottom-40 right-20 w-48 h-48 rounded-full bg-gold/5 blur-3xl animate-float" style={{ animationDelay: "3s" }} />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 rounded-full bg-gold/60 animate-pulse" />
      <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-gold/40 animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        {/* 3D Logo */}
        <div className="perspective-1000 mb-8 group">
          <div className="relative w-32 h-32 mx-auto preserve-3d animate-float transition-transform duration-700 group-hover:[transform:rotateY(360deg)_rotateX(15deg)_scale(1.15)]">
            <span className="absolute -inset-3 rounded-full bg-gradient-gold blur-2xl opacity-50 animate-pulse-glow" />
            <span className="absolute -inset-2 rounded-full border-2 border-gold/40 animate-rotate-slow" />
            <span className="absolute -inset-4 rounded-full border border-gold/20 animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "30s" }} />
            <img
              src={logo}
              alt="MM Property's Real Estate"
              className="relative w-32 h-32 rounded-full shadow-gold ring-2 ring-gold/60"
            />
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 animate-fade-in-up">
          <span className="text-primary-foreground block">Your Dream</span>
          <span className="text-gradient-gold block mt-2">Property Awaits</span>
        </h1>

        <p className="text-primary-foreground/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up font-light leading-relaxed" style={{ animationDelay: "0.3s" }}>
          Premium real estate consulting services. We turn your property aspirations into reality with expertise, trust, and excellence.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
          <a
            href="#properties"
            className="px-8 py-4 bg-gradient-gold text-navy-dark font-bold text-sm rounded-full shadow-gold hover:scale-105 hover:shadow-lg transition-all duration-300 uppercase tracking-widest"
          >
            Explore Properties
          </a>
          <a
            href="#contact"
            className="px-8 py-4 border-2 border-gold/50 text-primary-foreground font-semibold text-sm rounded-full hover:bg-gold/10 hover:border-gold transition-all duration-300 uppercase tracking-widest"
          >
            Book Consultation
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto mt-16 animate-fade-in-up" style={{ animationDelay: "0.9s" }}>
          {[
            ["500+", "Properties Sold"],
            ["15+", "Years Experience"],
            ["98%", "Client Satisfaction"],
          ].map(([num, label]) => (
            <div key={label} className="text-center">
              <div className="text-3xl md:text-4xl font-display font-bold text-gradient-gold">{num}</div>
              <div className="text-primary-foreground/50 text-xs mt-1 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-gold/60" size={24} />
      </div>
    </section>
  );
};

export default HeroSection;
