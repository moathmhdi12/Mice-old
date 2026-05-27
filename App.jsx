import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import Home from '@/pages/Home';
import Kitchens from '@/pages/Kitchens';
import Bathrooms from '@/pages/Bathrooms';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Services from '@/pages/Services';
import ServicePackages from '@/pages/ServicePackages';
import CustomInquiry from '@/pages/CustomInquiry';
import Projects from '@/pages/Projects';
import Pricing from '@/pages/Pricing';
import RenovationGuide from '@/pages/RenovationGuide';
import RenovationFAQ from '@/pages/RenovationFAQ';
import FullHouseRenovation from '@/pages/FullHouseRenovation';
import LuxuryRenovations from '@/pages/LuxuryRenovations';
import Areas from '@/pages/Areas';
import FloatingSocial from '@/components/FloatingSocial';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-sandstone/20 border-t-sandstone rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/kitchens" element={<Kitchens />} />
      <Route path="/bathrooms" element={<Bathrooms />} />
      <Route path="/services" element={<Services />} />
      <Route path="/packages" element={<ServicePackages />} />
      <Route path="/custom-inquiry" element={<CustomInquiry />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/renovation-guide" element={<RenovationGuide />} />
      <Route path="/renovation-faq" element={<RenovationFAQ />} />
      <Route path="/full-house-renovation" element={<FullHouseRenovation />} />
      <Route path="/luxury-renovations-sydney" element={<LuxuryRenovations />} />
      <Route path="/areas" element={<Areas />} />
      <Route path="/kitchen-renovation-sydney" element={<Kitchens />} />
      <Route path="/bathroom-renovation-sydney" element={<Bathrooms />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <ScrollToTop />
          <AuthenticatedApp />
          <FloatingSocial />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App