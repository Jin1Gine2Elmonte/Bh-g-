import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';

export const ValidationDemo: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [clientValue, setClientValue] = useState(100);
  const [serverValue, setServerValue] = useState(100);
  const [isSyncing, setIsSyncing] = useState(false);

  const addLog = (msg: string) => setLogs(prev => [msg, ...prev].slice(0, 5));

  const handleSafeAction = () => {
    // Legitimate action
    setIsSyncing(true);
    const damage = 10;
    addLog(`CLIENT: Hit enemy for ${damage} damage.`);
    
    // Simulate network delay
    setTimeout(() => {
      setClientValue(v => Math.max(0, v - damage));
      setServerValue(v => Math.max(0, v - damage));
      addLog(`SERVER: Validate (Weapon=BasePistol, DMG=10). ACCEPTED.`);
      setIsSyncing(false);
    }, 600);
  };

  const handleHackAction = () => {
    // Hacked action attempting to modify memory
    setIsSyncing(true);
    const fakeDamage = 9999;
    
    // Client "thinks" it did massive damage
    setClientValue(0); 
    addLog(`CLIENT: [INJECTED] Hit enemy for ${fakeDamage} damage.`);

    setTimeout(() => {
      // Server rejects logic
      addLog(`SERVER: Validate (Weapon=BasePistol, DMG=${fakeDamage}). REJECTED: Impossible value.`);
      addLog(`SERVER: Sync Correction sent to Client.`);
      
      // Rollback client
      setClientValue(serverValue);
      setIsSyncing(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-700 pb-4">
        <h2 className="text-2xl font-bold text-white mb-2">Server Authority Model</h2>
        <p className="text-zinc-400">
          In competitive multiplayer, the Client is never trusted. "Injectors" that modify local memory (e.g., changing damage values) fail because the Server runs its own simulation and rejects impossible inputs.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Client View */}
        <div className="bg-zinc-950 p-6 rounded-lg border border-zinc-800 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 rounded-t-lg"></div>
          <h3 className="text-blue-400 font-bold mb-4 flex justify-between">
            <span>CLIENT STATE</span>
            <span className="text-xs text-zinc-500 font-mono uppercase">Local Memory</span>
          </h3>
          
          <div className="mb-6">
             <div className="text-zinc-400 text-sm mb-1">Target HP</div>
             <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-300" 
                  style={{ width: `${clientValue}%` }}
                ></div>
             </div>
             <div className="text-right font-mono text-xl mt-1">{clientValue}/100</div>
          </div>

          <div className="space-y-3">
             <button 
                onClick={handleSafeAction}
                disabled={isSyncing}
                className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded text-sm border border-zinc-700 transition-colors"
             >
                Normal Attack
             </button>
             <button 
                onClick={handleHackAction}
                disabled={isSyncing}
                className="w-full py-2 bg-red-900/30 hover:bg-red-900/50 text-red-400 border border-red-900/50 rounded text-sm transition-colors"
             >
                Inject Damage (9999)
             </button>
          </div>
        </div>

        {/* Server View */}
        <div className="bg-zinc-950 p-6 rounded-lg border border-zinc-800 relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 rounded-t-lg"></div>
          <h3 className="text-emerald-400 font-bold mb-4 flex justify-between">
            <span>SERVER STATE</span>
            <span className="text-xs text-zinc-500 font-mono uppercase">Authoritative Source</span>
          </h3>

           <div className="mb-6">
             <div className="text-zinc-400 text-sm mb-1">Target HP</div>
             <div className="w-full bg-zinc-800 h-4 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-600 h-full transition-all duration-300" 
                  style={{ width: `${serverValue}%` }}
                ></div>
             </div>
             <div className="text-right font-mono text-xl mt-1">{serverValue}/100</div>
          </div>

          <div className="bg-zinc-900 p-3 rounded h-32 overflow-y-auto font-mono text-xs text-zinc-400 border border-zinc-800">
             {logs.length === 0 && <span className="opacity-50">Waiting for packets...</span>}
             {logs.map((log, i) => (
               <div key={i} className={`mb-1 ${log.includes('REJECTED') ? 'text-red-400' : log.includes('ACCEPTED') ? 'text-emerald-400' : ''}`}>
                 {log}
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};