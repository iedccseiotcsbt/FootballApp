import React, { useState, useEffect } from 'react';
import { api } from './api';
import Navbar from './components/Navbar';
import TacticalPitch from './tab1_formation/feature1_pitch/TacticalPitch';
import SquadTable from './tab2_squad/feature1_squad_list/SquadTable';
import AddPlayerForm from './tab2_squad/feature2_add_player/AddPlayerForm';
import ScoreCard from './tab3_scoreboard/feature1_live_card/ScoreCard';
import GoalTracker from './tab3_scoreboard/feature2_goal_counter/GoalTracker';

export default function App() {
  const [activeTab, setActiveTab] = useState('formation');
  const [activeSidebar, setActiveSidebar] = useState('tactics');

  // Squad State
  const [squadData, setSquadData] = useState(null);
  const [squadLoading, setSquadLoading] = useState(true);

  // Match State
  const [matchData, setMatchData] = useState(null);
  const [matchLoading, setMatchLoading] = useState(true);

  // Fetch Squad Data
  const fetchSquad = () => {
    setSquadLoading(true);
    api('/api/squad')
      .then((res) => res.json())
      .then((data) => {
        setSquadData(data);
        setSquadLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch squad:', err);
        setSquadLoading(false);
      });
  };

  // Fetch Match Data
  const fetchMatch = () => {
    setMatchLoading(true);
    api('/api/match')
      .then((res) => res.json())
      .then((data) => {
        setMatchData(data);
        setMatchLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch match data:', err);
        setMatchLoading(false);
      });
  };

  useEffect(() => {
    fetchSquad();
    fetchMatch();
  }, []);

  const handlePlayerAdded = () => {
    fetchSquad();
  };

  const handleGoalScored = (updatedGoal) => {
    if (updatedGoal) {
      setMatchData((prev) => {
        if (!prev) return prev;
        const newEvents = updatedGoal.new_event
          ? [updatedGoal.new_event, ...(prev.events || [])]
          : prev.events;

        return {
          ...prev,
          home_score: updatedGoal.home_score,
          away_score: updatedGoal.away_score,
          events: newEvents,
        };
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeSidebar={activeSidebar}
        setActiveSidebar={setActiveSidebar}
      />

      <main className="md:pl-60 pt-20 pb-16 px-6 min-h-[calc(100vh-32px)]">
        <div className="max-w-[1600px] mx-auto">
          {activeTab === 'formation' && <TacticalPitch />}

          {activeTab === 'squad' && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
                <div>
                  <h1 className="text-xl font-bold uppercase tracking-tight text-slate-100 mb-1">
                    Squad Management
                  </h1>
                  <p className="text-slate-400 text-xs max-w-xl">
                    Configure and manage your active match squad. Assign positions, shirt numbers, and
                    monitor player availability in real-time.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 rounded-sm border border-slate-700 bg-slate-800 text-slate-300 hover:text-white transition-all font-mono text-xs">
                    Export Roster
                  </button>
                  <button
                    onClick={fetchSquad}
                    className="px-4 py-2 rounded-sm bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all font-mono text-xs shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                  >
                    Auto-Sync
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8">
                  <SquadTable squadData={squadData} loading={squadLoading} onRefresh={fetchSquad} />
                </div>
                <div className="lg:col-span-4 space-y-6">
                  <AddPlayerForm onPlayerAdded={handlePlayerAdded} />

                  {/* Quick Glance Formation Preview */}
                  <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
                    <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                      <p className="font-mono text-xs text-slate-400 uppercase tracking-wider font-bold">
                        Formation Preview
                      </p>
                      <span className="text-xs font-mono font-bold text-emerald-400">4 - 3 - 3</span>
                    </div>
                    <div className="aspect-video bg-emerald-900/20 border-2 border-emerald-500/20 relative flex items-center justify-center p-4">
                      <div className="absolute inset-2 border border-emerald-500/20 rounded-lg"></div>
                      <div className="absolute left-1/2 top-2 bottom-2 border-l border-emerald-500/20"></div>
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-emerald-500/20 rounded-full"></div>

                      <div className="relative w-full h-full flex flex-col justify-around py-2">
                        <div className="flex justify-center gap-6">
                          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse"></div>
                          <div className="w-3.5 h-3.5 rounded-full bg-slate-100 text-slate-950 font-bold flex items-center justify-center text-[8px] border border-emerald-500">4</div>
                          <div className="w-3.5 h-3.5 rounded-full bg-slate-100 text-slate-950 font-bold flex items-center justify-center text-[8px] border border-emerald-500">2</div>
                        </div>
                        <div className="flex justify-center gap-6">
                          <div className="w-3.5 h-3.5 rounded-full bg-slate-800 border border-slate-700"></div>
                          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                          <div className="w-3.5 h-3.5 rounded-full bg-slate-800 border border-slate-700"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scoreboard' && (
            <div className="flex flex-col gap-6">
              <ScoreCard matchData={matchData} loading={matchLoading} />
              <GoalTracker
                onGoalScored={handleGoalScored}
                homeTeamName={matchData?.home_team}
                awayTeamName={matchData?.away_team}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer Status Bar */}
      <footer className="h-8 fixed bottom-0 left-0 right-0 z-50 bg-slate-900 border-t border-slate-800 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              PostgreSQL Connected
            </span>
          </div>
          <span className="text-slate-700 text-[10px]">|</span>
          <span className="text-[10px] text-slate-500 font-mono">RENDER_INSTANCE: API_NODE_01</span>
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] text-slate-500 font-mono">v1.4.2-PROD</span>
          <span className="text-[10px] text-emerald-500 font-bold uppercase">System Stable</span>
        </div>
      </footer>
    </div>
  );
}
