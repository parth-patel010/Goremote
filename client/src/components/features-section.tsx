import { Card, CardContent } from "@/components/ui/card";
import { Shield, Search, MessageSquare, BarChart3, Zap, Globe } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Shield,
    title: "Verified Investors",
    description: "Connect with pre-vetted, accredited investors who are actively seeking innovative projects to fund.",
    color: "bg-purple-100 group-hover:bg-purple-200 text-purple-600"
  },
  {
    icon: Search,
    title: "Smart Matching",
    description: "Our AI-powered algorithm matches your project with investors based on industry, funding stage, and investment preferences.",
    color: "bg-blue-100 group-hover:bg-blue-200 text-blue-600"
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description: "Built-in messaging and video conferencing tools enable seamless communication between entrepreneurs and investors.",
    color: "bg-green-100 group-hover:bg-green-200 text-green-600"
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track your project's performance, investor interest, and funding progress with comprehensive analytics.",
    color: "bg-yellow-100 group-hover:bg-yellow-200 text-yellow-600"
  },
  {
    icon: Zap,
    title: "Fast Track Approval",
    description: "Expert admin review process ensures quality projects get approved quickly and showcased to the right investors.",
    color: "bg-orange-100 group-hover:bg-orange-200 text-orange-600"
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Access to a worldwide network of investors and entrepreneurs, breaking down geographical barriers to funding.",
    color: "bg-pink-100 group-hover:bg-pink-200 text-pink-600"
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
          >
            Powerful Features for <span className="gradient-text">Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Everything entrepreneurs and investors need to connect, collaborate, and create successful partnerships.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border-none relative overflow-hidden">
                <CardContent className="p-8 relative z-10">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${feature.color} group-hover:scale-110`}>
                    <feature.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                </CardContent>
                
                {/* Hover effect gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Additional CTA section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-slate-100 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              Ready to Experience These Features?
            </h3>
            <p className="text-slate-600 text-lg mb-8 max-w-2xl mx-auto">
              Join Vision2Submit today and discover how our platform can accelerate your journey from vision to reality.
            </p>
            <button 
              onClick={() => window.location.href = '/signup'}
              className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105"
            >
              Get Started Now
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
