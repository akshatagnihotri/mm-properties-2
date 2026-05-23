import property1 from "@/assets/property1.jpg";
import property2 from "@/assets/property2.jpg";
import property3 from "@/assets/property3.jpg";
import { MapPin, Bed, Bath, Maximize, Heart, Loader2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useEffect, useState } from "react";
import { useFavorites } from "@/context/FavoritesContext";
import { supabase } from "@/integrations/supabase/client";

type PropertyType = "all" | "residential" | "commercial" | "luxury";

type Property = {
  id: string;
  img: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  price: string;
  type: Exclude<PropertyType, "all">;
};

const fallbackImages = [property1, property2, property3];
const resolveImage = (url: string, idx: number): string => {
  if (url.includes("property1")) return property1;
  if (url.includes("property2")) return property2;
  if (url.includes("property3")) return property3;
  if (url.startsWith("http")) return url;
  return fallbackImages[idx % fallbackImages.length];
};

const filters: { label: string; value: PropertyType }[] = [
  { label: "All", value: "all" },
  { label: "Residential", value: "residential" },
  { label: "Commercial", value: "commercial" },
  { label: "Luxury", value: "luxury" },
];

const PropertiesSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [activeFilter, setActiveFilter] = useState<PropertyType>("all");
  const { isFavorite, toggleFavorite } = useFavorites();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .order("created_at", { ascending: true });
      if (!mounted) return;
      if (error) {
        console.error("Failed to load properties", error);
        setLoading(false);
        return;
      }
      const mapped: Property[] = (data ?? []).map((row, i) => ({
        id: row.id,
        img: resolveImage(row.image_url, i),
        title: row.title,
        location: row.location,
        beds: row.beds,
        baths: row.baths,
        sqft: row.sqft,
        price: row.price,
        type: row.type,
      }));
      setProperties(mapped);
      setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const visibleProperties =
    activeFilter === "all" ? properties : properties.filter((p) => p.type === activeFilter);

  return (
    <section id="properties" className="py-24 bg-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Featured</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
            Premium <span className="text-gradient-gold">Properties</span>
          </h2>
        </div>

        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {filters.map((f) => {
            const active = activeFilter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 border ${
                  active
                    ? "bg-gradient-gold text-navy-dark border-transparent shadow-gold scale-105"
                    : "bg-card text-muted-foreground border-border/50 hover:border-gold/50 hover:text-gold"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {loading && (
          <div className="flex justify-center py-16">
            <Loader2 className="text-gold animate-spin" size={36} />
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProperties.map((property, i) => {
            const { id, img, title, location, beds, baths, sqft, price, type } = property;
            const favorited = isFavorite(id);
            return (
            <div
              key={id}
              className={`perspective-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <div className="card-3d group rounded-2xl overflow-hidden bg-card shadow-lg border border-border/50 hover:shadow-luxury hover:border-gold/30 transition-all duration-500">
                <div className="relative overflow-hidden h-64">
                  <img
                    src={img}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-navy-dark/80 backdrop-blur-sm text-gold text-xs font-semibold uppercase tracking-wider rounded-full border border-gold/30">
                    {type}
                  </span>
                  <span className="absolute top-4 right-4 px-4 py-1.5 bg-gradient-gold text-navy-dark text-sm font-bold rounded-full shadow-gold">
                    {price}
                  </span>
                  <button
                    onClick={() => toggleFavorite({ id, img, title, location, beds, baths, sqft, price, type })}
                    aria-label={favorited ? `Remove ${title} from favorites` : `Save ${title} to favorites`}
                    aria-pressed={favorited}
                    className={`absolute bottom-4 right-4 h-11 w-11 inline-flex items-center justify-center rounded-full backdrop-blur-md border transition-all duration-300 hover:scale-110 ${
                      favorited
                        ? "bg-gradient-gold text-navy-dark border-transparent shadow-gold"
                        : "bg-navy-dark/70 text-primary-foreground border-gold/30 hover:text-gold"
                    }`}
                  >
                    <Heart size={18} fill={favorited ? "currentColor" : "none"} strokeWidth={2} />
                  </button>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-foreground">{title}</h3>
                  <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                    <MapPin size={14} className="text-gold" />
                    {location}
                  </div>
                  <div className="flex items-center gap-5 mt-4 pt-4 border-t border-border/50 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1"><Bed size={16} className="text-gold" />{beds}</span>
                    <span className="flex items-center gap-1"><Bath size={16} className="text-gold" />{baths}</span>
                    <span className="flex items-center gap-1"><Maximize size={16} className="text-gold" />{sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {visibleProperties.length === 0 && (
          <p className="text-center text-muted-foreground mt-12">No properties found in this category.</p>
        )}
      </div>
    </section>
  );
};

export default PropertiesSection;
