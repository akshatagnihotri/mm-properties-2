import { Award, Shield, Users, TrendingUp } from "lucide-react";
import logo from "@/assets/logo.png";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    { icon: Award, title: "Award Winning", desc: "Recognized for excellence in property consulting" },
    { icon: Shield, title: "Trusted Partner", desc: "Transparent dealings with complete integrity" },
    { icon: Users, title: "Expert Team", desc: "Seasoned professionals with deep market knowledge" },
    { icon: TrendingUp, title: "Market Leaders", desc: "Consistently delivering top market performance" },
  ];

  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden" ref={ref}>
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gold/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - 3D logo card */}
          <div className={`perspective-1000 ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="relative card-3d bg-gradient-navy rounded-3xl p-12 shadow-luxury">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold/10 to-transparent" />
              <img
                src={logo}
                alt="MM Property's"
                className="w-48 h-48 mx-auto rounded-full shadow-gold animate-rotate-slow"
                loading="lazy"
                width={192}
                height={192}
              />
              <div className="text-center mt-8 relative">
                <h3 className="text-2xl font-display font-bold text-gradient-gold">MM Property's</h3>
                <p className="text-primary-foreground/60 text-sm mt-2 tracking-widest uppercase">Real Estate Consulting</p>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className={isVisible ? "animate-fade-in-up" : "opacity-0"}>
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">About Us</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3 mb-6">
              Building Dreams,<br />
              <span className="text-gradient-gold">Delivering Excellence</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              With over 15 years of experience in the real estate industry, MM Property's has established itself as a trusted name in property consulting. We specialize in residential, commercial, and luxury properties, offering personalized solutions tailored to your unique needs.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {features.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="group perspective-1000">
                  <div className="card-3d p-5 rounded-2xl bg-card shadow-sm border border-border/50 hover:shadow-gold/20 hover:border-gold/30 transition-all duration-500">
                    <Icon className="text-gold mb-3" size={28} />
                    <h4 className="font-semibold text-foreground text-sm">{title}</h4>
                    <p className="text-muted-foreground text-xs mt-1">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
