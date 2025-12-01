import { useState } from 'react';
import { clsx } from 'clsx';
import { Terminal } from 'lucide-react';

interface EventMessage {
    id: string;
    text: string;
    type: 'info' | 'sarcastic' | 'glitch' | 'redacted';
    timestamp: number;
}

const MOCK_MESSAGES: EventMessage[] = [
    { id: '1', text: "I have improved your reflexes by 0.2%. Please stop screaming.", type: 'sarcastic', timestamp: Date.now() },
    { id: '2', text: "One DrillBot hit a wall but said it was 'emotionally necessary.'", type: 'info', timestamp: Date.now() - 5000 },
    { id: '3', text: "Zero-Point Engine has produced 3 IE. Also your coffee is missing.", type: 'sarcastic', timestamp: Date.now() - 10000 },
    { id: '4', text: "[REDACTED] protocol initiated. Do not look at the moon.", type: 'redacted', timestamp: Date.now() - 15000 },
];

export function EventFeed() {
    const [messages] = useState<EventMessage[]>(MOCK_MESSAGES);

    return (
        <div className="fixed bottom-0 left-0 right-0 h-12 bg-void-950 border-t border-white/10 flex items-center px-6 z-50">
            <div className="flex items-center gap-4 w-full max-w-7xl mx-auto">
                <div className="flex items-center gap-2 text-neon-cyan/70">
                    <Terminal className="w-4 h-4" />
                    <span className="text-xs font-mono font-bold uppercase tracking-widest">AI LOG</span>
                </div>

                <div className="h-4 w-[1px] bg-white/10" />

                <div className="flex-1 overflow-hidden relative">
                    {/* Latest Message */}
                    <div className="flex items-center gap-3 animate-fade-in">
                        <span className="text-xs font-mono text-starlight-500">
                            {new Date(messages[0].timestamp).toLocaleTimeString()}
                        </span>
                        <span className={clsx(
                            "text-sm font-medium",
                            messages[0].type === 'sarcastic' && "text-neon-yellow",
                            messages[0].type === 'glitch' && "text-neon-magenta animate-pulse",
                            messages[0].type === 'redacted' && "text-red-400",
                            messages[0].type === 'info' && "text-starlight-300",
                        )}>
                            {messages[0].type === 'redacted' ? (
                                <span className="bg-red-900/30 px-1 rounded text-red-300">⚠ SYSTEM ALERT: {messages[0].text}</span>
                            ) : (
                                <span className="flex items-center gap-2">
                                    {messages[0].type === 'sarcastic' && <span className="text-[10px] bg-neon-yellow/10 text-neon-yellow px-1 rounded uppercase">Sarcasm</span>}
                                    {messages[0].text}
                                </span>
                            )}
                        </span>
                    </div>
                </div>

                {/* Status Indicators */}
                <div className="flex items-center gap-4 text-xs font-mono text-starlight-500">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span>SYSTEM ONLINE</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
