import { useGameStore } from '../../store/gameStore';
import { PRODUCERS } from '../../config/producers';
import { formatNumber } from '../../utils/format';
import { calculateProducerCost } from '../../utils/cost';
import { clsx } from 'clsx';
import {
    Cpu,
    Zap,
    Server,
    Atom,
    Box,
    Activity,
    Layers
} from 'lucide-react';

const ICONS: Record<string, any> = {
    computeNode: Cpu,
    scriptRunner: Zap,
    serverFarm: Server,
    quantumReactor: Atom,
    zeroPointEngine: Activity,
    paradoxEngine: Layers,
};

interface ProducerPanelProps {
    categoryFilter?: string | string[];
}

export function ProducerPanel({ categoryFilter }: ProducerPanelProps) {
    const producers = useGameStore((state) => state.producers);
    const buyProducer = useGameStore((state) => state.buyProducer);
    const resources = useGameStore((state) => state.resources);
    const phase = useGameStore((state) => state.phase);

    // Filter producers based on phase and category
    const visibleProducers = Object.entries(PRODUCERS).filter(([_, producer]) => {
        const phaseMatch = producer.phase <= phase;

        if (!categoryFilter) return phaseMatch;

        const categories = Array.isArray(categoryFilter) ? categoryFilter : [categoryFilter];
        const categoryMatch = categories.includes(producer.category);

        return phaseMatch && categoryMatch;
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-serif font-bold text-starlight-100">Production Units</h2>
                <div className="text-xs font-mono text-starlight-500 uppercase tracking-widest">
                    Systems Online: {visibleProducers.length}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {visibleProducers.map(([id, producer]) => {
                    const count = producers[id] || 0;



                    // ... imports

                    // Calculate costs for all required resources
                    const costs = Object.entries(producer.cost).map(([resId, _]) => ({
                        resId,
                        amount: calculateProducerCost(producer, count, resId)
                    }));

                    // Check if can afford ALL costs
                    const canAfford = costs.every(({ resId, amount }) => (resources[resId] || 0) >= amount);

                    const Icon = ICONS[id] || Box;

                    // Determine border color based on category
                    const borderColor =
                        producer.category === 'compute' ? 'group-hover:border-neon-cyan/50' :
                            producer.category === 'robotics' ? 'group-hover:border-neon-yellow/50' :
                                producer.category === 'industry' ? 'group-hover:border-neon-cyan/50' :
                                    producer.category === 'duality' ? 'group-hover:border-neon-magenta/50' :
                                        'group-hover:border-white/20';

                    const iconColor =
                        producer.category === 'compute' ? 'text-neon-cyan' :
                            producer.category === 'robotics' ? 'text-neon-yellow' :
                                producer.category === 'industry' ? 'text-neon-cyan' :
                                    producer.category === 'duality' ? 'text-neon-magenta' :
                                        'text-starlight-100';

                    return (
                        <div
                            key={id}
                            className={clsx(
                                "group relative bg-void-800 border border-white/5 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                                borderColor
                            )}
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className={clsx("p-2 rounded-lg bg-void-900 border border-white/10", iconColor)}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-starlight-100">{producer.name}</h3>
                                        <div className="text-xs text-starlight-500 font-mono">Lvl {count}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Description */}
                            <p className="text-xs text-starlight-400 mb-4 h-8 line-clamp-2">
                                {producer.description}
                            </p>

                            {/* Stats */}
                            <div className="flex items-center gap-4 mb-4 text-xs font-mono text-starlight-300 bg-void-900/50 p-2 rounded-lg">
                                {Object.entries(producer.production).map(([resId, amount]) => (
                                    <div key={resId} className="flex items-center gap-1.5">
                                        <Zap className="w-3 h-3 text-neon-yellow" />
                                        <span>+{formatNumber(amount)} {resId.toUpperCase()}/s</span>
                                    </div>
                                ))}
                            </div>

                            {/* Buy Button */}
                            <button
                                onClick={() => buyProducer(id)}
                                disabled={!canAfford}
                                className={clsx(
                                    "w-full py-2.5 px-4 rounded-lg font-bold text-sm transition-all flex flex-col items-center justify-center gap-1 group/btn",
                                    canAfford
                                        ? "bg-void-900 border border-white/10 hover:bg-starlight-100 hover:text-void-950 hover:border-starlight-100"
                                        : "bg-void-950 border border-white/5 text-starlight-500 cursor-not-allowed opacity-50"
                                )}
                            >
                                <span>Initialize</span>
                                <div className="flex items-center gap-2 font-mono text-xs opacity-80">
                                    {costs.map(({ resId, amount }) => (
                                        <span key={resId}>{formatNumber(amount)} {resId.toUpperCase()}</span>
                                    ))}
                                </div>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
