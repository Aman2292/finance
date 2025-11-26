import React, { useState } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate, Link } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tracker from './pages/Tracker';
import PayoutTracker from './pages/PayoutTracker';
import Chat from './pages/Chat';
import Calculator from './pages/Calculator';
import PropertySearch from './pages/PropertySearch';
import ApplicationReview from './pages/ApplicationReview';
import Documents from './pages/Documents';

// --- Shared Layout Component ---
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  
  // Do not show layout on login page
  if (location.pathname === '/login') {
    return <>{children}</>;
  }

  const navLinks = [
    { path: '/', label: 'My Dashboard' },
    { path: '/calculator', label: 'Eligibility' },
    { path: '/search', label: 'Search' },
    { path: '/application-review', label: 'Application' },
    { path: '/tracker', label: 'Closing' },
    { path: '/payout', label: 'Payout' },
    { path: '/documents', label: 'Documents' },
    { path: '/chat', label: 'Messages' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3 dark:border-gray-700 dark:bg-[#121920]">
        <Link to="/" className="flex items-center gap-3 text-primary dark:text-white hover:opacity-80 transition-opacity">
          {/* Logo Replacement */}
          <div className="flex items-center h-10">
            <svg viewBox="0 0 280 40" height="40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-auto">
              <path d="M10 5H25L35 15V35H20L10 25V5Z" fill="#0EA5E9" />
              <path d="M15 10H20V20H15V10Z" fill="white" />
              <path d="M22 15H27V30H22V15Z" fill="white" />
              <path d="M15 25H27V30H15V25Z" fill="white" />
              <text x="45" y="28" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="24" fill="#0EA5E9">FINANCE</text>
              <text x="155" y="28" fontFamily="Manrope, sans-serif" fontWeight="600" fontSize="24" fill="#0f172a" className="dark:fill-white">for</text>
              <text x="190" y="28" fontFamily="Manrope, sans-serif" fontWeight="800" fontSize="24" fill="#0f172a" className="dark:fill-white">EXPATS</text>
            </svg>
          </div>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => (
                <Link 
                    key={link.path}
                    to={link.path} 
                    className={`text-sm font-bold ${location.pathname === link.path ? 'text-primary dark:text-white' : 'text-gray-500 hover:text-primary dark:text-gray-400'}`}
                >
                    {link.label}
                </Link>
            ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center rounded-lg bg-gray-100 p-1 dark:bg-gray-800">
            <button className="rounded-md bg-white px-3 py-1 text-sm font-bold text-primary shadow-sm dark:bg-gray-700 dark:text-white">EN</button>
            <button className="px-3 py-1 text-sm font-bold text-gray-500 dark:text-gray-400">DE</button>
          </div>
          <button className="relative flex items-center justify-center rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300">
            <span className="material-symbols-outlined text-xl">notifications</span>
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white"></span>
          </button>
          <div 
            className="h-10 w-10 rounded-full bg-cover bg-center bg-no-repeat ring-2 ring-gray-100 dark:ring-gray-700"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDXLyl9XFFWknBXpNt3JGdV41SMXsWx55i-uo71jPF05cdb2i1kYTgDqJ7jfeRhVsBEIuyIOiZGRJUVPDMET8MYlGvKtWuUVm1pOnUKlEK4bC38p_-jgcJnSAEjmAuTkSQ3WXYRnHa6a5-uW2ajE1YbiB2bj0TGBJx4X4xPpq_YhG5MJ2S9E6dSYLJe1or2vvBCQUkvtP4M9PRIoRgeSOUWP_u21YLiakUGOTX6hjbyWXVSOuARni7IEPOEXyysk10HO5QRXj7BHwU")' }}
          ></div>
        </div>
      </header>

      {/* Mobile Nav Dropdown (simplified) */}
      <div className="lg:hidden flex overflow-x-auto border-b bg-white px-4 py-2 dark:bg-gray-900 gap-4 no-scrollbar">
         {navLinks.map(link => (
            <Link 
                key={link.path}
                to={link.path} 
                className={`whitespace-nowrap text-sm font-medium ${location.pathname === link.path ? 'text-primary dark:text-white' : 'text-gray-500'}`}
            >
                {link.label}
            </Link>
        ))}
      </div>

      <main className="flex-grow bg-[#f6f7f8] dark:bg-[#121920]">
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/payout" element={<PayoutTracker />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/search" element={<PropertySearch />} />
          <Route path="/application-review" element={<ApplicationReview />} />
          <Route path="/documents" element={<Documents />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;