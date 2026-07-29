import React, { useState } from 'react';
import { api } from '../../api';
import { PlusCircle } from 'lucide-react';

export default function GoalTracker({ onGoalScored, homeTeamName = 'Team Velocity', awayTeamName = 'FC Elite' }) {
  const [submitting, setSubmitting] = useState(false);

  const handleGoal = async (team) => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const res = await api('/api/match/goal', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ team }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || 'Failed to update score');
      }

      if (onGoalScored) {
        onGoalScored(data);
      }
    } catch (err) {
      console.error('Goal increment error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex gap-4 w-full max-w-lg mx-auto mt-2">
      <button
        onClick={() => handleGoal('home')}
        disabled={submitting}
        className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 py-3 px-4 rounded-sm font-mono text-xs font-bold uppercase transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] active:scale-95 cursor-pointer disabled:opacity-50"
      >
        <PlusCircle className="w-4 h-4" />
        <span>+ Goal ({homeTeamName})</span>
      </button>

      <button
        onClick={() => handleGoal('away')}
        disabled={submitting}
        className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 py-3 px-4 rounded-sm font-mono text-xs font-bold uppercase transition-all active:scale-95 cursor-pointer disabled:opacity-50"
      >
        <PlusCircle className="w-4 h-4 text-emerald-400" />
        <span>+ Goal ({awayTeamName})</span>
      </button>
    </div>
  );
}
