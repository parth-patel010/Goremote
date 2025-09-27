import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="text-2xl font-bold gradient-text">Vision2Submit</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="text-slate-600 hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
              >
                Pricing
              </button>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              onClick={() => window.location.href = '/login'}
              variant="outline"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-4 py-2 text-sm font-medium"
            >
              Login
            </Button>
            <Button 
              onClick={() => window.location.href = '/signup'}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 text-sm font-medium transition-all duration-200 transform hover:scale-105"
            >
              Get Started
            </Button>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <button 
              onClick={() => scrollToSection('home')}
              className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-primary w-full text-left"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-primary w-full text-left"
            >
              How It Works
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-primary w-full text-left"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="block px-3 py-2 text-base font-medium text-slate-600 hover:text-primary w-full text-left"
            >
              Pricing
            </button>
            <div className="pt-4 pb-3 border-t border-slate-200">
              <Button 
                variant="outline"
                className="w-full mb-2 border-slate-300 text-slate-700"
              >
                Login
              </Button>
              <Button 
                onClick={() => scrollToSection('contact')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
