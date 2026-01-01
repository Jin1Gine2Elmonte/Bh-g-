import React, { useState } from 'react';
import { Shield, Lock, Activity, Server, Smartphone, AlertTriangle, Terminal, Code } from 'lucide-react';
import { SecuritySimulation } from './components/SecuritySimulation';
import { SandboxVisualizer } from './components/SandboxVisualizer';
import { ValidationDemo } from './components/ValidationDemo';

enum Tab {
  SANDBOX = 'SANDBOX',
  VALIDATION = 'VALIDATION',
  ANTI_CHEAT = 'ANTI_CHEAT'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SANDBOX);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="h-8 w-8 text-emerald-500" />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">SENTINEL ARCHITECT</h1>
              <p className="text-xs text-zinc-400 font-mono">SYSTEM INTEGRITY EDUCATIONAL SUITE</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
             <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded text-xs text-emerald-400 font-mono flex items-center">
                <Activity className="w-3 h-3 mr-1" />
                SYSTEM SECURE
             </span>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Nav */}
          <nav className="space-y-2 lg:col-span-1">
            <button
              onClick={() => setActiveTab(Tab.SANDBOX)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === Tab.SANDBOX 
                  ? 'bg-zinc-800 text-emerald-400 border-l-4 border-emerald-500 shadow-lg' 
                  : 'hover:bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-5 h-5" />
              <div className="text-left">
                <span className="block font-semibold">Android Sandbox</span>
                <span className="text-xs opacity-70">Process Isolation Logic</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab(Tab.VALIDATION)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === Tab.VALIDATION 
                  ? 'bg-zinc-800 text-emerald-400 border-l-4 border-emerald-500 shadow-lg' 
                  : 'hover:bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              <Server className="w-5 h-5" />
              <div className="text-left">
                <span className="block font-semibold">Server Authority</span>
                <span className="text-xs opacity-70">State Validation</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab(Tab.ANTI_CHEAT)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === Tab.ANTI_CHEAT 
                  ? 'bg-zinc-800 text-emerald-400 border-l-4 border-emerald-500 shadow-lg' 
                  : 'hover:bg-zinc-900 text-zinc-400 hover:text-white'
              }`}
            >
              <Lock className="w-5 h-5" />
              <div className="text-left">
                <span className="block font-semibold">Integrity Checks</span>
                <span className="text-xs opacity-70">Heuristic Analysis</span>
              </div>
            </button>
            
            <div className="mt-8 p-4 bg-zinc-900/50 rounded-lg border border-zinc-800">
              <h3 className="text-sm font-semibold text-zinc-300 mb-2 flex items-center">
                <Terminal className="w-4 h-4 mr-2" />
                System Log
              </h3>
              <div className="font-mono text-xs text-zinc-500 space-y-1">
                <p>> Initializing core...</p>
                <p>> Loading security modules...</p>
                <p>> Monitoring active processes...</p>
                <p className="text-emerald-500">> Ready.</p>
              </div>
            </div>
          </nav>

          {/* Content Area */}
          <div className="lg:col-span-3">
            <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-6 min-h-[600px] shadow-2xl">
              {activeTab === Tab.SANDBOX && <SandboxVisualizer />}
              {activeTab === Tab.VALIDATION && <ValidationDemo />}
              {activeTab === Tab.ANTI_CHEAT && <SecuritySimulation />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;