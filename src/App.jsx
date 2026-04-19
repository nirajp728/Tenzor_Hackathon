import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Components
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import StudentForm from './pages/StudentForm';
import StudentDashboard from './pages/StudentDashboard';

export default function App() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  // If it's the landing page, render it completely unrestricted!
  // Removed the px-8, pb-16, and redundant overflow so the Landing Page can go edge-to-edge.
  if (isLandingPage) {
    return (
      <div className="h-screen w-full font-sans bg-[#f8fafc]">
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </div>
    );
  }

  // Otherwise, render the standard app layout with the sidebar
  return (
    <div className="h-screen w-full bg-[#f4f5f5] flex overflow-hidden font-sans">
      <Sidebar />
      
      <div className="flex-grow flex flex-col overflow-hidden relative">

        {/* Scrollable Content for the internal app (Form & Dashboard) */}
        <div className="flex-grow overflow-y-auto pt-6 pb-16 custom-scrollbar px-8">
          <div className="max-w-[1600px] mx-auto w-full h-full">
            <Routes>
              <Route path="/form" element={<StudentForm />} />
              <Route path="/dashboard" element={<StudentDashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
}