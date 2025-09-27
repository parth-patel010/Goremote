import { Button } from "@/components/ui/button";
import { Rocket, TrendingUp, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="pt-16 min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-800 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-16 w-96 h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/5 rounded-full blur-2xl animate-float"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 text-white text-sm font-medium backdrop-blur-sm border border-white/20">
                <Rocket className="mr-2 h-4 w-4" />
                Connect • Fund • Grow
              </span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Turn Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Vision</span> <br />
              Into Reality
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl text-white/90 mb-8 max-w-2xl leading-relaxed"
            >
              The premier platform connecting innovative entrepreneurs with forward-thinking investors. Submit your project, get admin approval, and secure funding from verified investors.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Button 
                onClick={() => window.location.href = '/signup'}
                size="lg"
                className="bg-white text-blue-600 hover:bg-white/90 px-8 py-4 text-lg font-semibold transition-all duration-200 transform hover:scale-105 shadow-xl group"
              >
                Submit Your Project
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={scrollToHowItWorks}
                variant="outline"
                size="lg"
                className="border-2 border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold transition-all duration-200 transform hover:scale-105 bg-transparent backdrop-blur-sm"
              >
                How It Works
              </Button>
            </motion.div>
            
            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-3 gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">500+</div>
                <div className="text-white/70 text-sm">Projects Funded</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">$50M+</div>
                <div className="text-white/70 text-sm">Capital Raised</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-1">1000+</div>
                <div className="text-white/70 text-sm">Active Investors</div>
              </div>
            </motion.div>
          </div>
          
          {/* Right Column - Visual */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-lg">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">
                      Approved
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">AI-Powered EdTech Platform</h3>
                    <p className="text-white/70 text-sm mb-4">Revolutionizing online education with personalized learning experiences</p>
                    <div className="flex items-center text-white/60 text-sm">
                      <Users className="h-4 w-4 mr-2" />
                      <span>12 investors interested</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Funding Goal</span>
                      <span className="text-white font-medium">$500K</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full w-3/4"></div>
                    </div>
                    <div className="text-right text-xs text-white/60">75% funded</div>
                  </div>
                </div>
              </div>
              
              {/* Floating cards */}
              <div className="absolute -top-8 -right-8 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 animate-float">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mb-2">
                  <span className="text-white text-sm font-bold">$</span>
                </div>
                <div className="text-white text-xs font-medium">Investment Match</div>
              </div>
              
              <div className="absolute -bottom-6 -left-8 bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20 animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                  <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                  <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                </div>
                <div className="text-white text-xs font-medium">Active Meetings</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
