import { Home, Building2, Key, LineChart, Handshake, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  { icon: Home, title: "Residential Sales", desc: "Find your perfect home from our curated selection of premium residential properties." },
  { icon: Building2, title: "Commercial Leasing", desc: "Strategic commercial spaces for businesses of all sizes in prime locations." },
  { icon: Key, title: "Property Management", desc: "End-to-end management services ensuring your investment is always in top shape." },
  { icon: LineChart, title: "Investment Advisory", desc: "Data-driven investment guidance to maximize your real estate portfolio returns." },
  { icon: Handshake, title: "Legal Assistance", desc: "Complete legal support for seamless and transparent property transactions." },
  { icon: MapPin, title: "Site Visits", desc: "Personalized property tours with our expert consultants at your convenience." },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="services" className="py-24 bg-gradient-navy relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 border border-gold/30 rounded-full" />
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-gold/20 rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mt-3">
            What We <span className="text-gradient-gold">Offer</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className={`perspective-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="card-3d group p-8 rounded-2xl bg-navy-dark/50 backdrop-blur border border-gold/10 hover:border-gold/40 hover:shadow-gold transition-all duration-500 h-full">
                <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  <Icon className="text-navy-dark" size={26} />
                </div>
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-3">{title}</h3>
                <p className="text-primary-foreground/60 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
