import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import WhatsAppIcon from "./WhatsAppIcon";

const WHATSAPP_PROMO_URL = "https://wa.me/5511999999999?text=Quero meu desconto de 10%25 no primeiro banho!";

const PromoBanner = () => {
  return (
    <section className="relative py-0 overflow-hidden">
      {/* Wavy top */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 30C240 60 480 0 720 30C960 60 1200 0 1440 30V0H0V30Z"
            fill="hsl(42 100% 98%)"
          />
        </svg>
      </div>

      <div className="bg-gradient-to-br from-primary via-primary to-[hsl(25,100%,60%)] py-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="inline-block text-5xl mb-6"
          >
            🎉
          </motion.span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-4">
            Primeira vez aqui?
          </h2>
          <p className="font-body text-lg text-primary-foreground/90 mb-8 max-w-lg mx-auto">
            Ganhe <strong className="text-primary-foreground">10% de desconto</strong> no primeiro banho! Fale com a gente pelo WhatsApp.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-card text-foreground hover:bg-card/90 font-heading font-bold text-lg rounded-full px-8 py-6 gap-2 shadow-lg"
            >
              <a href={WHATSAPP_PROMO_URL} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                Quero Meu Desconto!
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Wavy bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0V30Z"
            fill="hsl(42 100% 98%)"
          />
        </svg>
      </div>
    </section>
  );
};

export default PromoBanner;
