import React, { useState } from 'react';
import { Radio, Clock, History, Copy, Check, Shield } from 'lucide-react';

export default function ScoreCard({ matchData, loading }) {
  const [copiedKey, setCopiedKey] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [soundAlerts, setSoundAlerts] = useState(false);

  if (loading || !matchData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const events = matchData.events || [];

  const handleCopyKey = () => {
    navigator.clipboard.writeText(matchData.feed_key || 'XRT-77-BND-LIVE');
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-tight text-slate-100 mb-1">
            Scoreboard Ticker
          </h1>
          <p className="text-xs text-slate-400">
            Real-time match data management and stadium broadcast feed.
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-slate-900 rounded-full border border-slate-800">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">
            LIVE BROADCAST
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Match Focus Area */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          {/* Main Score Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-xl">
            {/* Match Meta */}
            <div className="mb-6 flex flex-col items-center gap-1">
              <span className="font-mono text-[10px] text-slate-400 tracking-[0.2em] uppercase font-bold">
                {matchData.league || 'Premier League - Week 24'}
              </span>
              <div className="px-3 py-1 bg-slate-950 rounded-full flex items-center gap-2 border border-slate-800">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono text-emerald-400 text-sm font-bold">
                  {matchData.match_time || '65:14'}
                </span>
                <span className="text-slate-500 font-mono text-[10px] animate-pulse">
                  LIVE
                </span>
              </div>
            </div>

            {/* Main Score Display */}
            <div className="w-full flex items-center justify-between gap-8">
              {/* Home Team */}
              <div className="flex-1 flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center p-3 relative shadow-md">
                  <img
                    src={
                      matchData.home_logo ||
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuB7LlFSmokRR6SV7sYsZys2sVl2-X-ma27eb6sITcuV4mosJY1cPsw4krG2KuWP4BQ70ZozYLQdQBUcnBB9Yful3-k29XchpYXQ1XI6LWYtF6rkQlemzdt6e04NmJnq9nFgB0-xDDzbHsbY0Gt3JfyFeMp6_Fx3BCNkGtviDSFyRcCiNhuHvZ2Wi1b6MGOG2-Q4o-2BreexnAgrT58bvYc3PDfGTc_Z99fAHM5eMMW0rsfJJ1Zdrkjvpw'
                    }
                    alt={matchData.home_team}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h2 className="text-base font-bold text-slate-100 text-center">
                  {matchData.home_team}
                </h2>
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">HOME</span>
              </div>

              {/* Score Numbers */}
              <div className="flex items-center gap-4">
                <div className="text-7xl md:text-8xl font-black text-slate-100 tabular-nums tracking-tighter">
                  {matchData.home_score}
                </div>
                <div className="text-3xl font-bold text-slate-700">:</div>
                <div className="text-7xl md:text-8xl font-black text-slate-100 tabular-nums tracking-tighter">
                  {matchData.away_score}
                </div>
              </div>

              {/* Away Team */}
              <div className="flex-1 flex flex-col items-center gap-3">
                <div className="w-24 h-24 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center p-3 relative shadow-md">
                  <img
                    src={
                      matchData.away_logo ||
                      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzKdKp7HIQLMPISiqGHXN2D85s5k7TrsBwxTlf18l_j3OihWB5c_JgI_BcVpLFDNCX3UYoTraWWEsY99ZcSci6PJ0qJyJAMRtIKH7-qHdmi5ijHOxTxekW9AHpCtulw3PkE7XLZLae1-rgpo02bAbW5yRgFSp3MZUW0VzCGpb_vTW8fVgERZJMI8ZYkr3hYELBU4GvkQ0z43z-fLk5gnVSN7gsRGgiNHdGYACO3of-mbPhN3XVYAQ1-w'
                    }
                    alt={matchData.away_team}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <h2 className="text-base font-bold text-slate-100 text-center">
                  {matchData.away_team}
                </h2>
                <span className="font-mono text-[10px] text-slate-500 uppercase font-bold">AWAY</span>
              </div>
            </div>
          </div>

          {/* Event Timeline */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <History className="w-4 h-4 text-emerald-400" /> Match Events
              </h3>
              <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase">Filter Events</span>
            </div>

            <div className="flex flex-col gap-2 max-h-52 overflow-y-auto pr-1">
              {events.length === 0 ? (
                <p className="text-xs text-slate-500 py-4 text-center font-mono">No match events recorded.</p>
              ) : (
                events.map((evt, idx) => (
                  <div
                    key={evt.id || idx}
                    className="flex items-center justify-between p-2.5 rounded bg-slate-950 border border-slate-800 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-emerald-400 w-8 text-xs font-bold">
                        {evt.minute}
                      </span>
                      <span className="font-medium text-slate-200">{evt.detail}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">
                      {evt.team_name}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          {/* Broadcast Controls */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
              Broadcast Controls
            </h3>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <label className="text-xs text-slate-300 font-medium">Auto-Refresh Feed</label>
                <button
                  onClick={() => setAutoRefresh(!autoRefresh)}
                  className={`w-10 h-5 rounded-full relative p-0.5 transition-colors cursor-pointer ${
                    autoRefresh ? 'bg-emerald-500/20 border border-emerald-500/40' : 'bg-slate-800 border border-slate-700'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full transition-transform ${
                      autoRefresh
                        ? 'translate-x-5 bg-emerald-400'
                        : 'translate-x-0 bg-slate-500'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <label className="text-xs text-slate-300 font-medium">Sound Alerts</label>
                <button
                  onClick={() => setSoundAlerts(!soundAlerts)}
                  className={`w-10 h-5 rounded-full relative p-0.5 transition-colors cursor-pointer ${
                    soundAlerts ? 'bg-emerald-500/20 border border-emerald-500/40' : 'bg-slate-800 border border-slate-700'
                  }`}
                >
                  <div
                    className={`w-3.5 h-3.5 rounded-full transition-transform ${
                      soundAlerts
                        ? 'translate-x-5 bg-emerald-400'
                        : 'translate-x-0 bg-slate-500'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-col gap-1.5">
              <h4 className="font-mono text-[10px] text-slate-500 uppercase font-bold">
                ACTIVE FEED KEY
              </h4>
              <div className="flex items-center justify-between bg-slate-950 p-2 rounded border border-slate-800">
                <code className="font-mono text-xs text-emerald-400 font-bold">
                  {matchData.feed_key || 'XRT-77-BND-LIVE'}
                </code>
                <button
                  onClick={handleCopyKey}
                  className="text-slate-500 hover:text-emerald-400 transition-colors p-1"
                >
                  {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Stadium Status */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Stadium Status</h3>
              <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border border-emerald-500/20">
                {matchData.stadium?.status || 'STADIUM ACTIVE'}
              </span>
            </div>

            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] font-mono text-slate-500 font-bold uppercase">
                    ATTENDANCE
                  </p>
                  <p className="font-mono text-base text-slate-200 font-bold">
                    {matchData.stadium?.attendance?.toLocaleString() || '54,203'}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 font-bold uppercase">
                    PITCH TEMP
                  </p>
                  <p className="font-mono text-base text-slate-200 font-bold">
                    {matchData.stadium?.pitch_temp || '18°C'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
