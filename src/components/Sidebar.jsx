import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, FileText, PieChart, Settings } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-[80px] shrink-0 bg-[#f4f5f5] flex flex-col items-center py-6 border-r border-slate-200/60 z-20 h-full relative">
      {/* Brand Icon */}
      <div className="bg-[#e4fc5e] text-black w-12 h-12 rounded-full flex items-center justify-center font-bold mb-8 shadow-sm">
        <span className="text-lg">PR</span>
      </div>
      
      {/* Navigation Links */}
      <div className="flex flex-col gap-6 text-slate-400 mt-4 flex-grow w-full px-3">
        <NavLink 
          to="/" 
          className="p-3 rounded-2xl flex justify-center hover:bg-white hover:text-slate-800 transition-colors"
          title="Exit to Landing"
        >
          <Home size={22} />
        </NavLink>
        
        <NavLink 
          to="/dashboard" 
          className={({ isActive }) => `p-3 rounded-2xl flex justify-center transition-all duration-200 ${isActive ? 'bg-black text-[#e4fc5e] shadow-md' : 'hover:bg-white hover:text-slate-800'}`}
          title="Risk Dashboard"
        >
          <PieChart size={22} />
        </NavLink>
        <NavLink 
          to="/form" 
          className={({ isActive }) => `p-3 rounded-2xl flex justify-center transition-all duration-200 ${isActive ? 'bg-black text-[#e4fc5e] shadow-md' : 'hover:bg-white hover:text-slate-800'}`}
          title="Student Intake Form"
        >
          <FileText size={22} />
        </NavLink>
      </div>

      {/* Bottom Profile */}
      <div className="flex flex-col gap-6 items-center w-full px-3">
        <button className="p-3 rounded-2xl flex justify-center text-slate-400 hover:bg-white hover:text-slate-800 transition-colors w-full">
          <Settings size={22} />
        </button>
        <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-white shadow-sm flex items-center justify-center text-white text-xs font-bold">N</div>
      </div>
    </div>
  );
}