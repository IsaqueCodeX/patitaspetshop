import { motion } from "framer-motion";
import { Camera, Thermometer, Award } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const items: TrustItem[] = [
  {
    icon: Camera,
    title: "Monitoramento por Câmeras",
    description: "Acompanhe seu pet em tempo real pelo nosso app.",
  },
  {
    icon: Thermometer,
    title: "Ambiente Climatizado",
    description: "Temperatura ideal durante todo o ano para o conforto do seu pet.",
  },
  {
    icon: Award,
    title: "Profissionais Certificados",
    description: "Equipe treinada e apaixonada por cuidar de animais.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="sobre" className="section-padding bg-muted/40 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40C360 0 720 80 1080 40C1260 20 1440 40 1440 40V0H0V40Z"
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
            💛 Confiança
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Por Que Escolher a Gente?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, type: "spring", stiffness: 100 }}
              className="text-center group"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-5"
              >
                <item.icon className="h-9 w-9 text-primary" />
              </motion.div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2">{item.title}</h3>
              <p className="font-body text-sm text-muted-foreground max-w-xs mx-auto">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
