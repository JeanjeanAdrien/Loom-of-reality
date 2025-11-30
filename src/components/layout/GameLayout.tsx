import type { ReactNode } from 'react';
import { AssetLoader } from '../../utils/assetLoader';

interface GameLayoutProps {
    children: ReactNode;
}

export function GameLayout({ children }: GameLayoutProps) {
    const bgUrl = AssetLoader.getBackground('cosmic_loom_bg');
    console.log('GameLayout bgUrl:', bgUrl);

    return (
        <div className="min-h-screen text-starlight-100 font-sans selection:bg-nebula-500/30 overflow-hidden relative isolate">
            {/* Layer -40: Base Background Color */}
            <div className="absolute inset-0 bg-void-950 -z-40" />

            {/* Layer -30: Background Image */}
            {bgUrl && (
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat -z-30 transition-opacity duration-1000"
                    style={{ backgroundImage: `url(${bgUrl})`, opacity: 0.6 }}
                />
            )}

            {/* Layer -20: Gradient Overlay (Made lighter to see image) */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-void-900/40 via-void-950/70 to-black/90 -z-20" />

            {/* Layer -10: Effects */}
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none -z-10" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-nebula-600/10 blur-[120px] rounded-full pointer-events-none -z-10" />

            {/* Layer 0: Content */}
            <div className="max-w-7xl mx-auto min-h-screen flex flex-col relative z-0">
                <header className="p-6 border-b border-white/5 bg-void-900/50 backdrop-blur-md sticky top-0 z-50">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-serif font-bold bg-gradient-to-r from-starlight-100 via-nebula-400 to-cosmic-magenta bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(167,139,250,0.3)]">
                                Loom of Reality
                            </h1>
                            <p className="text-starlight-400 text-sm tracking-wide">Weave the fabric of existence.</p>
                        </div>
                        <div className="text-xs font-mono text-void-800 bg-gold-500/90 px-2 py-1 rounded font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(234,179,8,0.4)]">
                            Pre-Alpha
                        </div>
                    </div>
                </header>

                <main className="flex-1 flex flex-col p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
