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
  Globe,
  TrendingUp,
  Calendar,
  CheckCircle
} from "lucide-react";
import { useLocation } from "wouter";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, active: false, route: "/investor-dashboard" },
  { id: "all-projects", label: "All Projects", icon: FolderOpen, active: false, route: "/all-projects" },
  { id: "selected", label: "Your Selected Projects", icon: Heart, active: false, route: "/selected-projects" },
  { id: "funded", label: "Your Funded Projects", icon: DollarSign, active: true, route: "/funded-projects" },
  { id: "agreements", label: "Agreement and Conditions", icon: FileText, active: false, route: "/agreements" },
];

const fundedProjectsData = [
  {
    id: 1,
    title: "EcoTech Solutions",
    description: "Revolutionary waste management system using AI and IoT sensors to optimize waste collection routes and reduce environmental impact...",
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    fundedAmount: "₹35 Lakhs",
    fundingDate: "2024-11-15",
    ownershipPercentage: 12,
    totalValuation: "₹2.9 Crores",
    website: "www.ecotech-solutions.com",
    registrationType: "Private Limited Company",
    category: "Environment & Sustainability",
    teamSize: 8,
    currentStatus: "Growing",
    monthlyReturns: "₹2.8 Lakhs"
  },
  {
    id: 2,
    title: "EduLearn Platform", 
    description: "Interactive online learning platform for K-12 students with personalized learning paths, gamification, and real-time progress tracking...",
    state: "Delhi",
    district: "New Delhi", 
    city: "New Delhi",
    fundedAmount: "₹50 Lakhs",
    fundingDate: "2024-10-20",
    ownershipPercentage: 15,
    totalValuation: "₹3.3 Crores",
    website: "www.edulearn.in",
    registrationType: "Private Limited Company",
    category: "Education Technology",
    teamSize: 15,
    currentStatus: "Expanding",
    monthlyReturns: "₹4.2 Lakhs"
  },
  {
    id: 3,
    title: "AgriTech Innovations",
    description: "Smart farming solutions using IoT sensors and AI analytics to help farmers optimize crop yield and reduce resource consumption...",
    state: "Punjab",
    district: "Ludhiana",
    city: "Ludhiana", 
    fundedAmount: "₹25 Lakhs",
    fundingDate: "2024-09-10",
    ownershipPercentage: 8,
    totalValuation: "₹3.1 Crores",
    website: "www.agritech-innovations.com",
    registrationType: "Private Limited Company",
    category: "Agriculture Technology",
    teamSize: 12,
    currentStatus: "Stable",
    monthlyReturns: "₹1.9 Lakhs"
  }
];

export default function FundedProjects() {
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Growing":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Expanding": 
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Stable":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const totalInvestment = fundedProjectsData.reduce((sum, project) => {
    return sum + parseFloat(project.fundedAmount.replace('₹', '').replace(' Lakhs', ''));
  }, 0);

  const totalReturns = fundedProjectsData.reduce((sum, project) => {
    return sum + parseFloat(project.monthlyReturns.replace('₹', '').replace(' Lakhs', ''));
  }, 0);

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center">
                <DollarSign className="h-8 w-8 mr-3 text-green-500" />
                Your Funded Projects
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Projects you've invested in and their current performance
              </p>
            </div>

            {/* Stats Banner */}
            <div className="mb-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold">{fundedProjectsData.length}</p>
                  <p className="text-green-100">Funded Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">₹{totalInvestment}L</p>
                  <p className="text-green-100">Total Investment</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">₹{totalReturns.toFixed(1)}L</p>
                  <p className="text-green-100">Monthly Returns</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">18.2%</p>
                  <p className="text-green-100">Avg. ROI</p>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {fundedProjectsData.map((project) => (
                <Card key={project.id} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-slate-800 overflow-hidden relative">
                  {/* Funded Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Funded
                    </Badge>
                  </div>

                  <CardHeader className="pb-4 pr-20">
                    <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-green-600 transition-colors">
                      {project.title}
                    </CardTitle>
                    <Badge variant="secondary" className="w-fit bg-green-50 text-green-700 dark:bg-green-900 dark:text-green-300">
                      {project.category}
                    </Badge>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {truncateDescription(project.description)}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <MapPin className="h-4 w-4 mr-2 text-green-500" />
                          {project.city}, {project.state}
                        </div>
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Users className="h-4 w-4 mr-2 text-green-500" />
                          {project.teamSize} members
                        </div>
                      </div>

                      <div className="space-y-3">
                        {project.website && (
                          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                            <Globe className="h-4 w-4 mr-2 text-green-500" />
                            <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition-colors truncate">
                              Website
                            </a>
                          </div>
                        )}
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Calendar className="h-4 w-4 mr-2 text-green-500" />
                          Funded on {new Date(project.fundingDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    {/* Investment Details */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 p-4 rounded-xl space-y-3">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Your Investment</p>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{project.fundedAmount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Ownership</p>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{project.ownershipPercentage}%</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Monthly Returns</p>
                          <p className="font-semibold text-green-600 dark:text-green-400 flex items-center">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            {project.monthlyReturns}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Status</p>
                          <Badge variant="secondary" className={getStatusColor(project.currentStatus)}>
                            {project.currentStatus}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <Button 
                        variant="outline"
                        className="w-full hover:bg-amber-50 hover:border-amber-300"
                        onClick={() => viewProject(project.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Project Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {fundedProjectsData.length === 0 && (
              <div className="text-center py-12">
                <DollarSign className="h-16 w-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  No Funded Projects Yet
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Start by selecting projects and scheduling meetings with startups.
                </p>
                <Button 
                  onClick={() => navigate("/all-projects")}
                  className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                >
                  Browse Projects
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}