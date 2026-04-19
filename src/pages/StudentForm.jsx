import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Briefcase, BarChart2, UploadCloud, Info, ChevronDown, CheckCircle2 } from 'lucide-react';

export default function StudentForm() {
  const navigate = useNavigate();

  return (
    // Removed the restricted white box. The page is now fluid and uses the full width.
    <div className="flex flex-col gap-6 mt-4 pb-12 h-full font-sans">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-end shrink-0 px-2 mb-2">
        <div>
          <h2 className="text-3xl font-light text-slate-900 leading-tight">
            Student <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Profile Setup</span>
          </h2>
          <p className="text-slate-500 mt-2 text-sm">
            Enter applicant details to generate the ML risk model and placement timeline.
          </p>
        </div>
      </div>

      {/* --- MAIN GRID LAYOUT --- */}
      {/* Splits the screen into a 4-column / 8-column layout to use empty sides */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start flex-grow">
        
        {/* ========================================== */}
        {/* LEFT COLUMN: Upload Dropzone (Sticky)      */}
        {/* ========================================== */}
        <div className="lg:col-span-4 flex flex-col gap-6 sticky top-4">
          <label className="bg-slate-900 rounded-[32px] p-10 flex flex-col items-center justify-center text-center relative overflow-hidden group cursor-pointer border border-slate-800 hover:border-[#e4fc5e] transition-colors shadow-[0_10px_40px_rgba(0,0,0,0.1)] h-full min-h-[500px]">
            <input type="file" className="hidden" accept=".pdf,.doc,.docx" />
            
            {/* Background glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#e4fc5e]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            
            <div className="bg-[#e4fc5e] p-5 rounded-[20px] shadow-sm text-black shrink-0 group-hover:scale-110 transition-transform mb-8">
              <UploadCloud size={36} />
            </div>
            
            <h3 className="font-semibold text-white text-2xl mb-3 relative z-10">AI Auto-Fill</h3>
            <p className="text-sm text-slate-400 mb-10 max-w-[250px] leading-relaxed relative z-10">
              Drag & drop a PDF resume. Our LLM will instantly extract and populate the manual fields.
            </p>
            
            <div className="relative z-10 bg-white/10 text-white font-bold px-8 py-3.5 rounded-full border border-white/20 group-hover:bg-white group-hover:text-slate-900 transition-all w-full max-w-[200px]">
              Browse Files
            </div>
          </label>
        </div>

        {/* ========================================== */}
        {/* RIGHT COLUMN: Stepper & Form Data          */}
        {/* ========================================== */}
        <div className="lg:col-span-8 flex flex-col gap-8 w-full">
          
          {/* Progress Stepper Card */}
          <div className="bg-white rounded-[28px] p-6 lg:px-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 flex items-center justify-between w-full">
            <div className="flex items-center gap-2 md:gap-3">
                <CheckCircle2 size={24} className="text-emerald-500" />
                <span className="font-bold text-sm text-slate-800">Auto-Fill</span>
            </div>
            <div className="flex-1 h-px bg-slate-200 mx-3 md:mx-6"></div>
            <div className="flex items-center gap-2 md:gap-3">
                <span className="w-7 h-7 rounded-full bg-slate-900 text-[#e4fc5e] flex items-center justify-center font-bold text-xs shadow-sm">2</span>
                <span className="font-bold text-sm text-slate-900">Academic</span>
            </div>
            <div className="flex-1 h-px bg-slate-200 mx-3 md:mx-6"></div>
            <div className="flex items-center gap-2 md:gap-3">
                <span className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200 text-slate-400 flex items-center justify-center font-bold text-xs">3</span>
                <span className="font-bold text-sm text-slate-400 hidden sm:inline">Experience</span>
            </div>
          </div>

          <form className="flex flex-col gap-8 w-full">
            
            {/* Step 2: Academic Data Card */}
            <section className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div className="bg-slate-50/50 p-6 lg:p-8 border-b border-slate-100 flex items-center gap-4">
                <div className="bg-white p-2.5 rounded-full shadow-sm border border-slate-100"><BookOpen size={20} className="text-slate-600" /></div>
                <h3 className="font-bold text-slate-800 text-xl tracking-tight">Academic & Program Info</h3>
              </div>
              
              <div className="flex flex-col">
                {/* Row 1: Course Type */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 border-b border-slate-100 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3">
                    <label className="text-sm font-bold text-slate-800">Course Type</label>
                    <p className="text-xs text-slate-500 mt-1.5">Select the primary degree program.</p>
                  </div>
                  {/* Removed max-w to let input stretch fully */}
                  <div className="w-full xl:w-2/3 relative">
                    <select className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 pr-12 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all appearance-none cursor-pointer shadow-sm xl:shadow-none">
                      <option>Engineering (B.Tech)</option>
                      <option>MBA / Management</option>
                      <option>Nursing / Healthcare</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Row 2: Semester */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 border-b border-slate-100 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3">
                    <label className="text-sm font-bold text-slate-800">Current Semester</label>
                    <p className="text-xs text-slate-500 mt-1.5">Academic timeline marker.</p>
                  </div>
                  <div className="w-full xl:w-2/3">
                    <input type="number" min="1" max="8" className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all shadow-sm xl:shadow-none" placeholder="e.g., 6" />
                  </div>
                </div>

                {/* Row 3: CGPA */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 border-b border-slate-100 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3">
                    <label className="text-sm font-bold text-slate-800">Current CGPA</label>
                    <p className="text-xs text-slate-500 mt-1.5">Weighted out of 10.0.</p>
                  </div>
                  <div className="w-full xl:w-2/3">
                    <input type="number" step="0.1" className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all shadow-sm xl:shadow-none" placeholder="e.g., 8.5" />
                  </div>
                </div>

                {/* Row 4: Institute Tier */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3">
                    <label className="text-sm font-bold text-slate-800">Institute Tier</label>
                    <p className="text-xs text-slate-500 mt-1.5">Determines baseline placement data.</p>
                  </div>
                  <div className="w-full xl:w-2/3 relative">
                    <select className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 pr-12 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all appearance-none cursor-pointer shadow-sm xl:shadow-none">
                      <option>Tier 1</option>
                      <option>Tier 2</option>
                      <option>Tier 3</option>
                    </select>
                    <ChevronDown size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Experience Data Card */}
            <section className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div className="bg-slate-50/50 p-6 lg:p-8 border-b border-slate-100 flex items-center gap-4">
                <div className="bg-white p-2.5 rounded-full shadow-sm border border-slate-100"><Briefcase size={20} className="text-slate-600" /></div>
                <h3 className="font-bold text-slate-800 text-xl tracking-tight">Experience & Market Readiness</h3>
              </div>
              
              <div className="flex flex-col">
                {/* Row 1: Internships */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 border-b border-slate-100 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3 flex flex-col gap-1.5">
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      Total Internships
                      <Info size={14} className="text-slate-400 cursor-help" />
                    </label>
                    <p className="text-xs text-slate-500">Heavily weights the ML risk score.</p>
                  </div>
                  <div className="w-full xl:w-2/3">
                    <input type="number" min="0" className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all shadow-sm xl:shadow-none" placeholder="0" />
                  </div>
                </div>

                {/* Row 2: Certifications */}
                <div className="flex flex-col xl:flex-row xl:items-center justify-between p-6 lg:p-8 gap-6 hover:bg-slate-50/50 transition-colors">
                  <div className="w-full xl:w-1/3">
                    <label className="text-sm font-bold text-slate-800">Skill Certifications</label>
                    <p className="text-xs text-slate-500 mt-1.5">Verified extra-curricular skills.</p>
                  </div>
                  <div className="w-full xl:w-2/3">
                    <input type="number" min="0" className="bg-white xl:bg-slate-50 w-full border border-slate-200 text-slate-700 rounded-[16px] px-5 py-4 outline-none focus:ring-2 focus:ring-[#e4fc5e] transition-all shadow-sm xl:shadow-none" placeholder="e.g., 2" />
                  </div>
                </div>
              </div>
            </section>

            {/* Submit Button */}
            <div className="flex justify-end pt-2 pb-8">
              <button 
                type="button" 
                onClick={() => navigate('/dashboard')}
                className="bg-[#e4fc5e] text-slate-900 font-bold px-10 py-4 rounded-[20px] shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-3 text-lg border border-[#d4ed4e]"
              >
                <BarChart2 size={22} />
                Generate Risk Model
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}