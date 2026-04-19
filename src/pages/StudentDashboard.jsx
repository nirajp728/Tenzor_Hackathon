import React from 'react';
import { 
  Briefcase, DollarSign, AlertTriangle, Send, Star, 
  Activity, TrendingDown, ArrowRight, MapPin,
  GraduationCap, TrendingUp, Users 
} from 'lucide-react';

// --- MAIN DASHBOARD LAYOUT ---
export default function StudentDashboard() {
  return (
    <div className="flex flex-col gap-8 mt-4 pb-12 h-full font-sans">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end shrink-0 px-2">
        <div>
          <h2 className="text-3xl font-light text-slate-900 leading-tight">
            Hello, <span className="font-semibold">Reviewer</span> 👋
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            Nice to have you back. Here is the risk profile for Application #4029.
          </p>
        </div>
      </div>

      {/* --- MASTER/DETAIL GRID --- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow items-start">
        
        {/* LEFT PANE */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <h3 className="font-bold text-lg text-slate-800 mb-1 px-2">Prediction Models</h3>
          
          {/* 1. Timeline Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col md:flex-row items-center gap-6 group hover:shadow-md transition-shadow">
            <div className="shrink-0 w-28 h-28 relative flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                <circle cx="56" cy="56" r="48" stroke="#e4fc5e" strokeWidth="8" fill="transparent" strokeDasharray="301" strokeDashoffset="105" className="transition-all duration-1000" />
              </svg>
              <div className="text-center">
                <span className="block text-2xl font-bold text-slate-800">65%</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Prob.</span>
              </div>
            </div>
            
            <div className="flex-grow w-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Placement Timeline</h4>
                  <div className="flex items-center gap-4 mt-1 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><Activity size={14}/> Est. 6 Months</span>
                    <span className="flex items-center gap-1"><Users size={14}/> Top 20% of cohort</span>
                  </div>
                </div>
                <button className="bg-slate-50 text-slate-600 text-xs font-bold px-4 py-2 rounded-full hover:bg-slate-100 transition-colors shrink-0">
                  Details
                </button>
              </div>

              <div className="relative flex justify-between items-center w-full px-4 mt-6">
                <div className="absolute left-6 right-6 top-1/2 h-1 bg-slate-100 -translate-y-1/2 rounded-full"></div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shadow-sm">3m</div>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2 -mt-2">
                  <div className="w-12 h-12 rounded-full bg-[#e4fc5e] border-4 border-white text-slate-900 flex items-center justify-center text-sm font-bold shadow-md">6m</div>
                </div>
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-white border-2 border-slate-100 text-slate-400 flex items-center justify-center text-xs font-bold shadow-sm">12m</div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Salary Card */}
          <div className="bg-white rounded-[32px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col md:flex-row items-center gap-6 group hover:shadow-md transition-shadow">
            <div className="shrink-0 w-28 h-28 relative flex items-center justify-center">
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
                <circle cx="56" cy="56" r="48" stroke="#10b981" strokeWidth="8" fill="transparent" strokeDasharray="301" strokeDashoffset="130" className="transition-all duration-1000" />
              </svg>
              <div className="text-center">
                <span className="block text-xl font-bold text-emerald-500">$68k</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Median</span>
              </div>
            </div>
            
            <div className="flex-grow w-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">Expected Salary</h4>
                  <div className="flex items-center gap-4 mt-1 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1"><DollarSign size={14}/> Base Comp</span>
                    <span className="flex items-center gap-1"><TrendingUp size={14}/> Above Average</span>
                  </div>
                </div>
                <button className="bg-[#e4fc5e] text-slate-900 text-xs font-bold px-4 py-2 rounded-full hover:bg-[#d4ed4e] transition-colors shrink-0 shadow-sm">
                  View Benchmarks
                </button>
              </div>

              <div className="w-full flex flex-col gap-2 px-2 mt-2">
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>$40k Base</span>
                  <span>$100k+ Top</span>
                </div>
                <div className="h-4 w-full bg-slate-100 rounded-full relative overflow-hidden shadow-inner">
                  <div className="absolute left-[35%] right-[25%] top-0 bottom-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full shadow-[0_0_10px_rgba(52,211,153,0.4)]"></div>
                  <div className="absolute left-[45%] top-0 bottom-0 w-1 bg-white shadow-sm"></div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. AI Assistant */}
          <div className="mt-4 flex flex-col h-full">
            <h3 className="font-bold text-lg text-slate-800 mb-4 px-2">AI Assistant</h3>
            <div className="flex gap-6 border-b border-slate-200 mb-6 px-2">
              <button className="pb-3 border-b-2 border-slate-800 font-bold text-slate-800 text-sm">Summary</button>
              <button className="pb-3 font-medium text-slate-400 hover:text-slate-600 text-sm transition-colors">Risk Drivers</button>
              <button className="pb-3 font-medium text-slate-400 hover:text-slate-600 text-sm transition-colors">Queries</button>
            </div>

            <div className="bg-gradient-to-br from-[#f2f8ca] to-[#e4f395] rounded-[32px] p-6 lg:p-8 flex flex-col shadow-xl shadow-lime-900/5 border border-white/60 h-full min-h-[350px]">
              <div className="flex-grow overflow-y-auto custom-scrollbar pr-2 flex flex-col gap-4">
                <p className="text-lg font-light text-black/90 leading-relaxed mb-2">
                  "John is at <span className="font-semibold text-red-600">high risk</span> of delayed placement due to <span className="font-semibold">0 internships</span> and a <span className="font-semibold flex items-center gap-1 inline-flex"><TrendingDown size={16}/> 15% decline</span> in local tech hiring."
                </p>
                <div className="bg-white/60 backdrop-blur-md p-4 rounded-2xl rounded-tl-sm text-sm text-slate-800 shadow-sm self-start max-w-[85%] border border-white/40">
                  What should my immediate next step be?
                </div>
                <div className="bg-black/5 backdrop-blur-md p-4 rounded-2xl rounded-tr-sm text-sm text-slate-900 self-end max-w-[85%] border border-black/5">
                  Focus on building a practical portfolio. Assign the <strong className="font-bold">open-source track</strong> listed in the interventions pane.
                </div>
              </div>
              <div className="mt-4 shrink-0 flex justify-between items-center bg-white/50 p-1.5 rounded-full backdrop-blur-md border border-white/50 shadow-sm">
                <input type="text" placeholder="Ask about risk drivers..." className="bg-transparent border-none outline-none px-4 text-sm text-slate-800 w-full placeholder:text-slate-600 font-medium" />
                <button className="bg-black text-[#e4f395] p-3 rounded-full shadow-md hover:scale-105 transition-transform"><Send size={18} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANE */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Top Row Profile Snippets */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-[28px] p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col items-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-20 bg-slate-900 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-90"></div>
              <div className="w-16 h-16 bg-slate-100 rounded-2xl p-1 shadow-md relative z-10 mt-6 border-2 border-white flex items-center justify-center text-slate-400">
                <Star size={24} />
              </div>
              <h4 className="font-bold text-slate-800 mt-3 text-lg">John Smith</h4>
              <p className="text-[10px] text-slate-400 font-bold flex items-center justify-center gap-1 mt-1 uppercase tracking-wider">
                <MapPin size={10}/> B.Tech Comp Sci
              </p>
              <div className="flex gap-3 mt-4 w-full">
                <div className="flex-1 bg-slate-50 rounded-xl p-2 border border-slate-100">
                  <p className="text-lg font-bold text-slate-800 leading-none">8.5</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">CGPA</p>
                </div>
                <div className="flex-1 bg-red-50/50 rounded-xl p-2 border border-red-100">
                  <p className="text-lg font-bold text-red-500 leading-none">0</p>
                  <p className="text-[9px] text-red-400 font-bold uppercase tracking-wider mt-1">Interns</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-red-50 rounded-full blur-2xl"></div>
              <div className="bg-red-500 text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/30 relative z-10">
                <AlertTriangle size={20} />
              </div>
              <div className="mt-4 relative z-10">
                <h4 className="text-2xl font-bold text-slate-800 tracking-tight">High Risk</h4>
                <p className="text-[10px] text-red-500 font-bold uppercase tracking-wider mt-1">Intervene Now</p>
              </div>
              <button className="mt-4 bg-white border border-slate-200 text-slate-600 text-xs font-bold py-2.5 rounded-full hover:bg-slate-50 transition-colors w-full shadow-sm relative z-10">
                Review Drivers
              </button>
            </div>
          </div>

          {/* Action Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-400 rounded-[28px] p-6 text-white shadow-lg shadow-emerald-500/20 flex flex-col justify-between h-48 group cursor-pointer hover:-translate-y-1 transition-transform">
              <div className="flex justify-between items-start">
                <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
                  <GraduationCap size={24} />
                </div>
                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <h4 className="font-bold text-xl tracking-tight mb-1">Skill Up</h4>
                <p className="text-xs text-emerald-50 font-medium leading-relaxed opacity-90">AWS Cloud Cert recommended.</p>
              </div>
            </div>

            <div className="bg-indigo-500 rounded-[28px] p-6 text-white shadow-lg shadow-indigo-500/20 flex flex-col justify-between h-48 group cursor-pointer hover:-translate-y-1 transition-transform">
              <div className="flex justify-between items-start">
                <div className="bg-white/20 w-12 h-12 rounded-xl flex items-center justify-center shadow-sm">
                  <Briefcase size={24} />
                </div>
                <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <h4 className="font-bold text-xl tracking-tight mb-1">Experience</h4>
                <p className="text-xs text-indigo-50 font-medium leading-relaxed opacity-90">Assign to open-source sprint.</p>
              </div>
            </div>
          </div>

          {/* Labor Market Chart */}
          <div className="bg-white rounded-[32px] p-6 lg:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col h-full min-h-[220px]">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-bold text-slate-800 text-lg">Labor Market</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider"><div className="w-2 h-2 rounded-full bg-emerald-400"></div> Tech</span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider"><div className="w-2 h-2 rounded-full bg-slate-200"></div> Finance</span>
                </div>
              </div>
              <div className="bg-red-50 text-red-500 text-[10px] font-bold px-2 py-1 rounded-md border border-red-100">
                -15% TREND
              </div>
            </div>

            <div className="flex-grow w-full relative flex items-end">
              <svg viewBox="0 0 100 40" className="w-full h-full absolute inset-0 overflow-visible" preserveAspectRatio="none">
                <path d="M0,20 Q25,25 50,20 T100,20" fill="none" stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="2" />
                <path d="M0,5 Q20,5 40,25 C60,20 80,35 100,35" fill="none" stroke="#10b981" strokeWidth="2.5" className="drop-shadow-sm" />
                <circle cx="40" cy="22" r="2.5" fill="#10b981" stroke="#fff" strokeWidth="1" />
                <circle cx="100" cy="35" r="2.5" fill="#10b981" stroke="#fff" strokeWidth="1" />
                <line x1="100" y1="0" x2="100" y2="40" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="1 2" />
              </svg>
              <div className="absolute top-[80%] right-2 transform -translate-y-full bg-slate-900 text-white text-[9px] font-bold px-2 py-1 rounded shadow-lg z-10">
                Tech Sector Drop
              </div>
            </div>
            
            <div className="flex justify-between w-full text-[9px] text-slate-400 font-bold mt-3 border-t border-slate-100 pt-3 uppercase tracking-widest">
              <span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}