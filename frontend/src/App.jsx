import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Marketplace from './components/Marketplace';
import ResourceDetails from './components/ResourceDetails';
import ProviderDashboard from './components/ProviderDashboard';
import ClientDashboard from './components/ClientDashboard';
import WalletPage from './components/WalletPage';
import AnalyticsPage from './components/AnalyticsPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import AuthPage from './components/AuthPage';
import AdminPanel from './components/AdminPanel';
import DecentralizedStorageHub from './components/DecentralizedStorageHub';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col justify-between selection:bg-purple-500 selection:text-white">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/storage" element={<DecentralizedStorageHub />} />
              <Route path="/resource/:id" element={<ResourceDetails />} />
              <Route path="/provider-dashboard" element={<ProviderDashboard />} />
              <Route path="/client-dashboard" element={<ClientDashboard />} />
              <Route path="/wallet" element={<WalletPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
