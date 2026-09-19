import React, { useState } from 'react';
import { Plus, TrendingUp, CheckCircle, Award, Sparkles, RefreshCw } from 'lucide-react';

export default function InteractiveDashboard() {
  const [retentionRate, setRetentionRate] = useState(85);
  const [placementsCount, setPlacementsCount] = useState(75);
  const [investmentMetric, setInvestmentMetric] = useState(3456);
  const [activeSegment, setActiveSegment] = useState(0);
  const [boosted, setBoosted] = useState(false);

  const handlePlusClick = () => {
    setBoosted(!boosted);
    if (!boosted) {
      setRetentionRate(92);
      setPlacementsCount(88);
      setInvestmentMetric(4820);
    } else {
      setRetentionRate(85);
      setPlacementsCount(75);
      setInvestmentMetric(3456);
    }
  };

  return (
    <div className="relative w-full rounded-[32px] bg-gradient-to-br from-blue-50/90 via-sky-50/60 to-indigo-50/90 border border-blue-150/80 shadow-2xl p-6 sm:p-8 overflow-hidden min-h-[360px] flex flex-col justify-center select-none">
      
      {/* Background SVG Wavy Line (Matching Screenshot) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-75"
        viewBox="0 0 500 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M 10,240 C 90,280 140,160 220,230 C 300,300 370,120 490,200"
          stroke="url(#dashboard-line-gradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="dashboard-line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.5" />
          </linearGradient>
        </defs>
      </svg>

      {/* Dashboard Elements Container */}
      <div className="relative z-10 grid grid-cols-12 gap-4 items-center">
        
        {/* Top-Left Card: Donut Chart with Nodes */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-blue-900/5 border border-slate-100 space-y-3 transform hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[11px] font-black text-slate-800">Skill Vetting Matrix</span>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
              Live Data
            </span>
          </div>

          <div className="flex items-center justify-around gap-2 pt-1">
            {/* Interactive SVG Donut Chart */}
            <div className="relative w-20 h-20 shrink-0">
              <svg className="w-20 h-20 -rotate-90 transform" viewBox="0 0 36 36">
                <path
                  className="text-slate-100"
                  strokeWidth="4"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-500 transition-all duration-500 cursor-pointer hover:stroke-blue-600"
                  strokeDasharray="54, 100"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  onClick={() => setActiveSegment(0)}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-black text-blue-600">54%</span>
                <span className="text-[8px] font-bold text-slate-500">Certified</span>
              </div>
            </div>

            {/* Node Flow Connectors */}
            <div className="space-y-1.5 text-[10px] font-bold text-slate-600">
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span>OSHA Certified (54%)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                <span>Healthcare Vetted (32%)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
                <span>Trades (14%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top-Right Stat Card: 75% Badge */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-blue-900/5 border border-slate-100 space-y-2 transform hover:-translate-y-1 transition-all duration-300">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">Target Efficiency</span>
            <span className="text-2xl font-black text-blue-600">{placementsCount}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-blue-500 to-sky-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${placementsCount}%` }}
            ></div>
          </div>
          <div className="w-2/3 bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-300 h-full rounded-full w-4/5"></div>
          </div>
        </div>

        {/* Center-Left Interactive Plus Button */}
        <div className="col-span-6 sm:col-span-4 lg:col-span-3 flex justify-center py-2">
          <button
            type="button"
            onClick={handlePlusClick}
            className={`w-12 h-12 rounded-2xl bg-white border border-blue-200 shadow-xl flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 group cursor-pointer ${
              boosted ? 'ring-4 ring-blue-400/30 bg-blue-600 text-white' : ''
            }`}
            title="Click to toggle live ecosystem metric boost"
          >
            <Plus className={`w-6 h-6 transition-transform duration-300 ${boosted ? 'rotate-45 text-white' : 'group-hover:rotate-90'}`} />
          </button>
        </div>

        {/* Center-Right Card: $3,456 Value Pill */}
        <div className="col-span-6 sm:col-span-8 lg:col-span-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg shadow-blue-900/5 border border-slate-100 transform hover:-translate-y-1 transition-all duration-300">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Avg Cost Saved / Hire</div>
          <div className="text-2xl font-black text-blue-600 mt-0.5">
            ${investmentMetric.toLocaleString()}
          </div>
          <div className="space-y-1 mt-2">
            <div className="w-full h-1.5 bg-slate-100 rounded-full">
              <div className="w-3/4 h-full bg-blue-400 rounded-full"></div>
            </div>
            <div className="w-1/2 h-1 bg-slate-100 rounded-full"></div>
          </div>
        </div>

        {/* Bottom-Right Card: 85% Gauge Ring Card */}
        <div className="col-span-12 sm:col-span-12 lg:col-span-5 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-lg shadow-blue-900/5 border border-slate-100 flex items-center gap-4 transform hover:-translate-y-1 transition-all duration-300">
          <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
            <svg className="w-20 h-20 -rotate-90 transform" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="4"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-blue-600 transition-all duration-700"
                strokeDasharray={`${retentionRate}, 100`}
                strokeWidth="4"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <span className="absolute font-black text-lg text-blue-600">{retentionRate}%</span>
          </div>

          <div className="space-y-2 flex-1">
            <div className="text-xs font-black text-slate-800">Retention & Quality Benchmark</div>
            <div className="space-y-1.5">
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: `${retentionRate}%` }}></div>
              </div>
              <div className="w-4/5 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full rounded-full" style={{ width: '70%' }}></div>
              </div>
            </div>
            <p className="text-[10px] font-bold text-slate-500">
              {boosted ? '⚡ Optimized Workforce Match Active' : 'Click (+) button to test live optimization'}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
