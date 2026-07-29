import React, { useState } from 'react';
import { api } from '../../api';
import { UserPlus, ArrowRight, CloudUpload, CheckCircle, AlertCircle } from 'lucide-react';

export default function AddPlayerForm({ onPlayerAdded }) {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('Striker');
  const [shirtNumber, setShirtNumber] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !shirtNumber) {
      setMessage({ type: 'error', text: 'Please fill in Name and Shirt Number.' });
      return;
    }

    setSubmitting(true);
    setMessage(null);

    try {
      const res = await api('/api/squad', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          position: position,
          shirt_number: parseInt(shirtNumber, 10),
          image_url: imageUrl.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || 'Failed to add player');
      }

      setMessage({ type: 'success', text: `Added ${data.player?.name} to squad!` });
      setName('');
      setShirtNumber('');
      setImageUrl('');
      
      if (onPlayerAdded) {
        onPlayerAdded(data.player);
      }
    } catch (err) {
      console.error(err);
      setMessage({ type: 'error', text: err.message || 'An error occurred' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden relative">
      <div className="p-4 border-b border-slate-800 bg-slate-950/50">
        <div className="flex items-center gap-2 mb-0.5">
          <UserPlus className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Add Squad Member</h3>
        </div>
        <p className="text-[11px] text-slate-500">
          Register a new player to the active team database.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {message && (
          <div
            className={`p-3 rounded text-xs font-medium flex items-center gap-2 ${
              message.type === 'success'
                ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400'
                : 'bg-red-500/10 border border-red-500/30 text-red-400'
            }`}
          >
            {message.type === 'success' ? (
              <CheckCircle className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        <div className="space-y-1">
          <label className="font-mono text-[10px] uppercase font-bold text-slate-400">
            Full Name
          </label>
          <div className="bg-slate-950 border border-slate-800 focus-within:border-emerald-500 rounded p-1 transition-all">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Erling Haaland"
              className="w-full bg-transparent border-none focus:outline-none text-xs py-1 px-2 text-slate-200 placeholder:text-slate-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="font-mono text-[10px] uppercase font-bold text-slate-400">
              Position
            </label>
            <div className="bg-slate-950 border border-slate-800 focus-within:border-emerald-500 rounded p-1 transition-all">
              <select
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full bg-transparent border-none focus:outline-none text-xs py-1 px-1 text-slate-200 cursor-pointer"
              >
                <option value="Striker" className="bg-slate-900">
                  Striker
                </option>
                <option value="Midfielder" className="bg-slate-900">
                  Midfielder
                </option>
                <option value="Defender" className="bg-slate-900">
                  Defender
                </option>
                <option value="Goalkeeper" className="bg-slate-900">
                  Goalkeeper
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-mono text-[10px] uppercase font-bold text-slate-400">
              Shirt #
            </label>
            <div className="bg-slate-950 border border-slate-800 focus-within:border-emerald-500 rounded p-1 transition-all">
              <input
                type="number"
                value={shirtNumber}
                onChange={(e) => setShirtNumber(e.target.value)}
                placeholder="00"
                min="1"
                max="99"
                className="w-full bg-transparent border-none focus:outline-none text-xs py-1 px-2 text-slate-200 font-mono"
              />
            </div>
          </div>
        </div>

        <div className="space-y-1 pt-1">
          <label className="font-mono text-[10px] uppercase font-bold text-slate-400">
            Player Image URL (Optional)
          </label>
          <div className="bg-slate-950 border border-slate-800 focus-within:border-emerald-500 rounded p-1 transition-all">
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://images.example.com/player.png"
              className="w-full bg-transparent border-none focus:outline-none text-xs py-1 px-2 text-slate-200 placeholder:text-slate-600"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 mt-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold tracking-tight rounded-sm transition-all shadow-[0_0_12px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 text-xs uppercase cursor-pointer disabled:opacity-50"
        >
          <span>{submitting ? 'Adding...' : 'Add Player'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
