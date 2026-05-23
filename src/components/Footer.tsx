import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-navy-dark py-12 border-t border-gold/10">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img src={logo} alt="MM Property's" className="w-10 h-10 rounded-full" loading="lazy" width={40} height={40} />
          <span className="text-gradient-gold font-display font-bold">MM Property's Real Estate</span>
        </div>
        <p className="text-primary-foreground/40 text-sm">
          © {new Date().getFullYear()} MM Property's Real Estate. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
