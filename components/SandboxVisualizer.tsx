import React, { useState } from 'react';
import { Box, ArrowRight, ShieldAlert, FileCode } from 'lucide-react';

export const SandboxVisualizer: React.FC = () => {
  const [attemptState, setAttemptState] = useState<'IDLE' | 'ATTEMPTING' | 'BLOCKED'>('IDLE');

  const handleInjectAttempt = () => {
    setAttemptState('ATTEMPTING');
    setTimeout(() => {
      setAttemptState('BLOCKED');
    }, 1500);
  };

  const reset = () => setAttemptState('IDLE');

  return (
    <div className="space-y-6">
      <div className="border-b border-zinc-700 pb-4">
        <h2 className="text-2xl font-bold text-white mb-2">OS Sandboxing Architecture</h2>
        <p className="text-zinc-400">
          Modern mobile operating systems (Android/iOS) assign a unique User ID (UID) to each application.
          This creates a kernel-level barrier, preventing one app from reading or writing to the memory space of another.
        </p>
      </div>

      <div className="relative h-80 bg-zinc-950 rounded-lg border border-zinc-800 overflow-hidden p-8 flex items-center justify-between">
        
        {/* Attacker Process */}
        <div className="flex flex-col items-center z-10">
          <div className="w-32 h-32 bg-red-900/20 border-2 border-red-500 rounded-lg flex flex-col items-center justify-center relative">
            <span className="absolute top-2 left-2 text-xs font-mono text-red-500">UID: 10052</span>
            <FileCode className="w-10 h-10 text-red-500 mb-2" />
            <span className="font-bold text-red-400">External Script</span>
          </div>
          <div className="mt-4">
             <button 
                onClick={handleInjectAttempt}
                disabled={attemptState !== 'IDLE'}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded text-sm font-bold transition-colors"
             >
                {attemptState === 'IDLE' ? 'Attempt Access' : 'Executing...'}
             </button>
          </div>
        </div>

        {/* Visual Connection */}
        <div className="flex-1 h-2 bg-zinc-800 mx-4 relative rounded-full">
           {attemptState !== 'IDLE' && (
             <div className={`absolute top-0 left-0 h-full bg-red-500 rounded-full transition-all duration-1000 ${attemptState === 'BLOCKED' ? 'w-2/3' : 'w-full'}`} />
           )}
           
           {attemptState === 'BLOCKED' && (
             <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 -translate-y-1/2">
                <div className="bg-zinc-950 border border-emerald-500 text-emerald-500 px-3 py-1 rounded shadow-xl flex items-center">
                    <ShieldAlert className="w-4 h-4 mr-2" />
                    ACCESS DENIED
                </div>
             </div>
           )}
        </div>

        {/* Target App */}
        <div className="flex flex-col items-center z-10">
           <div className="w-32 h-32 bg-emerald-900/20 border-2 border-emerald-500 rounded-lg flex flex-col items-center justify-center relative shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <span className="absolute top-2 left-2 text-xs font-mono text-emerald-500">UID: 10148</span>
            <Box className="w-10 h-10 text-emerald-500 mb-2" />
            <span className="font-bold text-emerald-400">Game Process</span>
          </div>
          <div className="mt-4">
             <div className="text-xs text-zinc-500 font-mono text-center">
                Memory Protected<br/>by Kernel
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-zinc-800/50 rounded border border-zinc-700">
           <h4 className="font-bold text-emerald-400 mb-2">Memory Isolation</h4>
           <p className="text-sm text-zinc-400">
             The OS Kernel prevents memory mapping across process boundaries without explicit debug permissions (which require Root access or a debuggable APK).
           </p>
        </div>
        <div className="p-4 bg-zinc-800/50 rounded border border-zinc-700">
           <h4 className="font-bold text-emerald-400 mb-2">ptrace() Restrictions</h4>
           <p className="text-sm text-zinc-400">
             System calls like `ptrace` (used for injection) are heavily restricted by SELinux policies on modern Android versions, blocking unauthorized attachments.
           </p>
        </div>
      </div>
      
      {attemptState === 'BLOCKED' && (
        <button onClick={reset} className="text-sm text-zinc-500 underline hover:text-white">Reset Simulation</button>
      )}
    </div>
  );
};