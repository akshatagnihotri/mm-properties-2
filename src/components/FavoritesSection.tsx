import { Heart, MapPin, Bed, Bath, Maximize, X } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const FavoritesSection = () => {
  const { favorites, removeFavorite } = useFavorites();
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="favorites" className="py-24 bg-card/30" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-12 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Saved</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
            Your <span className="text-gradient-gold">Favorites</span>
          </h2>
          <p className="text-muted-foreground mt-4">
            {favorites.length === 0
              ? "Tap the heart on any property to save it here."
              : `You have ${favorites.length} saved ${favorites.length === 1 ? "property" : "properties"}.`}
          </p>
        </div>

        {favorites.length === 0 ? (
          <div
            className={`max-w-md mx-auto text-center p-12 rounded-2xl border border-dashed border-gold/30 bg-card/50 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            <Heart size={48} className="text-gold mx-auto mb-4" strokeWidth={1.5} />
            <p className="text-muted-foreground">
              Browse our properties above and click the heart icon to add them to your wishlist.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favorites.map((p, i) => (
              <div
                key={p.id}
                className={`perspective-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="card-3d group rounded-2xl overflow-hidden bg-card shadow-lg border border-border/50 hover:shadow-luxury hover:border-gold/30 transition-all duration-500">
                  <div className="relative overflow-hidden h-56">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 to-transparent" />
                    <button
                      onClick={() => removeFavorite(p.id)}
                      aria-label={`Remove ${p.title} from favorites`}
                      className="absolute top-3 right-3 h-9 w-9 inline-flex items-center justify-center rounded-full bg-navy-dark/80 backdrop-blur-sm text-gold border border-gold/30 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors"
                    >
                      <X size={16} />
                    </button>
                    <span className="absolute bottom-3 left-3 px-3 py-1 bg-gradient-gold text-navy-dark text-xs font-bold rounded-full shadow-gold">
                      {p.price}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-display font-bold text-foreground">{p.title}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                      <MapPin size={14} className="text-gold" />
                      {p.location}
                    </div>
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/50 text-muted-foreground text-xs">
                      <span className="flex items-center gap-1"><Bed size={14} className="text-gold" />{p.beds}</span>
                      <span className="flex items-center gap-1"><Bath size={14} className="text-gold" />{p.baths}</span>
                      <span className="flex items-center gap-1"><Maximize size={14} className="text-gold" />{p.sqft}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FavoritesSection;