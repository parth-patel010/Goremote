import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Vision2Submit helped us raise $2M in Series A funding within 3 months. The platform connected us with exactly the right investors who understood our vision.",
    name: "Alex Chen",
    title: "CEO, GreenTech Solutions",
    category: "Entrepreneur",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    quote: "As an investor, Vision2Submit gives me access to high-quality, pre-vetted startups. I've made 8 successful investments through the platform this year alone.",
    name: "Sarah Williams",
    title: "Managing Partner, Future Ventures",
    category: "Investor",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b436?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
    gradient: "from-purple-500 to-pink-600"
  },
  {
    quote: "The admin approval process ensures quality. Every project I see has real potential. It's like having a personal curator for investment opportunities.",
    name: "Robert Martinez",
    title: "Angel Investor & Former CTO",
    category: "Investor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
    gradient: "from-blue-500 to-cyan-600"
  },
  {
    quote: "From pitch to funding in 6 weeks! The direct communication tools made it easy to build relationships with investors before our first meeting.",
    name: "Maya Patel",
    title: "Founder, HealthTech AI",
    category: "Entrepreneur",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
    gradient: "from-orange-500 to-red-600"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
          >
            Success Stories from Our <span className="gradient-text">Community</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Hear from entrepreneurs who secured funding and investors who found their next big opportunity through Vision2Submit.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-none relative overflow-hidden group">
                <CardContent className="p-8 relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${testimonial.gradient}`}>
                      {testimonial.category}
                    </span>
                  </div>
                  
                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-slate-300" />
                    <p className="text-slate-700 leading-relaxed pl-6 italic">
                      {testimonial.quote}
                    </p>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="relative">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name} 
                        className="w-14 h-14 rounded-full mr-4 object-cover border-2 border-white shadow-lg" 
                      />
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${testimonial.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-300`}></div>
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800 text-lg">{testimonial.name}</div>
                      <div className="text-slate-600 text-sm">{testimonial.title}</div>
                    </div>
                  </div>
                </CardContent>
                
                {/* Hover gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* Call to action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-lg text-slate-600 mb-6">Ready to write your own success story?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-3 rounded-xl font-semibold transition-all duration-200">
              Submit Your Project
            </button>
            <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-200">
              Join as Investor
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
