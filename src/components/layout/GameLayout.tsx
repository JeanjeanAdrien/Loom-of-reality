import { type ReactNode } from 'react';
import { TopResourceBar } from './TopResourceBar';
import { Sidebar } from './Sidebar';
import { EventFeed } from './EventFeed';

interface GameLayoutProps {
    children: ReactNode;
    activeTab?: string;
    onTabChange?: (tab: string) => void;
}

export function GameLayout({ children, activeTab = 'brain', onTabChange = () => { } }: GameLayoutProps) {

    return (
        <div className="min-h-screen bg-void-950 text-starlight-100 font-sans selection:bg-neon-cyan/20 selection:text-neon-cyan">
            {/* Background Effects */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-void-900 via-void-950 to-void-950 opacity-80" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
            </div>

            {/* Top Bar */}
            <TopResourceBar />

            <div className="flex pt-16 pb-12 relative z-10">
                {/* Sidebar */}
                <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

                {/* Main Content Area */}
                <main className="flex-1 p-8 min-h-[calc(100vh-7rem)] overflow-y-auto">
                    <div className="max-w-7xl mx-auto animate-fade-in">
                        {/* 
              This is where we'll conditionally render content based on activeTab.
              For now, we just pass children, but we'll likely move the routing logic here or to App.tsx
            */}
                        {children}
                    </div>
                </main>
            </div>

            {/* Bottom Event Feed */}
            <EventFeed />
        </div>
    );
}
