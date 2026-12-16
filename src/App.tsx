import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ScrollToTop } from "@/components/ScrollToTop";
import Index from "./pages/Index";
import CommercialEPC from "./pages/CommercialEPC";
import ConversionsAndRefurbs from "./pages/ConversionsAndRefurbs";
import ResidentialEPCLymington from "./pages/ResidentialEPCLymington";
import Pricing from "./pages/Pricing";
import Areas from "./pages/Areas";
import About from "./pages/About";
import Contact from "./pages/Contact";
import LocationPage from "./pages/LocationPage";
import CookiePolicy from "./pages/CookiePolicy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Old addresses that now live elsewhere. Hosting has no server redirects, so each one navigates on load.
const redirects: Record<string, string> = {
  "/services": "/commercial-epc",
  "/epc-consultancy": "/conversions-and-refurbs",
  "/landlords": "/residential-epc-lymington",
  "/epc-lymington": "/epc/lymington",
  "/epc-new-milton": "/epc/new-milton",
  "/epc-christchurch": "/epc/christchurch",
  "/epc-bournemouth": "/epc/bournemouth",
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/commercial-epc" element={<CommercialEPC />} />
            <Route path="/conversions-and-refurbs" element={<ConversionsAndRefurbs />} />
            <Route path="/residential-epc-lymington" element={<ResidentialEPCLymington />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/areas" element={<Areas />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {Object.entries(redirects).map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route path="/epc/:slug" element={<LocationPage />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
