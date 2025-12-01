import { RefreshCw, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';
import { useGameStore } from '../../store/gameStore';

export function ProtocolResetPanel() {
    const phase = useGameStore((state) => state.phase);

    // Placeholder data for now
    const realityCoherence = 100; // 100% means stable, lower means ready to reset
    const canReset = phase >= 12 || realityCoherence < 50; // Example logic

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-serif font-bold text-starlight-100">Protocol Reset</h2>
                <div className="text-xs font-mono text-starlight-500 uppercase tracking-widest">
                    System Stability: {realityCoherence}%
                </div>
            </div>

            {/* Main Reset Card */}
            <div className="relative overflow-hidden rounded-xl border border-neon-magenta/30 bg-void-900 p-8">
                <div className="absolute inset-0 bg-neon-magenta/5" />

                <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                    <div className="p-4 rounded-full bg-void-950 border border-neon-magenta/50 shadow-[0_0_30px_rgba(255,0,255,0.2)]">
                        <RefreshCw className="w-12 h-12 text-neon-magenta animate-spin-slow" />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold text-starlight-100 mb-2">Initiate Reality Collapse</h3>
                        <p className="text-starlight-400 max-w-md mx-auto">
                            Reset the simulation to gain <span className="text-neon-magenta font-bold">Prestige Currency</span> and permanent multipliers.
                            Current run progress will be archived.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
                        <div className="p-4 rounded-lg bg-void-950 border border-white/5">
                            <div className="text-xs text-starlight-500 uppercase tracking-widest mb-1">Current Multiplier</div>
                            <div className="text-xl font-mono text-neon-cyan">x1.00</div>
                        </div>
                        <div className="p-4 rounded-lg bg-void-950 border border-white/5">
                            <div className="text-xs text-starlight-500 uppercase tracking-widest mb-1">Next Run</div>
                            <div className="text-xl font-mono text-neon-magenta">x1.00</div>
                        </div>
                    </div>

                    <button
                        disabled={!canReset}
                        className={clsx(
                            "px-8 py-4 rounded-lg font-bold text-lg transition-all flex items-center gap-3",
                            canReset
                                ? "bg-neon-magenta text-void-950 hover:bg-white hover:shadow-[0_0_20px_rgba(255,0,255,0.5)]"
                                : "bg-void-950 text-starlight-500 border border-white/10 cursor-not-allowed opacity-50"
                        )}
                    >
                        <AlertTriangle className="w-6 h-6" />
                        <span>EXECUTE RESET PROTOCOL</span>
                    </button>

                    {!canReset && (
                        <p className="text-xs text-red-400 font-mono">
                            ERROR: Reality matrix too stable. Collapse unavailable.
                        </p>
                    )}
                </div>
            </div>

            {/* Statistics / Lore Placeholder */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-void-900 border border-white/5">
                    <h4 className="text-sm font-bold text-starlight-100 mb-4 flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 text-starlight-500" />
                        Run Statistics
                    </h4>
                    <div className="space-y-2 text-sm font-mono text-starlight-400">
                        <div className="flex justify-between">
                            <span>Time Elapsed:</span>
                            <span className="text-starlight-100">00:00:00</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Highest Phase:</span>
                            <span className="text-starlight-100">{phase}</span>
                        </div>
                    </div>
                </div>

                <div className="p-6 rounded-xl bg-void-900 border border-white/5 opacity-60">
                    <h4 className="text-sm font-bold text-starlight-100 mb-4">Deep Protocol</h4>
                    <p className="text-xs text-starlight-500 italic">
                        [ENCRYPTED] Requires 1 successful reset to decrypt.
                    </p>
                </div>
            </div>
        </div>
    );
}
