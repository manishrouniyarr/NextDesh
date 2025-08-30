import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-b from-white to-blue-50 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />
      
      {/* Animated shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-20 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -left-20 bottom-20 w-80 h-80 bg-orange-200/30 rounded-full blur-3xl animate-pulse" />
      </div>
      
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="text-left space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Study Abroad Simplified with{" "}
              <span className="text-brand-blue bg-clip-text bg-gradient-to-r from-brand-blue to-brand-blue-light">
                NextDesh
              </span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              One platform to plan, apply, track, and fly. We connect Nepali students 
              with verified consultancies, track applications, and provide AI-powered support.
            </p>
          </motion.div>
          
          <motion.div
            className="relative hidden md:block"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="aspect-square relative rounded-2xl bg-gradient-to-br from-white to-blue-50 shadow-2xl border border-white/40 p-6 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full bg-contain bg-center bg-no-repeat" 
                     style={{backgroundImage: `url('https://images.unsplash.com/photo-1498429089284-41f8cf3ffd39?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3')`}}>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-800 font-medium">Dream big, study global</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
