import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { BrowserRouter } from "@/lib/ssr-router";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import MoeRoofRepairs from "./pages/MoeRoofRepairs";
import NotFound from "./pages/NotFound";
import SeoPage from "./components/SeoPage";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/moe-roof-repairs" element={<MoeRoofRepairs />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="/roof-restoration-warragul" element={<SeoPage path="/roof-restoration-warragul" />} />
            <Route path="/roof-repairs-traralgon" element={<SeoPage path="/roof-repairs-traralgon" />} />
            <Route path="/metal-roofing-morwell" element={<SeoPage path="/metal-roofing-morwell" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
