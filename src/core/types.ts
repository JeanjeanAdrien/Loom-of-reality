export interface Resource {
    id: string;
    name: string;
    description: string;
    initialAmount: number;
}

export interface Producer {
    id: string;
    name: string;
    description: string;
    cost: Record<string, number>; // Resource ID -> Amount
    production: Record<string, number>; // Resource ID -> Amount per sec
    costScaling: number; // Default scaling
    costScalings?: Record<string, number>; // Per-resource scaling overrides
    costPolynomial?: number; // Polynomial factor for late game (p * n^2)
    phase: number;
    category: string;
}

export interface Upgrade {
    id: string;
    name: string;
    description: string;
    cost: Record<string, number>;
    effect: (state: GameState) => Partial<GameState>;
    trigger?: (state: GameState) => boolean;
    phase: number;
    category?: string;
}

export interface GameState {
    resources: Record<string, number>;
    producers: Record<string, number>; // Producer ID -> Count
    upgrades: string[]; // IDs of purchased upgrades
    multipliers: {
        producers: Record<string, number>; // Producer ID -> Multiplier
        resources: Record<string, number>; // Resource ID -> Multiplier (e.g. for click)
    };

    // Actions
    addResource: (id: string, amount: number) => void;
    buyProducer: (id: string) => void;
    buyUpgrade: (id: string) => void;
    tick: (dt: number) => void;

    // Meta
    lastSaveTime: number;
    phase: number;
}
