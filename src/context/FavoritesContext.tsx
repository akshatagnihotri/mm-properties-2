import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";

export type FavoriteProperty = {
  id: string;
  img: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  sqft: string;
  price: string;
  type: "residential" | "commercial" | "luxury";
};

type FavoritesContextValue = {
  favorites: FavoriteProperty[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (property: FavoriteProperty) => Promise<void>;
  removeFavorite: (id: string) => Promise<void>;
  count: number;
};

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export const FavoritesProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteProperty[]>([]);

  const loadFavorites = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      return;
    }
    const { data, error } = await supabase
      .from("favorites")
      .select("property_id, properties(id, title, location, beds, baths, sqft, price, type, image_url)")
      .eq("user_id", user.id);

    if (error) {
      console.error("Failed to load favorites", error);
      return;
    }

    const mapped: FavoriteProperty[] = (data ?? [])
      .filter((row) => row.properties)
      .map((row) => ({
        id: row.properties!.id,
        img: row.properties!.image_url,
        title: row.properties!.title,
        location: row.properties!.location,
        beds: row.properties!.beds,
        baths: row.properties!.baths,
        sqft: row.properties!.sqft,
        price: row.properties!.price,
        type: row.properties!.type,
      }));
    setFavorites(mapped);
  }, [user]);

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  const isFavorite = (id: string) => favorites.some((f) => f.id === id);

  const toggleFavorite = async (property: FavoriteProperty) => {
    if (!user) {
      toast.error("Please sign in to save favorites", {
        action: { label: "Sign in", onClick: () => (window.location.href = "/auth") },
      });
      return;
    }
    const exists = favorites.some((f) => f.id === property.id);
    if (exists) {
      setFavorites((prev) => prev.filter((f) => f.id !== property.id));
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("property_id", property.id);
      if (error) {
        toast.error("Could not remove favorite");
        loadFavorites();
      }
    } else {
      setFavorites((prev) => [...prev, property]);
      const { error } = await supabase
        .from("favorites")
        .insert({ user_id: user.id, property_id: property.id });
      if (error) {
        toast.error("Could not save favorite");
        loadFavorites();
      }
    }
  };

  const removeFavorite = async (id: string) => {
    if (!user) return;
    setFavorites((prev) => prev.filter((f) => f.id !== id));
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", user.id)
      .eq("property_id", id);
    if (error) {
      toast.error("Could not remove favorite");
      loadFavorites();
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, isFavorite, toggleFavorite, removeFavorite, count: favorites.length }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
};