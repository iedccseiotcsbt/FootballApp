import React from 'react';
import { Users, MoreVertical, ChevronLeft, ChevronRight, Activity, Zap } from 'lucide-react';

export default function SquadTable({ squadData, loading, onRefresh }) {
  const players = squadData?.players || [];

  const getPositionBadge = (pos) => {
    switch (pos?.toUpperCase()) {
      case 'STRIKER':
        return 'bg-red-500/10 text-red-400 border border-red-500/30';
      case 'MIDFIELDER':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30';
      case 'DEFENDER':
        return 'bg-slate-800 text-slate-300 border border-slate-700';
      case 'GOALKEEPER':
        return 'bg-sky-500/10 text-sky-400 border border-sky-500/30';
      default:
        return 'bg-slate-800 text-slate-400 border border-slate-700';
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Table Container */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
        <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" />
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Active Squad</h2>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-300 px-3 py-1 rounded-sm border border-slate-700 font-mono font-bold uppercase">
            {squadData?.registered_count || players.length} PLAYERS REGISTERED
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-500 uppercase text-[9px] font-bold tracking-wider">
              <tr>
                <th className="px-4 py-3 font-mono">#</th>
                <th className="px-4 py-3">Player</th>
                <th className="px-4 py-3">Pos</th>
                <th className="px-4 py-3 text-center">Shirt</th>
                <th className="px-4 py-3 text-right font-mono">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-slate-500 font-mono text-xs">
                    Loading squad roster...
                  </td>
                </tr>
              ) : players.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-4 py-8 text-center text-slate-500 font-mono text-xs">
                    No squad members registered. Add a player to begin.
                  </td>
                </tr>
              ) : (
                players.map((p, index) => (
                  <tr
                    key={p.id}
                    className={`transition-colors duration-150 ${
                      index === 0 ? 'bg-emerald-500/5' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-slate-400">{p.player_code}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 overflow-hidden shrink-0 flex items-center justify-center text-xs font-bold text-emerald-400">
                          {p.image_url ? (
                            <img
                              src={p.image_url}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            p.name.charAt(0)
                          )}
                        </div>
                        <span className="font-bold text-slate-200 hover:text-emerald-400 transition-colors">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase ${getPositionBadge(
                          p.position
                        )}`}
                      >
                        {p.position}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center font-mono text-emerald-400 font-bold text-sm">
                      {String(p.shirt_number).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-slate-500 hover:text-slate-300 p-1 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <span className="text-[10px] text-slate-500 font-mono">
            Showing {players.length} of {squadData?.total_count || 24} entries
          </span>
          <div className="flex gap-1">
            <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-800 text-slate-500 hover:border-slate-700 transition-all">
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono">
              1
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-800 text-slate-400 hover:border-slate-700 transition-all text-xs font-bold font-mono">
              2
            </button>
            <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-800 text-slate-500 hover:border-slate-700 transition-all">
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-5 shadow-lg">
          <div className="w-14 h-14 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin duration-[4s] relative flex items-center justify-center shrink-0">
            <span className="font-mono font-bold text-sm text-emerald-400">
              {squadData?.squad_fitness || '84%'}
            </span>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-500 font-bold mb-0.5">Squad Fitness</p>
            <p className="text-base font-bold text-slate-200">
              {squadData?.performance_status || 'Peak Performance'}
            </p>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center gap-5 shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase text-slate-500 font-bold mb-0.5">Live Telemetry</p>
            <p className="text-base font-bold text-emerald-400 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" /> Real-time Stream
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
