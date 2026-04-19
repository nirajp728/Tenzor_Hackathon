import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, Activity, BrainCircuit, Network, 
  ArrowRight, Shield, Target, Lock, Play,
  Globe, MessageCircle, Share2, Mail,
  AlertTriangle, DollarSign, Database, Cpu, CheckCircle
} from 'lucide-react';

// ==========================================
// SCROLL ANIMATION WRAPPER COMPONENT
// ==========================================
const RevealOnScroll = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); // Only trigger once
        }
      },
      { threshold: 0.1 } // Triggers when 10% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ==========================================
// MAIN LANDING PAGE
// ==========================================
export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="h-full w-full bg-[#f8fafc] overflow-x-hidden overflow-y-auto custom-scrollbar font-sans">
      
      {/* 1. TOP NAVIGATION */}
      <nav className="w-full bg-[#112a23] text-white px-8 py-5 flex items-center justify-between sticky top-0 z-50 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-500 p-1.5 rounded-lg">
            <Activity size={20} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Risk<span className="font-light">Intel</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#" className="text-white hover:text-emerald-400 transition-colors">Home</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Platform</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Solutions</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Institutions</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Contact</a>
        </div>

        <button 
          onClick={() => navigate('/form')}
          className="border-2 border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white px-6 py-2 rounded-full text-sm font-bold transition-all"
        >
          Run Assessment
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <header className="w-full bg-gradient-to-br from-[#112a23] via-[#1a362d] to-[#254d40] text-white pt-24 pb-32 px-8 relative overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          <RevealOnScroll>
            <div className="flex flex-col items-start text-left">
              <span className="uppercase tracking-[0.2em] text-emerald-400 text-xs font-bold mb-6">
                AI-Powered Education Finance
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
                Take Full Control <br/>
                Of Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">Portfolio Risk</span>
              </h1>
              <p className="text-slate-300 text-lg mb-10 max-w-lg leading-relaxed">
                Predict placement timelines, estimate starting salaries, and generate targeted coaching interventions for student borrowers before delinquencies occur.
              </p>
              <div className="flex items-center gap-6">
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="bg-emerald-500 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-emerald-400 hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all"
                >
                  Open Dashboard
                </button>
                <button className="flex items-center gap-2 text-slate-300 font-semibold hover:text-white transition-colors">
                  <Play size={20} className="text-emerald-400" /> How it Works
                </button>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="relative w-full h-[500px] rounded-[32px] overflow-hidden shadow-2xl border border-white/10 hidden lg:block">
               <div className="absolute inset-0 bg-slate-800/50 backdrop-blur-sm flex items-center justify-center">
                   <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center opacity-60 mix-blend-overlay"></div>
                   
                   <div className="absolute top-12 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 text-slate-800">
                      <div className="bg-emerald-100 p-2 rounded-full text-emerald-600"><Activity size={20}/></div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Placement Prob.</p>
                        <p className="font-bold">85% in 6 Months</p>
                      </div>
                   </div>
                   
                   <div className="absolute bottom-12 -right-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 text-slate-800">
                      <div className="bg-red-100 p-2 rounded-full text-red-600"><AlertTriangle size={20}/></div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Risk Alert</p>
                        <p className="font-bold">Intervention Required</p>
                      </div>
                   </div>
               </div>
            </div>
          </RevealOnScroll>

        </div>
      </header>

      {/* 3. TRUST BAR (Stats Ribbon) */}
      <RevealOnScroll delay={100}>
        <div className="w-full max-w-7xl mx-auto -mt-16 relative z-20 px-8">
          <div className="bg-[#183c31] rounded-[24px] shadow-2xl border border-white/5 py-10 px-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center border-r border-white/10 last:border-0">
              <h3 className="text-4xl font-bold text-white mb-1">98%</h3>
              <p className="text-emerald-400 text-sm font-medium">Prediction Accuracy</p>
            </div>
            <div className="text-center border-r border-white/10 last:border-0">
              <h3 className="text-4xl font-bold text-white mb-1">250+</h3>
              <p className="text-emerald-400 text-sm font-medium">Institutions</p>
            </div>
            <div className="text-center border-r border-white/10 last:border-0">
              <h3 className="text-4xl font-bold text-white mb-1">460+</h3>
              <p className="text-emerald-400 text-sm font-medium">Bank Partners</p>
            </div>
            <div className="text-center border-r border-white/10 last:border-0">
              <h3 className="text-4xl font-bold text-white mb-1">1M+</h3>
              <p className="text-emerald-400 text-sm font-medium">Students Analyzed</p>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      {/* 4. FEATURES GRID ("What Do We Offer?") */}
      <section className="w-full py-32 px-8 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <h2 className="text-4xl font-bold text-slate-900 text-center mb-20">What Do We Offer?</h2>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <RevealOnScroll delay={100}>
              <div className="w-full h-[600px] bg-slate-100 rounded-[32px] overflow-hidden shadow-lg relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600')] bg-cover bg-center"></div>
                <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-slate-100 flex items-center justify-between w-[300px]">
                  <h4 className="font-bold text-slate-800 text-lg leading-tight">Advanced<br/>Risk Intelligence</h4>
                  <ArrowRight className="text-emerald-500" />
                </div>
              </div>
            </RevealOnScroll>

            <div className="flex flex-col gap-10">
              <RevealOnScroll delay={200}>
                <div className="flex gap-6">
                  <div className="bg-emerald-500 shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Early Risk Detection</h3>
                    <p className="text-slate-500 leading-relaxed">Identify applicants who may face placement delays impacting their future loan repayment ability months before graduation.</p>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={300}>
                <div className="flex gap-6">
                  <div className="bg-emerald-500 shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                    <BrainCircuit size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Explainable AI (SHAP)</h3>
                    <p className="text-slate-500 leading-relaxed">Never trust a black box. Our models provide clear drivers for every risk score, such as "low internship exposure."</p>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={400}>
                <div className="flex gap-6">
                  <div className="bg-emerald-500 shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 text-white">
                    <Network size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Graph RAG Mitigations</h3>
                    <p className="text-slate-500 leading-relaxed">Automatically generate "next-best actions" like specific certs or mock interviews based on local labor market connections.</p>
                  </div>
                </div>
              </RevealOnScroll>

              <RevealOnScroll delay={500}>
                <button className="mt-4 bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-emerald-600 transition-colors self-start">
                  Learn More
                </button>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES GRID ("What Can We Help With?") */}
      <section className="w-full py-24 px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto text-center">
          <RevealOnScroll>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Can We Help You With?</h2>
            <p className="text-slate-500 mb-16">Built specifically for education-loan lenders and portfolio managers.</p>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            
            <RevealOnScroll delay={100}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <Activity size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Timeline Prediction</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Forecast the probability of a student securing a job within 3, 6, and 12 months post-graduation.</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <DollarSign size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Salary Estimation</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Predict expected starting salary ranges based on the student’s specific field, institute tier, and region.</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={300}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <Target size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Coaching Actions</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Provide actionable next steps for high-risk students to improve employability before they default.</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={400}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <Database size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Macro Data Sync</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Continuously ingest macro labor-market conditions and industry demand to keep risk models accurate.</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={500}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <Shield size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Portfolio Monitoring</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Monitor entire active loan portfolios in real-time, receiving early alerts when macroeconomic shifts occur.</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={600}>
              <div className="bg-white p-8 rounded-[24px] shadow-sm border border-slate-100 hover:shadow-md hover:-translate-y-1 transition-all h-full">
                <Lock size={32} className="text-slate-800 mb-6" strokeWidth={1.5} />
                <h3 className="text-xl font-bold text-slate-900 mb-3">Secure Auto-Fill</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Upload student transcripts and resumes directly. Our private LLMs extract all data securely.</p>
              </div>
            </RevealOnScroll>

          </div>

          <RevealOnScroll delay={300}>
            <button className="mt-16 bg-emerald-500 text-white px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-emerald-600 transition-colors">
              View All Features
            </button>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="w-full bg-[#112a23] text-white pt-24 pb-12 px-8 border-t border-emerald-900">
        <div className="max-w-7xl mx-auto">
          
          <RevealOnScroll>
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Take Care of Your Portfolio</h2>
              <p className="text-slate-400 text-lg">We are here to help lenders reduce early delinquencies and improve student outcomes.</p>
              <button className="mt-10 bg-emerald-500 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-emerald-400 transition-colors flex items-center gap-2 mx-auto">
                <Activity size={20}/> Start Assessment
              </button>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 pt-16">
              
              <div>
                <h4 className="font-bold text-lg mb-6">Platform</h4>
                <ul className="flex flex-col gap-4 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Risk Models</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Graph RAG System</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Portfolio Analytics</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">API Integration</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Updates</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6">Company</h4>
                <ul className="flex flex-col gap-4 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Contact</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Partners</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6">Resources</h4>
                <ul className="flex flex-col gap-4 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Documentation</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Case Studies</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Labor Market Data</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg mb-6">Support</h4>
                <ul className="flex flex-col gap-4 text-sm text-slate-400">
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">Help Center</a></li>
                  <li><a href="#" className="hover:text-emerald-400 transition-colors">support@riskintel.com</a></li>
                </ul>
                
                <div className="flex gap-4 mt-8">
                  <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-emerald-500 transition-colors"><Globe size={16}/></a>
                  <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-emerald-500 transition-colors"><MessageCircle size={16}/></a>
                  <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-emerald-500 transition-colors"><Share2 size={16}/></a>
                  <a href="#" className="bg-white/10 p-2.5 rounded-full hover:bg-emerald-500 transition-colors"><Mail size={16}/></a>
                </div>
              </div>

            </div>

            <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
              </div>
              <p>© Copyright 2026, RiskIntel. All Rights Reserved.</p>
            </div>
          </RevealOnScroll>

        </div>
      </footer>

    </div>
  );
}