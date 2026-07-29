import React from 'react';
import { Radio, BarChart2, Shield, History, Settings, User, Search, MapPin } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, activeSidebar, setActiveSidebar }) {
  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 w-full z-50 flex items-center justify-between px-8 h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center gap-8 h-full">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.4)]">
              <div className="w-4 h-4 bg-slate-950 rounded-full"></div>
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase text-slate-100 font-['Sora']">
              Tactix<span className="text-emerald-500">Pro</span>
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-1 h-full">
            <button
              onClick={() => setActiveTab('formation')}
              className={`px-6 h-full border-b-2 text-sm font-medium transition-all ${
                activeTab === 'formation'
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-100'
              }`}
            >
              Formation
            </button>
            <button
              onClick={() => setActiveTab('squad')}
              className={`px-6 h-full border-b-2 text-sm font-medium transition-all ${
                activeTab === 'squad'
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-100'
              }`}
            >
              Squad List
            </button>
            <button
              onClick={() => setActiveTab('scoreboard')}
              className={`px-6 h-full border-b-2 text-sm font-medium transition-all ${
                activeTab === 'scoreboard'
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-100'
              }`}
            >
              Scoreboard Live
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search data..."
              className="bg-slate-950 border border-slate-800 rounded-full pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:border-emerald-500 w-56 text-slate-200 transition-all placeholder:text-slate-600"
            />
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Live Session</p>
            <p className="text-xs font-mono text-emerald-500 font-semibold">00:42:15</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-200 cursor-pointer hover:border-emerald-500 transition-colors">
            JD
          </div>
        </div>
      </header>

      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col fixed left-0 top-16 h-[calc(100vh-64px-32px)] w-60 bg-slate-900 border-r border-slate-800 z-40">
        <div className="p-4 mb-2">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">PRO TERMINAL</div>
          <div className="font-mono text-[10px] text-emerald-500">v2.4.0-ACTIVE</div>
        </div>

        <nav className="flex-1 px-2 space-y-1">
          <button
            onClick={() => setActiveSidebar('live')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all ${
              activeSidebar === 'live'
                ? 'bg-slate-800 text-emerald-400 border-r-2 border-emerald-500 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <Radio className="w-4 h-4 text-emerald-500" />
            <span>Live Match</span>
          </button>

          <button
            onClick={() => setActiveSidebar('stats')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all ${
              activeSidebar === 'stats'
                ? 'bg-slate-800 text-emerald-400 border-r-2 border-emerald-500 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <BarChart2 className="w-4 h-4 text-emerald-500" />
            <span>Squad Stats</span>
          </button>

          <button
            onClick={() => {
              setActiveSidebar('tactics');
              setActiveTab('formation');
            }}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all ${
              activeSidebar === 'tactics'
                ? 'bg-slate-800 text-emerald-400 border-r-2 border-emerald-500 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <Shield className="w-4 h-4 text-emerald-500" />
            <span>Tactics</span>
          </button>

          <button
            onClick={() => setActiveSidebar('history')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all ${
              activeSidebar === 'history'
                ? 'bg-slate-800 text-emerald-400 border-r-2 border-emerald-500 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4 text-emerald-500" />
            <span>History</span>
          </button>

          <button
            onClick={() => setActiveSidebar('settings')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded text-xs font-mono transition-all ${
              activeSidebar === 'settings'
                ? 'bg-slate-800 text-emerald-400 border-r-2 border-emerald-500 font-semibold'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
            }`}
          >
            <Settings className="w-4 h-4 text-emerald-500" />
            <span>Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <p className="font-mono text-[9px] text-emerald-500 leading-none uppercase font-bold">
                ACTIVE SESSION
              </p>
              <p className="text-xs font-bold truncate text-slate-200 mt-0.5">London Stadium</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
