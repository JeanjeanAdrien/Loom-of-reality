import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';

export const useGameLoop = () => {
    const tick = useGameStore((state) => state.tick);
    const lastTimeRef = useRef<number>(Date.now());
    const frameIdRef = useRef<number>(0);

    useEffect(() => {
        const loop = () => {
            const now = Date.now();
            const dt = (now - lastTimeRef.current) / 1000;

            // Cap dt to prevent massive jumps if tab was inactive for too long
            // (though for an idle game, we might want to handle offline time differently later)
            const safeDt = Math.min(dt, 1.0);

            tick(safeDt);
            lastTimeRef.current = now;
            frameIdRef.current = requestAnimationFrame(loop);
        };

        frameIdRef.current = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frameIdRef.current);
        };
    }, [tick]);
};
