import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  pet: string;
  rating: number;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Fernanda S.",
    pet: "Thor (Golden Retriever)",
    rating: 5,
    text: "A equipe tratou o Thor como um rei! Voltou cheiroso e feliz. Recomendo demais!",
    avatar: "🐕",
  },
  {
    name: "Carlos M.",
    pet: "Luna (Poodle)",
    rating: 5,
    text: "Ambiente super limpo e a Luna adorou o banho. Já virou cliente fiel!",
    avatar: "🐩",
  },
  {
    name: "Ana Paula R.",
    pet: "Mel (Shih Tzu)",
    rating: 5,
    text: "Profissionais incríveis! A Mel tem medo de tosa mas saiu de lá tranquila. Nota 10!",
    avatar: "🐶",
  },
  {
    name: "Roberto L.",
    pet: "Bob (Labrador)",
    rating: 5,
    text: "O táxi dog é uma mão na roda! Buscaram e trouxeram o Bob com toda atenção.",
    avatar: "🦮",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="depoimentos" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-secondary/10 text-secondary font-heading font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            ⭐ Avaliações
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            O Que os Tutores Dizem
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow border border-border/50"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>

              <p className="font-body text-sm text-muted-foreground mb-5 leading-relaxed italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-lg">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-heading font-bold text-sm text-foreground">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.pet}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
