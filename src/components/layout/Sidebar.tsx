import { clsx } from 'clsx';
import {
    Brain,
    Cpu,
    Factory,
    Zap,
    Atom,
    Globe,
    RefreshCw,
    FileText,
    AlertTriangle
} from 'lucide-react';
import { useGameStore } from '../../store/gameStore';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const TABS = [
    { id: 'brain', label: 'Brain', icon: Brain, phase: 1, category: 'early' },
    { id: 'core', label: 'AI Core', icon: Cpu, phase: 2, category: 'early' },
    { id: 'compute', label: 'Compute Lab', icon: Factory, phase: 1, category: 'early' },

    { id: 'robotics', label: 'Robotics', icon: Zap, phase: 3, category: 'mid' },
    { id: 'industry', label: 'Industry', icon: Factory, phase: 4, category: 'mid' },
    { id: 'advanced', label: 'Advanced Tech', icon: Atom, phase: 5, category: 'mid' },
    { id: 'duality', label: 'Duality', icon: Atom, phase: 6, category: 'mid' },

    { id: 'supermachines', label: 'Supermachines', icon: Zap, phase: 8, category: 'late' },
    { id: 'dominion', label: 'Subterranean', icon: Factory, phase: 10, category: 'late' },
    { id: 'reality', label: 'Reality', icon: Globe, phase: 11, category: 'late' },

    { id: 'prestige', label: 'Protocol Reset', icon: RefreshCw, phase: 0, category: 'meta' }, // Always visible but maybe locked
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
    const phase = useGameStore((state) => state.phase);

    return (
        <div className="w-64 bg-void-900 border-r border-white/10 flex flex-col h-[calc(100vh-4rem)] sticky top-16">
            <div className="p-6">
                <h2 className="text-xs font-mono text-starlight-500 uppercase tracking-widest mb-6">Navigation</h2>

                <div className="space-y-2">
                    {TABS.map((tab) => {
                        // Only show tabs if phase is unlocked (simplified logic for now)
                        if (tab.phase > phase && tab.category !== 'meta') return null;

                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;

                        return (
                            <button
                                key={tab.id}
                                onClick={() => onTabChange(tab.id)}
                                className={clsx(
                                    "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? "bg-void-800 text-starlight-100 shadow-lg"
                                        : "text-starlight-500 hover:text-starlight-100 hover:bg-white/5"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-cyan shadow-[0_0_10px_rgba(62,219,240,0.5)]" />
                                )}

                                <Icon className={clsx(
                                    "w-5 h-5 transition-colors",
                                    isActive ? "text-neon-cyan" : "group-hover:text-starlight-300"
                                )} />

                                <span className="font-medium tracking-wide text-sm">{tab.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Meta Links */}
            <div className="mt-auto p-6 border-t border-white/5 space-y-2">
                <button className="w-full flex items-center gap-3 px-4 py-2 text-xs text-starlight-500 hover:text-starlight-300 transition-colors rounded-lg hover:bg-white/5">
                    <FileText className="w-4 h-4" />
                    <span>System Logs</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-2 text-xs text-starlight-500 hover:text-starlight-300 transition-colors rounded-lg hover:bg-white/5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Anomalies</span>
                </button>
            </div>
        </div>
    );
}
