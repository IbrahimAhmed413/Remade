import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Sales from "./pages/SALES-Landing";
import NotFound from "./pages/NotFound";
import AuthenticationPage from "./components/AuthenticationPage";
import Register from "./components/Register";
import PrivacyPolicy from "./components/PrivacyPolicy";
import TermsAndConditionPage from "./components/TermsAndConditionPage";
import SuccessPage from "./components/SuccessPage";
import Layout from "./components/Layout";
import Profile from "./components/Profile";
import Overview from "./components/Overview";
import GeneratePaperForm from "./components/GeneratePaperForm";
import PaperHistory from "./components/PaperHistory";
import ResourcePage from "./components/ResourcePage";
import Subscription from "./components/Subscription";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/login" element={<AuthenticationPage />} />
           <Route path="/register" element={<Register />} />
         <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
           <Route
            path="/TermsandConditionsPage"
            element={<TermsAndConditionPage />}
          />
           <Route path="/success" element={<SuccessPage />} />
            <Route path="/" element={<Layout />} /> 
            <Route path="/overview" element={<Overview />} />
            <Route path="/GeneratePaper" element={<GeneratePaperForm />} />
            <Route path="/PaperHistory" element={<PaperHistory />} />
             <Route path="/ResourcePage" element={<ResourcePage />} />
            <Route path="/Subscription" element={<Subscription />} /> 
            <Route path="Profile" element={<Profile />} />    
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
