import React, { useState, useEffect } from 'react';
import { Scan, AlertTriangle, ShieldCheck, Bug } from 'lucide-react';

interface Module {
  id: number;
  name: string;
  status: 'SECURE' | 'TAMPERED' | 'SCANNING';
  integrity: number;
}

export const SecuritySimulation: React.FC = () => {
  const [modules, setModules] = useState<Module[]>([
    { id: 1, name: 'libil2cpp.so', status: 'SECURE', integrity: 100 },
    { id: 2, name: 'global-metadata.dat', status: 'SECURE', integrity: 100 },
    { id: 3, name: 'Memory Layout', status: 'SECURE', integrity: 100 },
    { id: 4, name: 'Overlay Detection', status: 'SECURE', integrity: 100 },
  ]);

  const [scanActive, setScanActive] = useState(false);

  const startScan = () => {
    setScanActive(true);
    setModules(prev => prev.map(m => ({ ...m, status: 'SCANNING' })));

    // Simulate scanning process
    setTimeout(() => {
      setModules(prev => prev.map(m => ({ ...m, status: 'SECURE' })));
      setScanActive(false);
    }, 2000);
  };

  const simulateTamper = () => {
    setScanActive(true);
    setModules(prev => prev.map(m => ({ ...m, status: 'SCANNING' })));
    
    setTimeout(() => {
        setModules(prev => [
            { ...prev[0], status: 'SECURE' },
            { ...prev[1], status: 'SECURE' },
            { ...prev[2], status: 'TAMPERED', integrity: 88 }, // Memory tamper detected
            { ...prev[3], status: 'SECURE' },
        ]);
        setScanActive(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-700 pb-4 flex justify-between items-start">
        <div>
            <h2 className="text-2xl font-bold text-white mb-2">Integrity Verification</h2>
            <p className="text-zinc-400">
            Anti-cheat systems continuously scan the application's memory map for anomalies, checksum mismatches, or unauthorized hooks.
            </p>
        </div>
        <button 
            onClick={startScan}
            disabled={scanActive}
            className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded text-sm font-bold text-white transition-colors"
        >
            <Scan className="w-4 h-4 mr-2" />
            Run Integrity Check
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
            {modules.map(mod => (
                <div key={mod.id} className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-zinc-900 rounded">
                            <Code className="w-5 h-5 text-zinc-400" />
                        </div>
                        <div>
                            <div className="text-sm font-mono text-zinc-300">{mod.name}</div>
                            <div className="text-xs text-zinc-500">Hash: SHA-256 Verified</div>
                        </div>
                    </div>
                    <div className="flex items-center">
                        {mod.status === 'SCANNING' && <span className="text-yellow-500 text-xs animate-pulse">Scanning...</span>}
                        {mod.status === 'SECURE' && <ShieldCheck className="w-5 h-5 text-emerald-500" />}
                        {mod.status === 'TAMPERED' && <AlertTriangle className="w-5 h-5 text-red-500" />}
                    </div>
                </div>
            ))}
        </div>

        <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800 flex flex-col justify-between">
             <div>
                <h4 className="font-bold text-white mb-4">Simulate Attack Vector</h4>
                <p className="text-sm text-zinc-400 mb-6">
                    Attempts to "hook" functions or modify memory addresses change the file signature or memory checksum, triggering the integrity alarm.
                </p>
             </div>
             
             <button
                onClick={simulateTamper}
                disabled={scanActive}
                className="w-full py-3 border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded font-mono text-sm transition-colors flex items-center justify-center"
             >
                <Bug className="w-4 h-4 mr-2" />
                Simulate Memory Hook
             </button>

             {modules.some(m => m.status === 'TAMPERED') && (
                 <div className="mt-4 bg-red-900/20 border border-red-500/50 p-3 rounded text-red-400 text-xs font-mono">
                    ALERT: Memory mismatch detected at address 0x44F01A. Checksum validation failed. Account flagged.
                 </div>
             )}
        </div>
      </div>
    </div>
  );
};

// Icon helper since 'Code' was used but not imported in this specific snippet in previous component, adding here for safety
const Code: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);