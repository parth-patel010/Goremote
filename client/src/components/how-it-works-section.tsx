import { Card, CardContent } from "@/components/ui/card";
import { Upload, CheckCircle, Users, Calendar, DollarSign, FileText } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
  {
    icon: Upload,
    title: "Submit Your Project",
    description: "Entrepreneurs upload their innovative project ideas, business plans, and pitch decks to our secure platform.",
    color: "bg-purple-100 text-purple-600",
    number: "01"
  },
  {
    icon: CheckCircle,
    title: "Admin Review & Approval",
    description: "Our expert team reviews each submission for quality, feasibility, and market potential before approval.",
    color: "bg-blue-100 text-blue-600",
    number: "02"
  },
  {
    icon: Users,
    title: "Investor Discovery",
    description: "Approved projects are showcased to our network of verified investors who browse and express interest.",
    color: "bg-green-100 text-green-600",
    number: "03"
  },
  {
    icon: Calendar,
    title: "Schedule Meetings",
    description: "Interested investors can schedule meetings directly with entrepreneurs to discuss investment opportunities.",
    color: "bg-yellow-100 text-yellow-600",
    number: "04"
  },
  {
    icon: DollarSign,
    title: "Secure Funding",
    description: "After successful meetings and due diligence, investors provide funding for promising projects.",
    color: "bg-orange-100 text-orange-600",
    number: "05"
  },
  {
    icon: FileText,
    title: "Legal Agreements",
    description: "Complete the process with professionally drafted agreements between entrepreneurs and investors.",
    color: "bg-pink-100 text-pink-600",
    number: "06"
  }
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
          >
            How <span className="gradient-text">Vision2Submit</span> Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            A streamlined process that connects innovative entrepreneurs with the right investors, from project submission to successful funding.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <Card className="bg-white hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border-none h-full">
                <CardContent className="p-8 relative">
                  {/* Step Number */}
                  <div className="absolute top-4 right-4 text-6xl font-bold text-slate-100 group-hover:text-slate-200 transition-colors">
                    {step.number}
                  </div>
                  
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 ${step.color} group-hover:scale-110`}>
                    <step.icon className="h-8 w-8" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-800 mb-4 relative z-10">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed relative z-10">{step.description}</p>
                  
                  {/* Connection Line for larger screens */}
                  {index < steps.length - 1 && index % 3 !== 2 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-purple-300 to-pink-300 transform -translate-y-1/2"></div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Turn Your Vision Into Reality?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of successful entrepreneurs who have secured funding through our platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.href = '/signup'}
                className="bg-white text-blue-600 hover:bg-white/90 px-8 py-4 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105"
              >
                Submit Your Project
              </button>
              <button 
                onClick={() => window.location.href = '/investor-login'}
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-200"
              >
                Browse as Investor
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}