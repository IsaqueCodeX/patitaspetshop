import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-dog.jpg";

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá! Gostaria de agendar um horário.";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center paw-pattern overflow-hidden pt-20">
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-primary/10 blob-shape animate-float pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-72 h-72 bg-secondary/10 blob-shape-2 animate-float pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
            className="text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-block bg-secondary/15 text-secondary font-heading font-bold text-sm px-4 py-1.5 rounded-full mb-6"
            >
              🐾 Pet Shop & Grooming
            </motion.span>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              O Carinho Que Seu{" "}
              <span className="text-gradient-primary">Melhor Amigo</span>{" "}
              Merece.
            </h1>

            <p className="font-body text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Banho, tosa, veterinário e hotelzinho com profissionais apaixonados por animais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading font-bold text-lg rounded-full px-8 py-6 gap-2 shadow-warm"
                >
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <Calendar className="h-5 w-5" />
                    Agendar Horário
                  </a>
                </Button>
              </motion.div>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="font-heading font-bold text-lg rounded-full px-8 py-6 border-2 border-border hover:bg-muted"
              >
                <a href="#servicos">Nossos Serviços</a>
              </Button>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blob-shape scale-110 -z-10" />
              <img
                src={heroImg}
                alt="Cachorro feliz com bandana laranja no pet shop"
                className="w-full max-w-md lg:max-w-lg blob-shape object-cover aspect-square"
                loading="eager"
                width="512"
                height="512"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-lg p-4 flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-2xl">
                🐶
              </div>
              <div>
                <p className="font-heading font-bold text-sm text-foreground">+2.000 pets</p>
                <p className="font-body text-xs text-muted-foreground">atendidos com amor</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
