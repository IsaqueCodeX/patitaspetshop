import { motion } from "framer-motion";
import { Scissors, Stethoscope, Dog, Car } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  bg: string;
}

const services: Service[] = [
  {
    icon: Scissors,
    title: "Banho & Tosa",
    description: "Produtos hipoalergênicos e toalhas esterilizadas para o máximo conforto do seu pet.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Stethoscope,
    title: "Consultório Vet",
    description: "Check-ups completos e vacinas em dia com veterinários experientes.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Dog,
    title: "Day Care",
    description: "Diversão garantida enquanto você trabalha. Espaço seguro e monitorado.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Car,
    title: "Táxi Dog",
    description: "Buscamos e levamos seu pet com toda segurança e pontualidade.",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 15 } },
};

const ServicesSection = () => {
  return (
    <section id="servicos" className="section-padding bg-muted/40 relative overflow-hidden">
      {/* Wave separator */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V0H0V40Z"
            fill="hsl(42 100% 98%)"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primary/10 text-primary font-heading font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            ✨ Serviços
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Nossos Cuidados
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-md mx-auto">
            Tudo que seu pet precisa em um só lugar, com muito amor e carinho.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="bg-card rounded-3xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 border border-border/50 group cursor-default"
            >
              <div className={`w-14 h-14 ${service.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className={`h-7 w-7 ${service.color}`} />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">{service.title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
