import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useUserRole } from "@/hooks/useUserRole";
import { toast } from "sonner";
import { Loader2, Trash2, Plus, ArrowLeft, Copy, Upload, X } from "lucide-react";

type PropertyRow = {
  id: string;
  title: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
  type: "residential" | "commercial" | "luxury";
  image_url: string;
  created_at: string;
};

const emptyForm = {
  title: "",
  location: "",
  price: "",
  beds: 0,
  baths: 0,
  sqft: "",
  type: "residential" as PropertyRow["type"],
  image_url: "",
};

const Admin = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { isAdmin, loading: roleLoading } = useUserRole();
  const [properties, setProperties] = useState<PropertyRow[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth", { replace: true });
  }, [user, authLoading, navigate]);

  const loadProperties = async () => {
    setLoadingList(true);
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) toast.error("Failed to load properties");
    else setProperties((data ?? []) as PropertyRow[]);
    setLoadingList(false);
  };

  useEffect(() => {
    if (isAdmin) loadProperties();
  }, [isAdmin]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${user?.id}/${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("property-images")
      .upload(path, file, { cacheControl: "3600", upsert: false });
    if (upErr) {
      setUploading(false);
      toast.error(upErr.message);
      return;
    }
    const { data } = supabase.storage.from("property-images").getPublicUrl(path);
    setForm((f) => ({ ...f, image_url: data.publicUrl }));
    setUploading(false);
    toast.success("Image uploaded");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.location || !form.price || !form.image_url || !form.sqft) {
      toast.error("Please fill all required fields");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("properties").insert([form]);
    setSubmitting(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Property listed successfully");
    setForm(emptyForm);
    loadProperties();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this property?")) return;
    const { error } = await supabase.from("properties").delete().eq("id", id);
    if (error) toast.error(error.message);
    else {
      toast.success("Deleted");
      setProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-navy">
        <Loader2 className="text-gold animate-spin" size={36} />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-navy p-6">
        <div className="max-w-md w-full bg-card border border-gold/30 rounded-2xl p-8 text-center space-y-4 shadow-luxury">
          <h1 className="text-2xl font-display font-bold text-gradient-gold">Admin Access Required</h1>
          <p className="text-muted-foreground text-sm">
            Aapka account abhi admin nahi hai. Properties list karne ke liye admin role chahiye.
          </p>
          <div className="bg-navy-dark/50 border border-gold/20 rounded-lg p-3 text-left">
            <p className="text-xs text-muted-foreground mb-1">Apna User ID:</p>
            <div className="flex items-center gap-2">
              <code className="text-xs text-gold break-all flex-1">{user?.id}</code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(user?.id ?? "");
                  toast.success("Copied");
                }}
                className="text-gold hover:text-gold-light"
              >
                <Copy size={14} />
              </button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Ye ID copy karke Lovable se boliye "Make me admin" — main aapko admin bana dunga.
          </p>
          <Link to="/" className="inline-flex items-center gap-2 text-gold hover:underline text-sm">
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-navy py-10 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-gradient-gold">
              Property Admin
            </h1>
            <p className="text-primary-foreground/70 text-sm mt-1">
              List, manage aur delete karein apni properties
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm"
          >
            <ArrowLeft size={16} /> Home
          </Link>
        </div>

        {/* Add form */}
        <form
          onSubmit={handleSubmit}
          className="bg-card border border-gold/20 rounded-2xl p-6 shadow-luxury space-y-4 mb-10"
        >
          <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
            <Plus size={20} className="text-gold" /> Add New Property
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Title *" value={form.title} onChange={(v) => setForm({ ...form, title: v })} />
            <Field label="Location *" value={form.location} onChange={(v) => setForm({ ...form, location: v })} />
            <Field label="Price * (e.g. ₹2.5 Cr)" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
            <Field label="Sqft *" value={form.sqft} onChange={(v) => setForm({ ...form, sqft: v })} />
            <Field
              label="Beds"
              type="number"
              value={String(form.beds)}
              onChange={(v) => setForm({ ...form, beds: Number(v) || 0 })}
            />
            <Field
              label="Baths"
              type="number"
              value={String(form.baths)}
              onChange={(v) => setForm({ ...form, baths: Number(v) || 0 })}
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Type</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value as PropertyRow["type"] })}
                className="bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:border-gold outline-none"
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5 md:col-span-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">
                Property Image *
              </label>
              {form.image_url ? (
                <div className="relative inline-block w-fit">
                  <img
                    src={form.image_url}
                    alt="preview"
                    className="w-40 h-28 rounded-lg object-cover border border-gold/30"
                  />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image_url: "" })}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow"
                    aria-label="Remove"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-3 bg-background border-2 border-dashed border-gold/40 hover:border-gold rounded-lg text-foreground transition-colors w-fit">
                  {uploading ? (
                    <Loader2 className="animate-spin text-gold" size={18} />
                  ) : (
                    <Upload className="text-gold" size={18} />
                  )}
                  <span className="text-sm">
                    {uploading ? "Uploading..." : "Upload Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={handleImageUpload}
                  />
                </label>
              )}
            </div>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-gold text-navy-dark font-semibold rounded-full shadow-gold hover:scale-105 transition-transform disabled:opacity-50"
          >
            {submitting ? <Loader2 className="animate-spin" size={16} /> : <Plus size={16} />}
            List Property
          </button>
        </form>

        {/* List */}
        <div className="bg-card border border-gold/20 rounded-2xl p-6 shadow-luxury">
          <h2 className="text-xl font-display font-bold text-foreground mb-4">
            Listed Properties ({properties.length})
          </h2>
          {loadingList ? (
            <div className="flex justify-center py-10">
              <Loader2 className="text-gold animate-spin" size={28} />
            </div>
          ) : properties.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">No properties yet.</p>
          ) : (
            <div className="space-y-3">
              {properties.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-4 p-3 rounded-lg border border-border/50 hover:border-gold/40 transition-colors"
                >
                  <img
                    src={p.image_url}
                    alt={p.title}
                    className="w-16 h-16 rounded-lg object-cover border border-gold/20"
                    onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground truncate">{p.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {p.location} · {p.type} · {p.price}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-400 hover:text-red-300 p-2 rounded-lg hover:bg-red-500/10"
                    aria-label="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Field = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs uppercase tracking-wider text-muted-foreground">{label}</label>
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="bg-background border border-border rounded-lg px-3 py-2.5 text-foreground focus:border-gold outline-none"
    />
  </div>
);

export default Admin;