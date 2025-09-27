import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  LayoutDashboard,
  FolderOpen,
  Heart,
  DollarSign,
  FileText,
  LogOut,
  Menu,
  X,
  Calendar as CalendarIcon,
  MapPin,
  Users,
  Globe,
  Clock,
  CheckCircle2,
  Eye,
  Trash2
} from "lucide-react";
import { useLocation } from "wouter";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, active: false, route: "/investor-dashboard" },
  { id: "all-projects", label: "All Projects", icon: FolderOpen, active: false, route: "/all-projects" },
  { id: "selected", label: "Your Selected Projects", icon: Heart, active: true, route: "/selected-projects" },
  { id: "funded", label: "Your Funded Projects", icon: DollarSign, active: false, route: "/funded-projects" },
  { id: "agreements", label: "Agreement and Conditions", icon: FileText, active: false, route: "/agreements" },
];

const selectedProjectsData = [
  {
    id: 1,
    title: "EcoTech Solutions",
    description: "Revolutionary waste management system using AI and IoT sensors to optimize waste collection routes and reduce environmental impact...",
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
    selectedDate: "2024-12-15",
    status: "selected"
  },
  {
    id: 3,
    title: "EduLearn Platform",
    description: "Interactive online learning platform for K-12 students with personalized learning paths, gamification, and real-time progress tracking...",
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
    selectedDate: "2024-12-10",
    status: "selected"
  }
];

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
  "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"
];

export default function SelectedProjects() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [, navigate] = useLocation();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedProjectForMeeting, setSelectedProjectForMeeting] = useState<number | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [projects, setProjects] = useState(selectedProjectsData);

  const handleLogout = () => {
    navigate("/");
  };

  const handleSidebarNavigation = (route: string) => {
    navigate(route);
  };

  const openScheduleDialog = (projectId: number) => {
    setSelectedProjectForMeeting(projectId);
    setSelectedDate(undefined);
    setSelectedTime("");
    setIsCalendarOpen(true);
  };

  const handleScheduleMeeting = () => {
    if (selectedDate && selectedTime && selectedProjectForMeeting) {
      console.log("Meeting scheduled:", {
        projectId: selectedProjectForMeeting,
        date: selectedDate,
        time: selectedTime
      });
      setIsCalendarOpen(false);
      setSelectedProjectForMeeting(null);
      setSelectedDate(undefined);
      setSelectedTime("");
    }
  };

  const truncateDescription = (text: string, maxLength: number = 120) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  // Disable past dates and today
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const disabledDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date <= today;
  };

  const viewProject = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  const handleDeselectProject = (projectId: number) => {
    setProjects(projects.filter(p => p.id !== projectId));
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
                <Heart className="h-8 w-8 mr-3 text-purple-500" />
                Your Selected Projects
              </h1>
              <p className="text-slate-600 dark:text-slate-400">
                Projects you've shortlisted for potential investment
              </p>
            </div>

            {/* Stats Banner */}
            <div className="mb-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold">{projects.length}</p>
                  <p className="text-blue-100">Selected Projects</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">₹1.7Cr</p>
                  <p className="text-blue-100">Total Investment Potential</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold">2</p>
                  <p className="text-blue-100">Meetings Scheduled</p>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white dark:bg-slate-800 overflow-hidden relative">
                  {/* Selected Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                      <Heart className="h-3 w-3 mr-1" />
                      Selected
                    </Badge>
                  </div>

                  <CardHeader className="pb-4 pr-20">
                    <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-green-600 transition-colors">
                      {project.title}
                    </CardTitle>
                    <Badge variant="secondary" className="w-fit bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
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
                          <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                          {project.city}, {project.state}
                        </div>
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <Users className="h-4 w-4 mr-2 text-blue-500" />
                          {project.teamSize} members
                        </div>
                      </div>

                      <div className="space-y-3">
                        {project.website && (
                          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                            <Globe className="h-4 w-4 mr-2 text-blue-500" />
                            <a href={`https://${project.website}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors truncate">
                              Website
                            </a>
                          </div>
                        )}
                        
                        <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                          <CheckCircle2 className="h-4 w-4 mr-2 text-blue-500" />
                          Selected on {new Date(project.selectedDate).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/50 dark:to-pink-950/50 p-4 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-slate-100">
                            Fund Required: {project.fundRequired}
                          </p>
                          {project.alreadyFunded && (
                            <p className="text-blue-600 dark:text-blue-400 text-sm">
                              Partially funded by {project.fundingAgency}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-2 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <Button 
                          variant="outline"
                          className="hover:bg-blue-50 hover:border-blue-300"
                          onClick={() => viewProject(project.id)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          View Project
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button 
                              variant="outline"
                              className="hover:bg-red-50 hover:border-red-300 hover:text-red-600"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Deselect
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Deselect Project</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to deselect "{project.title}"? This action cannot be undone and you'll need to select the project again from the All Projects page.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDeselectProject(project.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                Deselect Project
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                      
                      <Dialog open={isCalendarOpen && selectedProjectForMeeting === project.id} onOpenChange={setIsCalendarOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                            onClick={() => openScheduleDialog(project.id)}
                          >
                            <CalendarIcon className="h-4 w-4 mr-2" />
                            Schedule Meeting
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle className="text-xl font-semibold flex items-center">
                              <CalendarIcon className="h-5 w-5 mr-2 text-green-500" />
                              Schedule Meeting with {project.title}
                            </DialogTitle>
                          </DialogHeader>
                          
                          <div className="space-y-6 py-4">
                            {/* Calendar */}
                            <div className="space-y-3">
                              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Select Date (Tomorrow onwards)
                              </label>
                              <div className="border rounded-lg p-4 bg-slate-50 dark:bg-slate-800">
                                <Calendar
                                  mode="single"
                                  selected={selectedDate}
                                  onSelect={setSelectedDate}
                                  disabled={disabledDate}
                                  className="rounded-md"
                                  classNames={{
                                    months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                                    month: "space-y-4",
                                    caption: "flex justify-center pt-1 relative items-center",
                                    caption_label: "text-sm font-medium",
                                    nav: "space-x-1 flex items-center",
                                    nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
                                    nav_button_previous: "absolute left-1",
                                    nav_button_next: "absolute right-1",
                                    table: "w-full border-collapse space-y-1",
                                    head_row: "flex",
                                    head_cell: "text-slate-500 rounded-md w-9 font-normal text-[0.8rem] dark:text-slate-400",
                                    row: "flex w-full mt-2",
                                    cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-slate-100/50 [&:has([aria-selected])]:bg-slate-100 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20 dark:[&:has([aria-selected].day-outside)]:bg-slate-800/50 dark:[&:has([aria-selected])]:bg-slate-800",
                                    day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-green-100 hover:text-green-900 dark:hover:bg-green-800 dark:hover:text-green-100",
                                    day_range_end: "day-range-end",
                                    day_selected: "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:bg-green-600 hover:text-white focus:bg-green-600 focus:text-white",
                                    day_today: "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-50",
                                    day_outside: "day-outside text-slate-500 opacity-50 aria-selected:bg-slate-100/50 aria-selected:text-slate-500 aria-selected:opacity-30 dark:text-slate-400 dark:aria-selected:bg-slate-800/50 dark:aria-selected:text-slate-400",
                                    day_disabled: "text-slate-500 opacity-50 dark:text-slate-400",
                                    day_range_middle: "aria-selected:bg-slate-100 aria-selected:text-slate-900 dark:aria-selected:bg-slate-800 dark:aria-selected:text-slate-50",
                                    day_hidden: "invisible",
                                  }}
                                />
                              </div>
                            </div>

                            {/* Time Selection */}
                            {selectedDate && (
                              <div className="space-y-3">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                  Select Time
                                </label>
                                <Select value={selectedTime} onValueChange={setSelectedTime}>
                                  <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Choose a time slot" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {timeSlots.map((time) => (
                                      <SelectItem key={time} value={time}>
                                        <div className="flex items-center">
                                          <Clock className="h-4 w-4 mr-2 text-green-500" />
                                          {time}
                                        </div>
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            )}

                            {/* Confirmation */}
                            {selectedDate && selectedTime && (
                              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 p-4 rounded-xl">
                                <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">Meeting Summary</h4>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  <strong>Project:</strong> {project.title}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  <strong>Date:</strong> {selectedDate.toLocaleDateString()}
                                </p>
                                <p className="text-sm text-slate-600 dark:text-slate-400">
                                  <strong>Time:</strong> {selectedTime}
                                </p>
                              </div>
                            )}

                            {/* Actions */}
                            <div className="flex gap-3 pt-4">
                              <Button
                                variant="outline"
                                onClick={() => setIsCalendarOpen(false)}
                                className="flex-1"
                              >
                                Cancel
                              </Button>
                              <Button
                                onClick={handleScheduleMeeting}
                                disabled={!selectedDate || !selectedTime}
                                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                              >
                                Confirm Meeting
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {projects.length === 0 && (
              <div className="text-center py-12">
                <Heart className="h-16 w-16 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  No Projects Selected Yet
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  Browse all projects and select the ones you're interested in.
                </p>
                <Button 
                  onClick={() => navigate("/all-projects")}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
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