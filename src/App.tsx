import { useGameLoop } from './hooks/useGameLoop';
import { GameLayout } from './components/layout/GameLayout';
import { ResourcePanel } from './components/panels/ResourcePanel';
import { ProducerPanel } from './components/panels/ProducerPanel';
import { useGameStore } from './store/gameStore';
import { Anchor, Sparkles } from 'lucide-react';

function App() {
  useGameLoop();
  const addResource = useGameStore((state) => state.addResource);

  return (
    <GameLayout>
      <div className="max-w-6xl mx-auto w-full">
        <ResourcePanel />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Manual Action - Hero Button */}
            <div className="relative group transform hover:scale-[1.01] transition-all duration-300">
              {/* Background Glows */}
              <div className="absolute -inset-1 bg-gradient-to-r from-nebula-600 via-cosmic-magenta to-nebula-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-pulse-slow" />
              <div className="absolute inset-0 bg-gradient-to-r from-nebula-500/10 to-cosmic-cyan/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <button
                onClick={() => addResource('time', 1)}
                className="relative w-full py-8 bg-void-900 border border-white/10 hover:border-nebula-500/50 rounded-2xl flex items-center justify-center gap-6 transition-all active:scale-[0.98] shadow-2xl"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-nebula-500/30 blur-md rounded-full animate-pulse" />
                  <div className="relative p-4 bg-void-950 rounded-full border border-nebula-500/30 group-hover:border-nebula-400/60 transition-colors">
                    <Anchor className="w-8 h-8 text-nebula-400 group-hover:text-starlight-100 transition-colors" />
                  </div>
                </div>

                <div className="text-left">
                  <div className="text-2xl font-serif font-bold text-starlight-100 group-hover:text-white transition-colors tracking-wide">
                    Anchor Time
                  </div>
                  <div className="flex items-center gap-2 text-sm text-nebula-400 font-mono">
                    <Sparkles className="w-3 h-3" />
                    <span>+1 Time</span>
                  </div>
                </div>
              </button>
            </div>

            <ProducerPanel />
          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Weave Deck Placeholder */}
            <div className="relative overflow-hidden bg-void-900/40 border border-white/5 rounded-2xl p-8 min-h-[220px] flex flex-col items-center justify-center text-center group hover:border-white/10 transition-colors">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-nebula-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <h3 className="text-xl text-starlight-100 font-serif font-bold mb-2 relative z-10">Weave Deck</h3>
              <p className="text-sm text-starlight-400 max-w-[200px] relative z-10">Unlock Weaves to customize the laws of your timeline.</p>
              <div className="mt-6 px-4 py-1.5 bg-void-950 rounded-full border border-white/5 text-xs text-starlight-400 font-mono uppercase tracking-widest relative z-10">
                Coming Soon
              </div>
            </div>

            {/* Prestige Placeholder */}
            <div className="relative overflow-hidden bg-void-900/40 border border-white/5 rounded-2xl p-8 min-h-[220px] flex flex-col items-center justify-center text-center group hover:border-white/10 transition-colors">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <h3 className="text-xl text-starlight-100 font-serif font-bold mb-2 relative z-10">Myths & Prestige</h3>
              <p className="text-sm text-starlight-400 max-w-[200px] relative z-10">Collapse reality to harvest eternal insight.</p>
              <div className="mt-6 px-4 py-1.5 bg-void-950 rounded-full border border-white/5 text-xs text-starlight-400 font-mono uppercase tracking-widest relative z-10">
                Coming Soon
              </div>
            </div>
          </div>
        </div>
      </div>
    </GameLayout>
  );
}

export default App;
