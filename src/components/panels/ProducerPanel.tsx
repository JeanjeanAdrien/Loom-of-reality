import { useGameStore } from '../../store/gameStore';
import { PRODUCERS } from '../../config/producers';
import { formatNumber } from '../../utils/format';
import { AssetLoader } from '../../utils/assetLoader';
import { clsx } from 'clsx';
import { Hammer, Zap, BookOpen } from 'lucide-react';

const FALLBACK_ICONS: Record<string, any> = {
    timeAnchor: Hammer,
    threadSpinner: Zap,
    storyLoom: BookOpen,
};

export function ProducerPanel() {
    const producers = useGameStore((state) => state.producers);
    const resources = useGameStore((state) => state.resources);
    const buyProducer = useGameStore((state) => state.buyProducer);

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center gap-3 mb-4">
                <h2 className="text-2xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-starlight-100 to-nebula-300">
                    Construct
                </h2>
                <div className="h-px flex-1 bg-gradient-to-r from-nebula-500/50 to-transparent" />
            </div>

            {Object.values(PRODUCERS).map((producer) => {
                const FallbackIcon = FALLBACK_ICONS[producer.id] || Hammer;
                const count = producers[producer.id] || 0;
                const costMultiplier = Math.pow(producer.costScaling, count);
                const iconUrl = AssetLoader.getProducerIcon(producer.id);

                // Calculate current cost
                const currentCost = Object.entries(producer.cost).reduce((acc, [resId, baseCost]) => {
                    acc[resId] = baseCost * costMultiplier;
                    return acc;
                }, {} as Record<string, number>);

                // Check affordability
                const canAfford = Object.entries(currentCost).every(([resId, cost]) => {
                    return (resources[resId] || 0) >= cost;
                });

                return (
                    <button
                        key={producer.id}
                        onClick={() => buyProducer(producer.id)}
                        disabled={!canAfford}
                        className={clsx(
                            "group relative flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300 overflow-hidden",
                            canAfford
                                ? "bg-void-900/60 border-white/10 hover:border-nebula-500/50 hover:bg-void-800 hover:shadow-[0_0_25px_rgba(124,58,237,0.15)] hover:-translate-y-0.5"
                                : "bg-void-950/50 border-white/5 opacity-60 cursor-not-allowed grayscale"
                        )}
                    >
                        {/* Background Gradient for Hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-nebula-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        {/* Icon Box */}
                        <div className={clsx(
                            "relative z-10 w-14 h-14 flex-shrink-0 flex items-center justify-center rounded-lg border transition-all duration-300",
                            canAfford
                                ? "bg-void-950 border-white/10 group-hover:border-nebula-500/40 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.2)]"
                                : "bg-void-950 border-white/5"
                        )}>
                            {iconUrl ? (
                                <img src={iconUrl} alt={producer.name} className="w-full h-full object-contain p-1.5" />
                            ) : (
                                <FallbackIcon className={clsx("w-7 h-7", canAfford ? "text-nebula-400 group-hover:text-nebula-300" : "text-slate-600")} />
                            )}
                        </div>

                        {/* Info */}
                        <div className="relative z-10 flex-1 min-w-0">
                            <div className="flex justify-between items-center mb-1">
                                <h3 className="font-bold text-lg text-starlight-100 group-hover:text-white transition-colors truncate pr-2">
                                    {producer.name}
                                </h3>
                                <span className="text-2xl font-mono font-bold text-white/20 group-hover:text-white/40 transition-colors">
                                    {count}
                                </span>
                            </div>

                            <div className="text-xs text-starlight-400 mb-3 line-clamp-1">{producer.description}</div>

                            {/* Cost & Production */}
                            <div className="flex flex-wrap justify-between items-end gap-2 text-xs">
                                <div className="flex flex-wrap gap-2">
                                    {Object.entries(currentCost).map(([resId, cost]) => (
                                        <span key={resId} className={clsx(
                                            "px-2 py-0.5 rounded font-mono border",
                                            canAfford
                                                ? "bg-void-950/50 border-gold-500/30 text-gold-400"
                                                : "bg-void-950/30 border-red-500/20 text-red-400/70"
                                        )}>
                                            {formatNumber(cost)} {resId}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-nebula-400/90 font-mono font-bold">
                                    {Object.entries(producer.production).map(([resId, amount]) =>
                                        `+${formatNumber(amount)} ${resId}/s`
                                    ).join(', ')}
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar (Visual Flair) */}
                        {canAfford && (
                            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-nebula-500 via-cosmic-magenta to-nebula-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
