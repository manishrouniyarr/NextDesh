import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Browse through verified consultancies and explore destinations"
  },
  {
    number: "02",
    title: "Plan",
    description: "Track applications and prepare with our AI mentor support"
  },
  {
    number: "03",
    title: "Fly",
    description: "Book verified flights and start your journey abroad"
  }
];

export const HowItWorks = () => {
  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden" id="how-it-works">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16">
          <BookOpen className="w-12 h-12 text-brand-blue mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your journey to studying abroad made simple in three easy steps
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-brand-blue/20 via-brand-blue/40 to-brand-orange/60 transform -translate-y-1/2 rounded-full" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {steps.map((step, index) => (
                <motion.div 
                  key={step.number}
                  className="relative z-10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white shadow-lg rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white">
                      <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-blue to-brand-orange">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                    <p className="text-gray-600">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
