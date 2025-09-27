import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "User (Entrepreneur)",
    price: "Free",
    period: "",
    description: "Perfect for entrepreneurs looking to showcase their projects",
    features: [
      "Submit unlimited projects",
      "Project approval process",
      "Access to verified investors",
      "Direct messaging with investors",
      "Basic project analytics",
      "Video pitch uploads",
      "Standard support"
    ],
    buttonText: "Get Started Free",
    buttonVariant: "outline" as const,
    popular: true
  },
  {
    name: "Investor",
    price: "₹1,000",
    period: "one-time",
    description: "Comprehensive access for active investors",
    features: [
      "Browse all approved projects",
      "Advanced filtering & search",
      "Direct entrepreneur contact",
      "Investment tracking tools",
      "Due diligence support",
      "Portfolio management",
      "Early access to new projects",
      "Priority support"
    ],
    buttonText: "Join as Investor",
    buttonVariant: "default" as const,
    popular: false
  }
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-slate-800 mb-6"
          >
            Simple, <span className="gradient-text">Transparent</span> Pricing
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-slate-600 max-w-3xl mx-auto"
          >
            Choose the perfect plan for your journey. Whether you're an entrepreneur with a vision or an investor seeking opportunities.
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <Star className="h-4 w-4 mr-1 fill-current" />
                    Most Popular
                  </span>
                </div>
              )}
              
              <Card className={`bg-white hover:shadow-xl transition-all duration-300 border-none h-full ${
                plan.popular ? 'ring-2 ring-purple-500 transform scale-105' : ''
              }`}>
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">{plan.name}</h3>
                    <div className="flex items-baseline justify-center mb-4">
                      <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                      <span className="text-slate-600 ml-1">{plan.period}</span>
                    </div>
                    <p className="text-slate-600">{plan.description}</p>
                  </div>
                  
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={() => window.location.href = plan.name === 'User (Entrepreneur)' ? '/signup' : '/investor-login'}
                    variant={plan.buttonVariant}
                    className={`w-full py-6 text-lg font-semibold transition-all duration-200 ${
                      plan.popular 
                        ? 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transform hover:scale-105' 
                        : plan.buttonVariant === 'outline' 
                          ? 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                          : 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-105'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        {/* FAQ Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold text-slate-800 mb-8">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="text-left">
              <h4 className="font-semibold text-slate-800 mb-2">Can I change plans anytime?</h4>
              <p className="text-slate-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-slate-800 mb-2">Is there a success fee?</h4>
              <p className="text-slate-600">No hidden fees. We only charge the monthly subscription. Your success is our success.</p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-slate-800 mb-2">How does project approval work?</h4>
              <p className="text-slate-600">Our expert team reviews each project within 48 hours to ensure quality and market viability.</p>
            </div>
            <div className="text-left">
              <h4 className="font-semibold text-slate-800 mb-2">Can I cancel anytime?</h4>
              <p className="text-slate-600">Absolutely. Cancel your subscription anytime with no questions asked.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}