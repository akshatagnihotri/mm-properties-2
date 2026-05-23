import { Phone, Mail, MapPin, Send, Loader2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      message: parsed.data.message,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Could not send message. Please try again.");
      return;
    }
    toast.success("Thanks! We'll be in touch soon.");
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 bg-gradient-navy relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative">
        <div className={`text-center mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mt-3">
            Contact <span className="text-gradient-gold">Us</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <div className={isVisible ? "animate-slide-in-left" : "opacity-0"}>
            <h3 className="text-2xl font-display font-bold text-primary-foreground mb-6">Let's Discuss Your Property Goals</h3>
            <p className="text-primary-foreground/60 mb-8 leading-relaxed">
              Whether you're buying, selling, or investing, our expert consultants are here to guide you every step of the way.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "+91 83191 88970" },
                { icon: Mail, label: "info@mmpropertys.com" },
                { icon: MapPin, label: "Bhopal, Madhya Pradesh, India" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon className="text-navy-dark" size={20} />
                  </div>
                  <span className="text-primary-foreground/80">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className={isVisible ? "animate-fade-in-up" : "opacity-0"} style={{ animationDelay: "0.3s" }}>
            <form onSubmit={handleSubmit} className="card-3d p-8 rounded-2xl bg-navy-dark/50 backdrop-blur border border-gold/10 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={form.name}
                onChange={update("name")}
                className="w-full px-5 py-3.5 rounded-xl bg-navy-dark/50 border border-gold/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-gold/60 focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={form.email}
                onChange={update("email")}
                className="w-full px-5 py-3.5 rounded-xl bg-navy-dark/50 border border-gold/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-gold/60 focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={update("phone")}
                className="w-full px-5 py-3.5 rounded-xl bg-navy-dark/50 border border-gold/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-gold/60 focus:outline-none transition-colors"
              />
              <textarea
                placeholder="Tell us about your property requirements..."
                rows={4}
                value={form.message}
                onChange={update("message")}
                className="w-full px-5 py-3.5 rounded-xl bg-navy-dark/50 border border-gold/20 text-primary-foreground placeholder:text-primary-foreground/30 focus:border-gold/60 focus:outline-none transition-colors resize-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-gold text-navy-dark font-bold text-sm rounded-xl shadow-gold hover:scale-[1.02] hover:shadow-lg transition-all duration-300 uppercase tracking-widest"
              >
                {submitting ? <Loader2 className="animate-spin" size={18} /> : submitted ? "Message Sent! ✓" : (
                  <>Send Message <Send size={16} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
