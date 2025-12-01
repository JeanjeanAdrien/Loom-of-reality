import { useGameStore } from '../../store/gameStore';
import { UPGRADES } from '../../config/upgrades';
import { formatNumber } from '../../utils/format';
import { clsx } from 'clsx';
import { ArrowUpCircle, Lock, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface UpgradePanelProps {
    categoryFilter?: string | string[];
}

export function UpgradePanel({ categoryFilter }: UpgradePanelProps) {
    const upgrades = useGameStore((state) => state.upgrades);
    const buyUpgrade = useGameStore((state) => state.buyUpgrade);
    const resources = useGameStore((state) => state.resources);
    const phase = useGameStore((state) => state.phase);

    const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
        'human': true,
        'ai': true,
        'robotics': false,
        'synergy': false,
        'supertech': false,
        'reality': false
    });

    const toggleCategory = (category: string) => {
        setExpandedCategories(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    // Group upgrades by category
    const upgradesByCategory: Record<string, string[]> = {
        'human': [],
        'ai': [],
        'robotics': [],
        'synergy': [],
        'supertech': [],
        'reality': []
    };

    Object.entries(UPGRADES).forEach(([id, upgrade]) => {
        if (upgrade.phase <= phase + 1) { // Show next phase upgrades as locked
            const category = upgrade.category || 'human';

            // Filter by category if prop is provided
            if (categoryFilter) {
                const categories = Array.isArray(categoryFilter) ? categoryFilter : [categoryFilter];
                if (!categories.includes(category)) return;
            }

            if (upgradesByCategory[category]) {
                upgradesByCategory[category].push(id);
            }
        }
    });

    const renderUpgradeItem = (id: string) => {
        const upgrade = UPGRADES[id];
        const isPurchased = upgrades.includes(id); // Check if ID is in the purchased list
        const isLocked = upgrade.phase > phase;

        if (isPurchased) return null; // Hide purchased upgrades for now

        // Calculate affordability
        const costs = Object.entries(upgrade.cost).map(([resId, amount]) => ({
            resId,
            amount
        }));

        const canAfford = costs.every(({ resId, amount }) => (resources[resId] || 0) >= amount);

        return (
            <div
                key={id}
                className={clsx(
                    "group relative flex items-center justify-between p-4 rounded-lg border transition-all duration-200",
                    isLocked
                        ? "bg-void-900/50 border-white/5 opacity-70"
                        : "bg-void-900 border-white/10 hover:border-white/20 hover:bg-void-800"
                )}
            >
                <div className="flex items-center gap-4">
                    <div className={clsx(
                        "p-2 rounded-md",
                        isLocked ? "bg-void-950 text-starlight-500" : "bg-void-950 text-neon-cyan"
                    )}>
                        {isLocked ? <Lock className="w-5 h-5" /> : <ArrowUpCircle className="w-5 h-5" />}
                    </div>

                    <div>
                        <h4 className={clsx("font-bold text-sm", isLocked ? "text-starlight-500" : "text-starlight-100")}>
                            {isLocked ? "Encrypted Signal" : upgrade.name}
                        </h4>
                        <p className="text-xs text-starlight-500 max-w-[300px]">
                            {isLocked ? "[REDACTED UNTIL FURTHER EVOLUTION]" : upgrade.description}
                        </p>
                    </div>
                </div>

                {!isLocked && (
                    <button
                        onClick={() => buyUpgrade(id)}
                        disabled={!canAfford}
                        className={clsx(
                            "px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all flex flex-col items-end gap-1",
                            canAfford
                                ? "bg-starlight-100 text-void-950 hover:bg-white hover:scale-105"
                                : "bg-void-950 text-starlight-500 cursor-not-allowed border border-white/5"
                        )}
                    >
                        {costs.map(({ resId, amount }) => (
                            <span key={resId}>{formatNumber(amount)} {resId.toUpperCase()}</span>
                        ))}
                    </button>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-serif font-bold text-starlight-100">Neural Enhancements</h2>
            </div>

            <div className="space-y-4">
                {Object.entries(upgradesByCategory).map(([category, upgradeIds]) => {
                    if (upgradeIds.length === 0) return null;

                    const isExpanded = expandedCategories[category];
                    const title = category.charAt(0).toUpperCase() + category.slice(1) + " Systems";

                    return (
                        <div key={category} className="space-y-2">
                            <button
                                onClick={() => toggleCategory(category)}
                                className="flex items-center gap-2 text-sm font-mono text-starlight-400 hover:text-starlight-100 transition-colors w-full text-left"
                            >
                                {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                                <span className="uppercase tracking-widest">{title}</span>
                                <div className="h-[1px] flex-1 bg-white/10 ml-4" />
                            </button>

                            {isExpanded && (
                                <div className="space-y-2 pl-2 animate-fade-in">
                                    {upgradeIds.map(renderUpgradeItem)}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
