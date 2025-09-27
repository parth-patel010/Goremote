import { useState } from "react";
import { useRoute } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  FolderOpen,
  Heart,
  DollarSign,
  FileText,
  LogOut,
  Menu,
  X,
  ArrowLeft,
  MapPin,
  Users,
  Globe,
  Building2,
  FileDown,
  CheckCircle,
  XCircle,
  Star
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
    description: "Revolutionary waste management system using AI and IoT sensors to optimize waste collection routes and reduce environmental impact. Our platform helps cities reduce waste collection costs by 40% while improving sustainability. We use machine learning algorithms to predict waste generation patterns and optimize collection schedules, reducing fuel consumption and operational costs. Our smart bins are equipped with sensors that monitor fill levels and send real-time data to our central platform.",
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
    description: "AI-powered medical diagnostic platform that helps doctors identify diseases faster and more accurately using machine learning algorithms. Reducing diagnosis time by 60% and improving accuracy rates. Our platform analyzes medical images, lab reports, and patient symptoms to provide comprehensive diagnostic insights. We have partnerships with leading hospitals and medical institutions across India to validate our AI models and ensure clinical accuracy.",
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
    description: "Interactive online learning platform for K-12 students with personalized learning paths, gamification, and real-time progress tracking. Making education accessible and engaging for students across India. Our platform uses adaptive learning technology to customize content based on individual student performance and learning style. We provide comprehensive analytics for teachers and parents to track student progress and identify areas for improvement.",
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

export default function ProjectDetail() {
  const [, params] = useRoute("/project/:id");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, navigate] = useLocation();

  const projectId = parseInt(params?.id || "1");
  const project = projectsData.find(p => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/all-projects")}>Back to All Projects</Button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    navigate("/");
  };

  const handleSidebarNavigation = (route: string) => {
    navigate(route);
  };

  const handleSelectProject = () => {
    // Add project selection logic here
    console.log("Project selected:", project.id);
    // You could show a toast or redirect to selected projects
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
            {/* Header with Back Button */}
            <div className="mb-8">
              <Button 
                variant="ghost" 
                className="mb-4"
                onClick={() => navigate("/all-projects")}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to All Projects
              </Button>
              
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {project.title}
                  </h1>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                      {project.category}
                    </Badge>
                    <div className="flex items-center text-slate-500 dark:text-slate-400">
                      <MapPin className="h-4 w-4 mr-1" />
                      {project.city}, {project.state}
                    </div>
                  </div>
                </div>
                
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                  onClick={handleSelectProject}
                >
                  <Star className="h-5 w-5 mr-2" />
                  Select Project
                </Button>
              </div>
            </div>

            {/* Project Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Description */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold">Project Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {project.description}
                    </p>
                  </CardContent>
                </Card>

                {/* Location Details */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      Location Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">State</p>
                        <p className="text-slate-900 dark:text-slate-100">{project.state}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">District</p>
                        <p className="text-slate-900 dark:text-slate-100">{project.district}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">City</p>
                        <p className="text-slate-900 dark:text-slate-100">{project.city}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Funding Status */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold flex items-center">
                      <DollarSign className="h-5 w-5 mr-2" />
                      Funding Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        {project.alreadyFunded ? (
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500 mr-2" />
                        )}
                        <span className="font-medium">
                          {project.alreadyFunded ? 'Partially Funded' : 'Not Yet Funded'}
                        </span>
                      </div>
                    </div>
                    
                    {project.alreadyFunded && (
                      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                        <p className="text-sm font-medium text-green-700 dark:text-green-300">
                          Funded by: {project.fundingAgency}
                        </p>
                        <p className="text-sm text-green-600 dark:text-green-400">
                          Amount: {project.fundedAmount}
                        </p>
                      </div>
                    )}
                    
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                        Total Fund Required: {project.fundRequired}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                {/* Quick Info */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold">Quick Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Website</p>
                      {project.website ? (
                        <a 
                          href={`https://${project.website}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 flex items-center"
                        >
                          <Globe className="h-4 w-4 mr-1" />
                          {project.website}
                        </a>
                      ) : (
                        <p className="text-slate-500 dark:text-slate-400">No website</p>
                      )}
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Startup Registration</p>
                      <p className="text-slate-900 dark:text-slate-100">{project.registrationType}</p>
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Category</p>
                      <p className="text-slate-900 dark:text-slate-100">{project.category}</p>
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Team Size</p>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1 text-slate-500" />
                        <p className="text-slate-900 dark:text-slate-100">{project.teamSize} members</p>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Pitch Deck</p>
                      <Button variant="outline" size="sm" className="w-full">
                        <FileDown className="h-4 w-4 mr-2" />
                        Download {project.pitchDeck}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Card */}
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
                  <CardContent className="p-6 text-center">
                    <Building2 className="h-12 w-12 mx-auto mb-4 text-blue-500" />
                    <h3 className="text-lg font-semibold mb-2 text-slate-900 dark:text-slate-100">
                      Interested in this project?
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                      Select this project to add it to your portfolio and start the investment process.
                    </p>
                    <Button 
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                      onClick={handleSelectProject}
                    >
                      <Star className="h-4 w-4 mr-2" />
                      Select This Project
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}