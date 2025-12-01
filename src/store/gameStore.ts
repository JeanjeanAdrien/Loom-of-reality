import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState } from '../core/types';
import { PRODUCERS } from '../config/producers';
import { RESOURCES } from '../config/resources';
import { UPGRADES } from '../config/upgrades';
import { calculateProducerCost } from '../utils/cost';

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
            multipliers: {
                producers: {},
                resources: {},
            },
            lastSaveTime: Date.now(),
            phase: 1,

            addResource: (id, amount) => {
                const state = get();
                const multiplier = state.multipliers.resources[id] || 1;
                set((state) => ({
                    resources: {
                        ...state.resources,
                        [id]: (state.resources[id] || 0) + (amount * multiplier),
                    },
                }));
            },



            // ... imports

            buyProducer: (id) => {
                const state = get();
                const producer = PRODUCERS[id];
                if (!producer) return;

                const count = state.producers[id] || 0;

                // Check affordability
                for (const [resId, _] of Object.entries(producer.cost)) {
                    const cost = calculateProducerCost(producer, count, resId);
                    const currentAmount = state.resources[resId] || 0;
                    if (currentAmount < cost) return;
                }

                // Deduct resources
                const newResources = { ...state.resources };
                for (const [resId, _] of Object.entries(producer.cost)) {
                    const cost = calculateProducerCost(producer, count, resId);
                    newResources[resId] -= cost;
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
                const state = get();
                if (state.upgrades.includes(id)) return; // Already bought

                const upgrade = UPGRADES[id];
                if (!upgrade) return;

                // Check affordability
                for (const [resId, cost] of Object.entries(upgrade.cost)) {
                    if ((state.resources[resId] || 0) < cost) return;
                }

                // Deduct resources
                const newResources = { ...state.resources };
                for (const [resId, cost] of Object.entries(upgrade.cost)) {
                    newResources[resId] -= cost;
                }

                // Apply effect
                const effectChanges = upgrade.effect(state);

                // Merge changes
                const newMultipliers = { ...state.multipliers };

                if (effectChanges.multipliers) {
                    if (effectChanges.multipliers.resources) {
                        newMultipliers.resources = {
                            ...newMultipliers.resources,
                            ...effectChanges.multipliers.resources
                        };
                    }
                    if (effectChanges.multipliers.producers) {
                        newMultipliers.producers = {
                            ...newMultipliers.producers,
                            ...effectChanges.multipliers.producers
                        };
                    }
                }

                set((state) => ({
                    resources: newResources,
                    upgrades: [...state.upgrades, id],
                    multipliers: newMultipliers,
                }));
            },

            tick: (dt) => {
                const state = get();
                const newResources = { ...state.resources };

                // Calculate production
                for (const [prodId, count] of Object.entries(state.producers)) {
                    if (count <= 0) continue;
                    const producer = PRODUCERS[prodId];
                    if (!producer) continue;

                    const multiplier = state.multipliers.producers[prodId] || 1;

                    for (const [resId, rate] of Object.entries(producer.production)) {
                        newResources[resId] = (newResources[resId] || 0) + (rate * count * multiplier * dt);
                    }
                }

                set({ resources: newResources });
            },
        }),
        {
            name: 'loom-of-reality-save',
        }
    )
);
