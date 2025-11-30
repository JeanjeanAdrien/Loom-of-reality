import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState } from '../core/types';
import { PRODUCERS } from '../config/producers';
import { RESOURCES } from '../config/resources';

interface GameStore extends GameState {
    // We can add store-specific actions here if needed, 
    // but for now GameState covers it.
}

const INITIAL_RESOURCES = Object.keys(RESOURCES).reduce((acc, key) => {
    acc[key] = RESOURCES[key].initialAmount;
    return acc;
}, {} as Record<string, number>);

const INITIAL_PRODUCERS = Object.keys(PRODUCERS).reduce((acc, key) => {
    acc[key] = 0;
    return acc;
}, {} as Record<string, number>);

export const useGameStore = create<GameStore>()(
    persist(
        (set, get) => ({
            resources: INITIAL_RESOURCES,
            producers: INITIAL_PRODUCERS,
            upgrades: [],
            lastSaveTime: Date.now(),

            addResource: (id, amount) => {
                set((state) => ({
                    resources: {
                        ...state.resources,
                        [id]: (state.resources[id] || 0) + amount,
                    },
                }));
            },

            buyProducer: (id) => {
                const state = get();
                const producer = PRODUCERS[id];
                if (!producer) return;

                // Calculate cost
                const count = state.producers[id] || 0;
                const costMultiplier = Math.pow(producer.costScaling, count);

                // Check affordability
                for (const [resId, baseCost] of Object.entries(producer.cost)) {
                    const currentAmount = state.resources[resId] || 0;
                    if (currentAmount < baseCost * costMultiplier) return;
                }

                // Deduct resources
                const newResources = { ...state.resources };
                for (const [resId, baseCost] of Object.entries(producer.cost)) {
                    newResources[resId] -= baseCost * costMultiplier;
                }

                // Increment producer count
                set({
                    resources: newResources,
                    producers: {
                        ...state.producers,
                        [id]: count + 1,
                    },
                });
            },

            buyUpgrade: (id) => {
                // Placeholder for upgrade logic
                set((state) => ({ upgrades: [...state.upgrades, id] }));
            },

            tick: (dt) => {
                const state = get();
                const newResources = { ...state.resources };

                // Calculate production
                for (const [prodId, count] of Object.entries(state.producers)) {
                    if (count <= 0) continue;
                    const producer = PRODUCERS[prodId];
                    if (!producer) continue;

                    for (const [resId, rate] of Object.entries(producer.production)) {
                        newResources[resId] = (newResources[resId] || 0) + (rate * count * dt);
                    }
                }

                // Passive Time generation (base)
                newResources['time'] = (newResources['time'] || 0) + (0.1 * dt);

                set({ resources: newResources });
            },
        }),
        {
            name: 'loom-of-reality-save',
        }
    )
);
