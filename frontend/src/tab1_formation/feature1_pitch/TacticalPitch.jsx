import React, { useState, useEffect } from 'react';
import { api } from '../../api';
import { Download, Edit3, Info } from 'lucide-react';

export default function TacticalPitch() {
  const [formationData, setFormationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('LINEUP');
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  useEffect(() => {
    api('/api/formation')
      .then((res) => res.json())
      .then((data) => {
        setFormationData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch formation data:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-160px)]">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const players = formationData?.players || [];

  // Categorize 4-3-3 positions for rendering
  const gk = players.filter((p) => p.position === 'GK');
  const defs = players.filter((p) => ['LB', 'CB', 'RB'].includes(p.position));
  const mids = players.filter((p) => ['LCM', 'CDM', 'RCM'].includes(p.position));
  const atks = players.filter((p) => ['LW', 'ST', 'RW'].includes(p.position));

  return (
    <div className="flex flex-col gap-4">
      {/* Header Actions */}
      <div className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-xs uppercase tracking-widest font-bold text-slate-400">
            Formation: {formationData?.formation || '4-3-3 Attack'}
          </h1>
          <p className="text-slate-500 text-[11px] font-mono mt-0.5">
            Last Sync: {formationData?.last_sync || '2m ago'}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-sm border border-slate-700 transition-colors flex items-center gap-1.5 font-medium">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-sm transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] flex items-center gap-1.5">
            <Edit3 className="w-3.5 h-3.5" /> Edit Layout
          </button>
        </div>
      </div>

      {/* Main Pitch Card (Geometric Balance Theme) */}
      <section className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col relative">
        <div className="flex justify-between items-center mb-3 px-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-slate-300">Tactical Pitch View</span>
          </div>
          <div className="flex gap-2">
            <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px] border border-slate-700 text-slate-400 font-mono">OFFENSIVE</span>
            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded text-[10px] border border-emerald-500/30 font-mono font-bold">ACTIVE</span>
          </div>
        </div>

        {/* Pitch Container */}
        <div className="w-full h-[520px] bg-emerald-900/20 border-2 border-emerald-500/30 rounded-lg relative overflow-hidden flex items-center justify-center p-4">
          {/* Pitch Markings */}
          <div className="absolute inset-4 border border-emerald-500/20 pointer-events-none">
            {/* Halfway Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-emerald-500/20 -translate-x-1/2"></div>
            {/* Center Circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-emerald-500/20 rounded-full"></div>
            {/* Goals/Boxes */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 border border-emerald-500/20 border-t-0"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-20 border border-emerald-500/20 border-b-0"></div>
            {/* Corner Arcs */}
            <div className="absolute top-0 left-0 w-6 h-6 border-b border-r border-emerald-500/20 rounded-br-full"></div>
            <div className="absolute top-0 right-0 w-6 h-6 border-b border-l border-emerald-500/20 rounded-bl-full"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 border-t border-r border-emerald-500/20 rounded-tr-full"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-t border-l border-emerald-500/20 rounded-tl-full"></div>
          </div>

          {/* Heatmap Overlay */}
          {activeFilter === 'HEATMAP' && (
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 via-yellow-500/15 to-emerald-500/20 pointer-events-none transition-all duration-500" />
          )}

          {/* Passing Overlay */}
          {activeFilter === 'PASSING' && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none stroke-emerald-500/40 stroke-2">
              <line x1="15%" y1="50%" x2="35%" y2="25%" strokeDasharray="4" />
              <line x1="15%" y1="50%" x2="35%" y2="75%" strokeDasharray="4" />
              <line x1="35%" y1="25%" x2="60%" y2="35%" strokeDasharray="4" />
              <line x1="35%" y1="75%" x2="60%" y2="65%" strokeDasharray="4" />
              <line x1="60%" y1="50%" x2="85%" y2="50%" strokeDasharray="4" />
            </svg>
          )}

          {/* Player Nodes */}
          <div className="relative w-full h-full max-w-4xl mx-auto grid grid-cols-12 gap-2 p-2 items-center">
            {/* Goalkeeper (Col 1-2) */}
            <div className="col-start-1 col-span-2 flex items-center justify-center">
              {gk.map((p) => (
                <PlayerNode
                  key={p.id}
                  player={p}
                  isSelected={selectedPlayer?.id === p.id}
                  onClick={() => setSelectedPlayer(p)}
                />
              ))}
            </div>

            {/* Defenders (Col 3-5) */}
            <div className="col-start-3 col-span-3 flex flex-col justify-around h-full py-2">
              {defs.map((p) => (
                <PlayerNode
                  key={p.id}
                  player={p}
                  isSelected={selectedPlayer?.id === p.id}
                  onClick={() => setSelectedPlayer(p)}
                />
              ))}
            </div>

            {/* Midfielders (Col 6-8) */}
            <div className="col-start-6 col-span-3 flex flex-col justify-around h-full py-8">
              {mids.map((p) => (
                <PlayerNode
                  key={p.id}
                  player={p}
                  isSelected={selectedPlayer?.id === p.id}
                  isOffset={p.position === 'CDM'}
                  onClick={() => setSelectedPlayer(p)}
                />
              ))}
            </div>

            {/* Attackers (Col 9-11) */}
            <div className="col-start-9 col-span-4 flex flex-col justify-around h-full py-2">
              {atks.map((p) => (
                <PlayerNode
                  key={p.id}
                  player={p}
                  isSelected={selectedPlayer?.id === p.id}
                  isOffset={p.position === 'ST'}
                  onClick={() => setSelectedPlayer(p)}
                />
              ))}
            </div>
          </div>

          {/* Tactical Stats Overlay (Top Right) */}
          <div className="absolute right-4 top-4 w-64 flex flex-col gap-2 z-20">
            <div className="bg-slate-950/90 backdrop-blur-md p-3 rounded-lg border border-slate-800">
              <h3 className="font-mono text-[10px] text-emerald-400 font-bold uppercase mb-1">
                ATTACKING EFFICIENCY
              </h3>
              <div className="flex justify-between items-end">
                <span className="text-xl font-mono font-bold text-slate-100">
                  {formationData?.attacking_efficiency || 84}%
                </span>
                <span className="text-slate-950 bg-emerald-500 px-1.5 py-0.5 rounded text-[9px] font-bold">
                  {formationData?.efficiency_change || '+12%'}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${formationData?.attacking_efficiency || 84}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-950/90 backdrop-blur-md p-3 rounded-lg border border-slate-800">
              <h3 className="font-mono text-[10px] text-slate-400 font-bold uppercase mb-1">
                SQUAD NOTES
              </h3>
              <ul className="space-y-1.5">
                {(formationData?.notes || [
                  "High defensive line active. Watch for counter-attacks on Arnold's wing.",
                  'Salah staying wide to pull wing-backs.',
                ]).map((note, idx) => (
                  <li key={idx} className="flex gap-1.5 text-[11px] text-slate-300">
                    <Info className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quick Filters Pill (Bottom Center) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1 z-30">
            <div className="bg-slate-950/90 backdrop-blur-md px-3 py-1 rounded-full flex gap-2 items-center border border-slate-800 shadow-lg">
              {['LINEUP', 'HEATMAP', 'PASSING'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-mono text-[10px] font-bold px-2 py-0.5 transition-all rounded ${
                    activeFilter === filter
                      ? 'text-emerald-400 bg-emerald-500/20 border border-emerald-500/30'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function PlayerNode({ player, isSelected, isOffset = false, onClick }) {
  const isEmerald = player.position === 'CDM' || player.position === 'ST';

  return (
    <div
      onClick={onClick}
      className={`group flex flex-col items-center cursor-pointer transition-all ${
        isOffset ? 'translate-x-2' : ''
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full text-[10px] font-bold flex items-center justify-center border-2 transition-all shadow-md ${
          isSelected
            ? 'bg-emerald-400 text-slate-950 border-white ring-2 ring-emerald-500 scale-110'
            : isEmerald
            ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black'
            : 'bg-slate-100 text-slate-950 border-emerald-500'
        }`}
      >
        {player.shirt_number}
      </div>
      <span className="text-[9px] mt-1 font-bold uppercase bg-slate-950/90 text-slate-200 px-1.5 py-0.5 rounded border border-slate-800 tracking-tight shadow-sm">
        {player.name}
      </span>
    </div>
  );
}
