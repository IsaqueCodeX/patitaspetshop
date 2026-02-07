import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import before1 from "@/assets/before-1.jpg";
import after1 from "@/assets/after-1.jpg";
import before2 from "@/assets/before-2.jpg";
import after2 from "@/assets/after-2.jpg";
import before3 from "@/assets/before-3.jpg";
import after3 from "@/assets/after-3.jpg";

interface GalleryItem {
  before: string;
  after: string;
  name: string;
}

const gallery: GalleryItem[] = [
  { before: before1, after: after1, name: "Luna" },
  { before: before2, after: after2, name: "Thor" },
  { before: before3, after: after3, name: "Mel" },
];

const GallerySection = () => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % gallery.length);
  const prev = () => setCurrent((prev) => (prev - 1 + gallery.length) % gallery.length);

  return (
    <section id="galeria" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-secondary/10 text-secondary font-heading font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            📸 Transformações
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Galeria da Fofura
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-md mx-auto">
            Veja o antes e depois dos nossos clientes mais fofos!
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`before-${current}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="relative"
              >
                <span className="absolute top-4 left-4 bg-foreground/80 text-card font-heading font-bold text-xs px-3 py-1 rounded-full z-10">
                  Antes
                </span>
                <img
                  src={gallery[current].before}
                  alt={`${gallery[current].name} antes da tosa`}
                  className="w-full aspect-square object-cover rounded-3xl shadow-md"
                  loading="lazy"
                  width="400"
                  height="400"
                />
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`after-${current}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ type: "spring", stiffness: 200, damping: 25, delay: 0.1 }}
                className="relative"
              >
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground font-heading font-bold text-xs px-3 py-1 rounded-full z-10">
                  Depois ✨
                </span>
                <img
                  src={gallery[current].after}
                  alt={`${gallery[current].name} depois da tosa`}
                  className="w-full aspect-square object-cover rounded-3xl shadow-md"
                  loading="lazy"
                  width="400"
                  height="400"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Name */}
          <p className="text-center font-heading font-bold text-lg text-foreground mt-6">
            {gallery[current].name} 🐾
          </p>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <div className="flex gap-2">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === current ? "bg-primary w-8" : "bg-border"
                    }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary/10 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
