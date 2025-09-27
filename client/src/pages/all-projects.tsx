import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard,
  FolderOpen,
  Heart,
  DollarSign,
  FileText,
  LogOut,
  Menu,
  X,
  Eye,
  MapPin,
  Users,
  Globe
} from "lucide-react";
import { useLocation } from "wouter";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, active: false, route: "/investor-dashboard" },
  { id: "all-projects", label: "All Projects", icon: FolderOpen, active: true, route: "/all-projects" },
  { id: "selected", label: "Your Selected Projects", icon: Heart, active: false, route: "/selected-projects" },
  { id: "funded", label: "Your Funded Projects", icon: DollarSign, active: false, route: "/funded-projects" },
  { id: "agreements", label: "Agreement and Conditions", icon: FileText, active: false, route: "/agreements" },
];

const projectsData = [
  {
    id: 1,
    title: "EcoTech Solutions",
    description: "Revolutionary waste management system using AI and IoT sensors to optimize waste collection routes and reduce environmental impact. Our platform helps cities reduce waste collection costs by 40% while improving sustainability...",
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    alreadyFunded: true,
    fundingAgency: "Green Future Ventures",
    fundedAmount: "₹15 Lakhs",
    fundRequired: "₹50 Lakhs",
    website: "www.ecotech-solutions.com",
    registrationType: "Private Limited Company",
    category: "Environment & Sustainability",
    teamSize: 8,
    pitchDeck: "ecotech_pitch.pdf"
  },
  {
    id: 2,
    title: "HealthAI Diagnostics",
    description: "AI-powered medical diagnostic platform that helps doctors identify diseases faster and more accurately using machine learning algorithms. Reducing diagnosis time by 60% and improving accuracy rates...",
    state: "Karnataka",
    district: "Bangalore Urban",
    city: "Bangalore",
    alreadyFunded: false,
    fundingAgency: null,
    fundedAmount: null,
    fundRequired: "₹80 Lakhs",
    website: null,
    registrationType: "Limited Liability Partnership",
    category: "Healthcare & Medical Technology",
    teamSize: 12,
    pitchDeck: "healthai_pitch.pdf"
  },
  {
    id: 3,
    title: "EduLearn Platform",
    description: "Interactive online learning platform for K-12 students with personalized learning paths, gamification, and real-time progress tracking. Making education accessible and engaging for students across India...",
    state: "Delhi",
    district: "New Delhi",
    city: "New Delhi",
    alreadyFunded: true,
    fundingAgency: "Education First Capital",
    fundedAmount: "₹25 Lakhs",
    fundRequired: "₹1.2 Crores",
    website: "www.edulearn.in",
    registrationType: "Private Limited Company",
    category: "Education Technology",
    teamSize: 15,
    pitchDeck: "edulearn_pitch.pdf"
  }
];

export default function AllProjects() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, navigate] = useLocation();

  const handleLogout = () => {
    navigate("/");
  };

  const handleSidebarNavigation = (route: string) => {
    navigate(route);
  };

  const viewProject = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  const truncateDescription = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navbar */}
      <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden mr-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-5 w-5" />
              </Button>
              <div className="flex-shrink-0">
                <span className="text-2xl font-bold gradient-text">Vision2Submit</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="/api/placeholder/32/32" alt="Alex" />
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    A
                  </AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Alex</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Investor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 transition-transform duration-300 ease-in-out`}>
          
          <div className="lg:hidden flex justify-end p-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="px-4 pb-4 space-y-2">
            {sidebarItems.map((item) => (
              <Button
                key={item.id}
                variant={item.active ? "default" : "ghost"}
                className={`w-full justify-start space-x-3 h-11 ${
                  item.active 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                onClick={() => handleSidebarNavigation(item.route)}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </Button>
            ))}
            
            <div className="pt-6 border-t border-slate-200 dark:border-slate-700">
              <Button
                variant="ghost"
                className="w-full justify-start space-x-3 h-11 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
                <span className="text-sm font-medium">Logout</span>
              </Button>
            </div>
          </nav>
        </aside>

        {/* Mobile overlay */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 z-40 bg-black bg-opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="p-6 lg:p-8">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                All Projects
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Discover innovative startups seeking investment opportunities
              </p>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projectsData.map((project) => (
                <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-white dark:bg-slate-800 overflow-hidden">
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </CardTitle>
                      <Badge variant="secondary" className="ml-2 bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                        {project.category}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {truncateDescription(project.description)}
                    </p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                        <MapPin className="h-4 w-4 mr-2" />
                        {project.city}, {project.district}, {project.state}
                      </div>
                      
                      <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                        <Users className="h-4 w-4 mr-2" />
                        Team Size: {project.teamSize}
                      </div>
                      
                      {project.website && (
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Globe className="h-4 w-4 mr-2" />
                          <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                            {project.website}
                          </a>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-700">
                      <div className="text-sm">
                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                          Fund Required: {project.fundRequired}
                        </p>
                        {project.alreadyFunded && (
                          <p className="text-green-600 dark:text-green-400 text-xs">
                            Partially funded by {project.fundingAgency}
                          </p>
                        )}
                      </div>
                      
                      <Button 
                        size="sm" 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                        onClick={() => viewProject(project.id)}
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        View Project
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}