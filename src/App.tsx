import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ERPLayout } from "@/components/ERPLayout";
import Dashboard from "./pages/Dashboard";
import HRPage from "./pages/HRPage";
import FinancePage from "./pages/FinancePage";
import EngineeringPage from "./pages/EngineeringPage";
import ProjectsPage from "./pages/ProjectsPage";
import SalesPage from "./pages/SalesPage";
import MarketingPage from "./pages/MarketingPage";
import SecurityPage from "./pages/SecurityPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ERPLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/hr" element={<HRPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/engineering" element={<EngineeringPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/sales" element={<SalesPage />} />
            <Route path="/marketing" element={<MarketingPage />} />
            <Route path="/security" element={<SecurityPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ERPLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
