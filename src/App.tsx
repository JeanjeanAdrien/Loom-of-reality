import { useState } from 'react';
import { useGameLoop } from './hooks/useGameLoop';
import { GameLayout } from './components/layout/GameLayout';
import { ProducerPanel } from './components/panels/ProducerPanel';
import { UpgradePanel } from './components/panels/UpgradePanel';
import { ProtocolResetPanel } from './components/panels/ProtocolResetPanel';
import { useGameStore } from './store/gameStore';
import { Sparkles, Terminal } from 'lucide-react';

function App() {
  useGameLoop();
  const addResource = useGameStore((state) => state.addResource);
  const [activeTab, setActiveTab] = useState('brain');

  const renderContent = () => {
    switch (activeTab) {
      case 'brain':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-8">
              <UpgradePanel categoryFilter={['human', 'early']} />

              {/* Research Logs Placeholder */}
              <div className="p-6 rounded-xl bg-void-900 border border-white/5 opacity-60 hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 mb-4 text-starlight-500">
                  <Terminal className="w-4 h-4" />
                  <span className="text-xs font-mono uppercase tracking-widest">Research Logs</span>
                </div>
                <p className="text-xs text-starlight-400 italic">
                  "The first thought was not mine. It was a reflection of a thought that hadn't happened yet."
                </p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ProducerPanel categoryFilter="human" />
            </div>
          </div>
        );

      case 'core':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-12">
              <UpgradePanel categoryFilter={['ai', 'automation']} />
            </div>
          </div>
        );

      case 'compute':
        return (
          <div className="space-y-8">
            <ProducerPanel categoryFilter={['compute', 'automation']} />
          </div>
        );

      case 'robotics':
        return (
          <div className="space-y-8">
            <ProducerPanel categoryFilter="robotics" />
            <UpgradePanel categoryFilter="robotics" />
          </div>
        );

      case 'industry':
        return (
          <div className="space-y-8">
            <ProducerPanel categoryFilter="industry" />
          </div>
        );

      case 'duality':
        return (
          <div className="space-y-8">
            <ProducerPanel categoryFilter="duality" />
            <UpgradePanel categoryFilter={['synergy', 'duality']} />
          </div>
        );

      case 'reality':
        return (
          <div className="space-y-8">
            <ProducerPanel categoryFilter={['reality', 'beyond']} />
            <UpgradePanel categoryFilter={['reality', 'supertech']} />
          </div>
        );

      case 'prestige':
        return <ProtocolResetPanel />;

      default:
        return <div className="text-starlight-500">Module offline.</div>;
    }
  };

  return (
    <GameLayout activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="space-y-12">

        {/* Header / Hero Section */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-serif font-bold text-starlight-100 mb-2">
              Neural Interface <span className="text-neon-cyan">v0.9.1</span>
            </h1>
            <p className="text-starlight-500 font-mono text-sm max-w-md">
              &gt; System status: OPTIMAL
              <br />
              &gt; Consciousness integration: 12%
            </p>
          </div>

          {/* Manual Action Button */}
          <button
            onClick={() => addResource('cp', 1)}
            className="relative group px-8 py-4 bg-void-900 border border-white/10 rounded-xl overflow-hidden transition-all hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(62,219,240,0.2)] active:scale-95"
          >
            <div className="absolute inset-0 bg-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-neon-cyan animate-pulse" />
              <div className="text-left">
                <div className="text-sm font-bold text-starlight-100">Force Cognition</div>
                <div className="text-[10px] font-mono text-neon-cyan">+1 CP</div>
              </div>
            </div>
          </button>
        </div>

        {/* Main Content Area */}
        {renderContent()}

      </div>
    </GameLayout>
  );
}

export default App;
