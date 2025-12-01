import { useGameStore } from '../../store/gameStore';
import { formatNumber } from '../../utils/format';
import { RESOURCES } from '../../config/resources';
import { clsx } from 'clsx';
import {
    Cpu,
    Database,
    Zap,
    Atom,
    Brain,
    Layers,
    Box,
    Activity
} from 'lucide-react';

const RESOURCE_ICONS: Record<string, any> = {
    cp: Brain,
    pp: Cpu,
    rp: Box,
    qm: Atom,
    ie: Zap,
    da: Layers,
    pm: Activity,
    // Add more as needed
};

export function TopResourceBar() {
    const resources = useGameStore((state) => state.resources);

    // Group resources for display
    const coreResources = ['cp', 'pp', 'rp'];
    const advancedResources = ['qm', 'ie', 'da', 'pm'];

    return (
        <div className="fixed top-0 left-0 right-0 h-16 bg-void-950 border-b border-white/10 flex items-center px-6 z-50 shadow-2xl">
            <div className="flex items-center gap-8 w-full max-w-7xl mx-auto">

                {/* Core Resources */}
                <div className="flex items-center gap-6 border-r border-white/10 pr-8">
                    {coreResources.map((id) => {
                        const resource = RESOURCES[id];
                        const Icon = RESOURCE_ICONS[id] || Database;
                        const amount = resources[id] || 0;

                        if (!resource) return null;

                        return (
                            <div key={id} className="group flex items-center gap-3 cursor-help relative">
                                <div className={clsx(
                                    "p-1.5 rounded-lg bg-void-900 border border-white/10 transition-colors",
                                    "group-hover:border-neon-cyan/50"
                                )}>
                                    <Icon className="w-4 h-4 text-starlight-300 group-hover:text-neon-cyan transition-colors" />
                                </div>
                                <div>
                                    <div className="text-sm font-mono font-bold text-starlight-100 group-hover:text-white transition-colors">
                                        {formatNumber(amount)}
                                    </div>
                                    <div className="text-[10px] uppercase tracking-wider text-starlight-500 font-semibold">
                                        {resource.name}
                                    </div>
                                </div>

                                {/* Tooltip */}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 p-3 bg-void-900 border border-white/10 rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 shadow-xl">
                                    <div className="text-xs text-starlight-100 font-bold mb-1">{resource.name}</div>
                                    <div className="text-[10px] text-starlight-500">{resource.description}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Advanced Resources */}
                <div className="flex items-center gap-6">
                    {advancedResources.map((id) => {
                        const resource = RESOURCES[id];
                        const Icon = RESOURCE_ICONS[id] || Atom;
                        const amount = resources[id] || 0;

                        // Only show if discovered (amount > 0 for now, or check unlock condition later)
                        if (!resource || amount <= 0) return null;

                        return (
                            <div key={id} className="group flex items-center gap-3 cursor-help relative">
                                <div className={clsx(
                                    "p-1.5 rounded-lg bg-void-900 border border-white/10 transition-colors",
                                    "group-hover:border-neon-magenta/50"
                                )}>
                                    <Icon className="w-4 h-4 text-starlight-300 group-hover:text-neon-magenta transition-colors" />
                                </div>
                                <div>
                                    <div className="text-sm font-mono font-bold text-starlight-100 group-hover:text-white transition-colors">
                                        {formatNumber(amount)}
                                    </div>
                                    <div className="text-[10px] uppercase tracking-wider text-starlight-500 font-semibold">
                                        {resource.name}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
