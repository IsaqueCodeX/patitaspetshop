import { PawPrint } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-card py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <PawPrint className="h-6 w-6 text-primary" />
            <span className="font-heading text-lg font-extrabold">
              Patitas <span className="text-primary">&</span> Co.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-card/60 hover:text-primary transition-colors font-body text-sm"
            >
              Instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-card/60 hover:text-primary transition-colors font-body text-sm"
            >
              Facebook
            </a>
            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="text-card/60 hover:text-primary transition-colors font-body text-sm"
            >
              WhatsApp
            </a>
          </div>

          <p className="font-body text-xs text-card/50">
            © 2026 Patitas & Co. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
