import { useGameStore } from '../../store/gameStore';
import { RESOURCES } from '../../config/resources';
import { formatNumber } from '../../utils/format';
import { AssetLoader } from '../../utils/assetLoader';
import { Clock, Scroll, Sparkles } from 'lucide-react';

const FALLBACK_ICONS: Record<string, any> = {
    cp: Sparkles,
    pp: Clock,
    rp: Sparkles,
    qm: Sparkles,
    ie: Sparkles,
    da: Scroll,
    pm: Sparkles,
};

export function ResourcePanel() {
    const resources = useGameStore((state) => state.resources);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {Object.entries(RESOURCES).map(([id, config]) => {
                const FallbackIcon = FALLBACK_ICONS[id] || Sparkles;
                const amount = resources[id] || 0;
                const iconUrl = AssetLoader.getResourceIcon(id);

                return (
                    <div key={id} className="relative group">
                        {/* Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-nebula-500/20 to-cosmic-cyan/10 rounded-xl blur-md group-hover:blur-xl transition-all duration-500 opacity-60 group-hover:opacity-100" />

                        {/* Card Content */}
                        <div className="relative bg-void-900/80 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-nebula-500/30 shadow-lg">

                            {/* Icon Container */}
                            <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center bg-void-950 rounded-lg border border-white/5 shadow-inner overflow-hidden">
                                {iconUrl ? (
                                    <img src={iconUrl} alt={config.name} className="w-full h-full object-contain p-1 drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]" />
                                ) : (
                                    <FallbackIcon className="w-6 h-6 text-nebula-400" />
                                )}
                            </div>

                            {/* Text Info */}
                            <div className="flex-1 min-w-0">
                                <div className="text-xs text-starlight-400 uppercase tracking-widest font-bold mb-0.5 truncate">
                                    {config.name}
                                </div>
                                <div className="text-2xl font-mono font-bold text-starlight-100 tabular-nums drop-shadow-md truncate">
                                    {formatNumber(amount)}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
