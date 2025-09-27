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
  Download,
  MapPin,
  Users,
  Globe,
  Calendar,
  CheckCircle,
  Shield
} from "lucide-react";
import { useLocation } from "wouter";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, active: false, route: "/investor-dashboard" },
  { id: "all-projects", label: "All Projects", icon: FolderOpen, active: false, route: "/all-projects" },
  { id: "selected", label: "Your Selected Projects", icon: Heart, active: false, route: "/selected-projects" },
  { id: "funded", label: "Your Funded Projects", icon: DollarSign, active: false, route: "/funded-projects" },
  { id: "agreements", label: "Agreement and Conditions", icon: FileText, active: true, route: "/agreements" },
];

const agreementProjectsData = [
  {
    id: 1,
    title: "EcoTech Solutions",
    description: "Revolutionary waste management system using AI and IoT sensors to optimize waste collection routes and reduce environmental impact...",
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    fundedAmount: "₹35 Lakhs",
    agreementDate: "2024-11-15",
    ownershipPercentage: 12,
    website: "www.ecotech-solutions.com",
    registrationType: "Private Limited Company",
    category: "Environment & Sustainability",
    teamSize: 8,
    agreementStatus: "Signed",
    agreementType: "Investment Agreement",
    documents: [
      { name: "Investment_Agreement_EcoTech.pdf", type: "Investment Agreement" },
      { name: "Shareholder_Agreement_EcoTech.pdf", type: "Shareholder Agreement" },
      { name: "Due_Diligence_Report_EcoTech.pdf", type: "Due Diligence Report" }
    ]
  },
  {
    id: 2,
    title: "EduLearn Platform", 
    description: "Interactive online learning platform for K-12 students with personalized learning paths, gamification, and real-time progress tracking...",
    state: "Delhi",
    district: "New Delhi", 
    city: "New Delhi",
    fundedAmount: "₹50 Lakhs",
    agreementDate: "2024-10-20",
    ownershipPercentage: 15,
    website: "www.edulearn.in",
    registrationType: "Private Limited Company",
    category: "Education Technology",
    teamSize: 15,
    agreementStatus: "Signed",
    agreementType: "Series A Agreement",
    documents: [
      { name: "Series_A_Agreement_EduLearn.pdf", type: "Series A Agreement" },
      { name: "Board_Resolution_EduLearn.pdf", type: "Board Resolution" },
      { name: "Compliance_Certificate_EduLearn.pdf", type: "Compliance Certificate" }
    ]
  },
  {
    id: 3,
    title: "AgriTech Innovations",
    description: "Smart farming solutions using IoT sensors and AI analytics to help farmers optimize crop yield and reduce resource consumption...",
    state: "Punjab",
    district: "Ludhiana",
    city: "Ludhiana", 
    fundedAmount: "₹25 Lakhs",
    agreementDate: "2024-09-10",
    ownershipPercentage: 8,
    website: "www.agritech-innovations.com",
    registrationType: "Private Limited Company",
    category: "Agriculture Technology",
    teamSize: 12,
    agreementStatus: "Pending Review",
    agreementType: "Convertible Note",
    documents: [
      { name: "Convertible_Note_AgriTech.pdf", type: "Convertible Note" },
      { name: "Term_Sheet_AgriTech.pdf", type: "Term Sheet" }
    ]
  }
];

export default function Agreements() {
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

  const downloadDocument = (documentName: string) => {
    // In a real application, this would trigger an actual download
    console.log(`Downloading document: ${documentName}`);
    // Simulate download
    const link = document.createElement('a');
    link.href = '#';
    link.download = documentName;
    link.click();
  };

  const truncateDescription = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Signed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Pending Review": 
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Under Negotiation":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center">
                <FileText className="h-8 w-8 mr-3 text-orange-500" />
                Agreement and Conditions
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Legal documents and agreements for your funded projects
              </p>
            </div>

            {/* Stats Banner */}
            <div className="mb-8 bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl p-6 text-white">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold">{agreementProjectsData.length}</p>
                  <p className="text-orange-100">Total Agreements</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">{agreementProjectsData.filter(p => p.agreementStatus === 'Signed').length}</p>
                  <p className="text-orange-100">Signed Agreements</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">{agreementProjectsData.reduce((sum, p) => sum + p.documents.length, 0)}</p>
                  <p className="text-orange-100">Legal Documents</p>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              {agreementProjectsData.map((project) => (
                <Card key={project.id} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-slate-800 overflow-hidden relative">
                  {/* Agreement Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className={`${getStatusColor(project.agreementStatus)}`}>
                      <Shield className="h-3 w-3 mr-1" />
                      {project.agreementStatus}
                    </Badge>
                  </div>

                  <CardHeader className="pb-4 pr-24">
                    <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-orange-600 transition-colors">
                      {project.title}
                    </CardTitle>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="bg-orange-50 text-orange-700 dark:bg-orange-900 dark:text-orange-300">
                        {project.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {project.agreementType}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-6">
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {truncateDescription(project.description)}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                          {project.city}, {project.state}
                        </div>
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Users className="h-4 w-4 mr-2 text-orange-500" />
                          {project.teamSize} members
                        </div>
                      </div>

                      <div className="space-y-3">
                        {project.website && (
                          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                            <Globe className="h-4 w-4 mr-2 text-orange-500" />
                            <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-orange-600 transition-colors truncate">
                              Website
                            </a>
                          </div>
                        )}
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                          Agreement: {new Date(project.agreementDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    {/* Investment Summary */}
                    <div className="bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-950/50 dark:to-amber-950/50 p-4 rounded-xl">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Investment Amount</p>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{project.fundedAmount}</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Ownership Stake</p>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">{project.ownershipPercentage}%</p>
                        </div>
                      </div>
                    </div>

                    {/* Documents Section */}
                    <div className="space-y-3">
                      <h4 className="font-medium text-slate-900 dark:text-slate-100 flex items-center">
                        <FileText className="h-4 w-4 mr-2 text-orange-500" />
                        Legal Documents ({project.documents.length})
                      </h4>
                      
                      <div className="space-y-2 max-h-32 overflow-y-auto">
                        {project.documents.map((doc, index) => (
                          <div key={index} className="flex items-center justify-between bg-slate-50 dark:bg-slate-700 p-3 rounded-lg">
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                {doc.name}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {doc.type}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="ml-3 hover:bg-indigo-50 hover:border-indigo-300"
                              onClick={() => downloadDocument(doc.name)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <Button 
                        variant="outline"
                        className="hover:bg-orange-50 hover:border-orange-300"
                        onClick={() => viewProject(project.id)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Project
                      </Button>
                      
                      <Button 
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                        onClick={() => downloadDocument(`Complete_Agreement_Package_${project.title.replace(/\s+/g, '_')}.zip`)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download All
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {agreementProjectsData.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  No Agreements Available
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Legal documents will appear here once you complete funding agreements.
                </p>
                <Button 
                  onClick={() => navigate("/funded-projects")}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white"
                >
                  View Funded Projects
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}