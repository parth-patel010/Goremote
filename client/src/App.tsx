import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/home";
import Signup from "@/pages/signup";
import Login from "@/pages/login";
import InvestorLogin from "@/pages/investor-login";
import InvestorSignup from "@/pages/investor-signup";
import InvestorDashboard from "@/pages/investor-dashboard";
import AllProjects from "@/pages/all-projects";
import ProjectDetail from "@/pages/project-detail";
import SelectedProjects from "@/pages/selected-projects";
import FundedProjects from "@/pages/funded-projects";
import Agreements from "@/pages/agreements";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/signup" component={Signup} />
      <Route path="/login" component={Login} />
      <Route path="/investor-login" component={InvestorLogin} />
      <Route path="/investor-signup" component={InvestorSignup} />
      <Route path="/investor-dashboard" component={InvestorDashboard} />
      <Route path="/all-projects" component={AllProjects} />
      <Route path="/project/:id" component={ProjectDetail} />
      <Route path="/selected-projects" component={SelectedProjects} />
      <Route path="/funded-projects" component={FundedProjects} />
      <Route path="/agreements" component={Agreements} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
