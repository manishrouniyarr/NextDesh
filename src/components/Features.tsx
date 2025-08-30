import { Users, Search, Plane, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Users,
    title: "Verified Consultancies",
    description: "Connect with trusted educational consultancies with authentic student reviews"
  },
  {
    icon: Search,
    title: "Application Tracking",
    description: "Track your university applications in real-time with our intuitive dashboard"
  },
  {
    icon: Plane,
    title: "Travel Support",
    description: "Book flights through verified travel agencies and get pre-departure assistance"
  },
  {
    icon: MessageCircle,
    title: "AI Mentor Support",
    description: "24/7 guidance with our AI mentor for all your study abroad queries and motivation"
  }
];

export const Features = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-white relative overflow-hidden" id="features">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-50 rounded-full opacity-70"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-50 rounded-full opacity-70"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
            Everything You Need to Study Abroad
          </h2>
          <p className="text-lg text-gray-600">
            NextDesh provides all the tools and resources you need for your international education journey
          </p>
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.title}
              className="group p-8 rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-brand-blue/20 relative overflow-hidden"
              variants={item}
            >
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br from-brand-blue/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-gradient-to-tr from-brand-orange/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="w-14 h-14 bg-gradient-to-br from-brand-blue/10 to-transparent rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-brand-blue transform group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};