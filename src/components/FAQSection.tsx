import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quanto custa o banho e tosa?",
    answer:
      "Os valores variam conforme o porte e a raça do pet. Para cães pequenos, o banho começa a partir de R$ 60 e a tosa a partir de R$ 80. Para cães médios e grandes, os valores são a partir de R$ 90 e R$ 120, respectivamente. Entre em contato pelo WhatsApp para um orçamento personalizado!",
  },
  {
    question: "Quanto tempo dura o banho e tosa?",
    answer:
      "O tempo médio é de 1h30 a 2h30, dependendo do porte, tipo de pelagem e serviço solicitado. Raças com pelagem mais densa, como Shih Tzu e Poodle, podem levar um pouco mais. Sempre avisamos quando seu pet está pronto!",
  },
  {
    question: "Vocês atendem todas as raças?",
    answer:
      "Sim! Atendemos cães e gatos de todas as raças e portes, desde filhotes até idosos. Nossa equipe é treinada para lidar com pets de diferentes temperamentos, incluindo os mais ansiosos.",
  },
  {
    question: "Preciso agendar ou aceitam encaixe?",
    answer:
      "Recomendamos sempre o agendamento pelo WhatsApp para garantir o melhor horário para você e seu pet. Porém, em dias de menor movimento, podemos aceitar encaixes. Fale com a gente!",
  },
  {
    question: "Quais produtos vocês utilizam?",
    answer:
      "Utilizamos apenas produtos hipoalergênicos de marcas premium, indicados para peles sensíveis. Também oferecemos opções de shampoos terapêuticos e hidratação profunda para pelagens especiais.",
  },
  {
    question: "O meu pet pode ficar no Day Care o dia todo?",
    answer:
      "Sim! Nosso Day Care funciona das 8h às 19h. Seu pet terá acesso a áreas de lazer, socialização com outros pets (quando seguro), alimentação e descanso supervisionado. Você pode trazer e buscar no horário que preferir.",
  },
  {
    question: "Como funciona o Táxi Dog?",
    answer:
      "Buscamos e levamos seu pet com segurança em veículos adaptados e climatizados. O serviço está disponível para regiões próximas ao nosso pet shop. Consulte a área de cobertura pelo WhatsApp.",
  },
  {
    question: "Vocês emitem nota fiscal?",
    answer:
      "Sim, emitimos nota fiscal para todos os serviços. Basta solicitar no momento do atendimento ou pelo WhatsApp.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="section-padding relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary font-heading font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            ❓ Dúvidas
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Perguntas Frequentes
          </h2>
          <p className="font-body text-muted-foreground mt-4 max-w-md mx-auto">
            Tudo que você precisa saber antes de trazer seu pet.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`faq-${idx}`}
                className="bg-card border border-border/50 rounded-2xl px-6 shadow-sm hover:shadow-md transition-shadow data-[state=open]:shadow-md"
              >
                <AccordionTrigger className="font-heading font-bold text-foreground text-left hover:no-underline py-5 gap-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
