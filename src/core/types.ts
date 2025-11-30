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
    costScaling: number;
}

export interface Upgrade {
    id: string;
    name: string;
    description: string;
    cost: Record<string, number>;
    effect: (state: GameState) => Partial<GameState>;
    trigger?: (state: GameState) => boolean;
}

export interface GameState {
    resources: Record<string, number>;
    producers: Record<string, number>; // Producer ID -> Count
    upgrades: string[]; // IDs of purchased upgrades

    // Actions
    addResource: (id: string, amount: number) => void;
    buyProducer: (id: string) => void;
    buyUpgrade: (id: string) => void;
    tick: (dt: number) => void;

    // Meta
    lastSaveTime: number;
}
