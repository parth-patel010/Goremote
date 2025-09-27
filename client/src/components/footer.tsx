import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <span className="text-2xl font-bold gradient-text">Vision2Submit</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Connecting innovative entrepreneurs with forward-thinking investors to turn visions into reality.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-colors duration-200">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Features</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Integrations</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">API Documentation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Pricing</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Security</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">About Us</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Careers</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Press</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Partners</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-6">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Help Center</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Documentation</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Community</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">System Status</a></li>
              <li><a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Support Tickets</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-slate-400 text-sm mb-4 md:mb-0">
              © 2024 TechFlow. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Terms of Service</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
