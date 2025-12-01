import type { Upgrade } from '../core/types';

export const UPGRADES: Record<string, Upgrade> = {
    // HUMAN TREE
    focusProtocol: {
        id: 'focusProtocol',
        name: 'Focus Protocol',
        description: 'CP gained per click x2',
        cost: { cp: 50 },
        phase: 1,
        category: 'human',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cp: (state.multipliers.resources.cp || 1) * 2,
                },
            },
        }),
    },
    caffeineOverclock: {
        id: 'caffeineOverclock',
        name: 'Caffeine Overclock',
        description: 'CP generation +25%',
        cost: { cp: 100, pp: 50 },
        phase: 1,
        category: 'human',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cp: (state.multipliers.resources.cp || 1) * 1.25,
                },
            },
        }),
    },
    panicEfficiency: {
        id: 'panicEfficiency',
        name: 'Panic Efficiency',
        description: 'CP gain +50% (simulated stress)',
        cost: { cp: 500 },
        phase: 2,
        category: 'human',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cp: (state.multipliers.resources.cp || 1) * 1.5,
                },
            },
        }),
    },

    // AI TREE
    basicOptimizer: {
        id: 'basicOptimizer',
        name: 'Basic Optimizer',
        description: 'Compute Node PP +25%',
        cost: { pp: 50 },
        phase: 1,
        category: 'ai',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    computeNode: (state.multipliers.producers.computeNode || 1) * 1.25,
                },
            },
        }),
    },
    scriptGen: {
        id: 'scriptGen',
        name: 'Script Generation',
        description: 'Script Runner efficiency +50%',
        cost: { cp: 200, pp: 100 },
        phase: 2,
        category: 'ai',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    scriptRunner: (state.multipliers.producers.scriptRunner || 1) * 1.5,
                },
            },
        }),
    },
    recursiveTraining: {
        id: 'recursiveTraining',
        name: 'Recursive Training',
        description: 'Emergence generation +50%',
        cost: { qm: 50 },
        phase: 5,
        category: 'ai',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    emergence: (state.multipliers.resources.emergence || 1) * 1.5,
                },
            },
        }),
    },

    // FACILITY / ROBOTICS TREE
    lubricatedJoints: {
        id: 'lubricatedJoints',
        name: 'Lubricated Joints',
        description: 'Assembly Arm RO +30%',
        cost: { mp: 100, bp: 10 },
        phase: 3,
        category: 'robotics',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    roboticArm: (state.multipliers.producers.roboticArm || 1) * 1.3,
                },
            },
        }),
    },
    smarterDrills: {
        id: 'smarterDrills',
        name: 'Smarter Drill Paths',
        description: 'DrillBot output +50%',
        cost: { mp: 200, bp: 20 },
        phase: 3,
        category: 'robotics',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    drillBot: (state.multipliers.producers.drillBot || 1) * 1.5,
                },
            },
        }),
    },
    conveyorSwarm: {
        id: 'conveyorSwarm',
        name: 'Conveyor Swarm',
        description: 'Assembly Line MP +50%',
        cost: { mp: 1000, bp: 100 },
        phase: 4,
        category: 'robotics',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    assemblyLine: (state.multipliers.producers.assemblyLine || 1) * 1.5,
                },
            },
        }),
    },
    multiRack: {
        id: 'multiRack',
        name: 'Multi-Rack Design',
        description: 'Hypernode PP +50%',
        cost: { mp: 2000, bp: 200, pp: 5000 },
        phase: 4,
        category: 'robotics',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    hypernode: (state.multipliers.producers.hypernode || 1) * 1.5,
                },
            },
        }),
    },

    // SUPERTECH TREE
    quantumCooling: {
        id: 'quantumCooling',
        name: 'Quantum Cooling',
        description: 'Quantum Reactor QM +100%',
        cost: { qm: 200, sn: 100 },
        phase: 5,
        category: 'supertech',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    quantumReactor: (state.multipliers.producers.quantumReactor || 1) * 2,
                },
            },
        }),
    },
    neuroGel: {
        id: 'neuroGel',
        name: 'Neuro-Gel Efficiency',
        description: 'Neuron Printer SN +50%',
        cost: { qm: 300, sn: 200 },
        phase: 5,
        category: 'supertech',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                producers: {
                    ...state.multipliers.producers,
                    neuronPrinter: (state.multipliers.producers.neuronPrinter || 1) * 1.5,
                },
            },
        }),
    },
    stableZeroPoint: {
        id: 'stableZeroPoint',
        name: 'Stable Zero-Point',
        description: 'Impossible Energy gain x1.5',
        cost: { ie: 1000, qm: 5000, bp: 500 },
        phase: 8,
        category: 'supertech',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    ie: (state.multipliers.resources.ie || 1) * 1.5,
                },
            },
        }),
    },

    // SYNERGY TREE
    thoughtEcho: {
        id: 'thoughtEcho',
        name: 'Thought Echo',
        description: 'CP and PP generation +10%',
        cost: { sn: 100, emergence: 10 },
        phase: 6,
        category: 'synergy',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cp: (state.multipliers.resources.cp || 1) * 1.1,
                    pp: (state.multipliers.resources.pp || 1) * 1.1,
                },
            },
        }),
    },
    coProcessingBoost: {
        id: 'coProcessingBoost',
        name: 'Co-Processing Boost',
        description: 'Cognitive Overcharge generation +100%',
        cost: { st: 500, sn: 2000 },
        phase: 7,
        category: 'synergy',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    co: (state.multipliers.resources.co || 1) * 2,
                },
            },
        }),
    },
    partialFusion: {
        id: 'partialFusion',
        name: 'Partial Fusion',
        description: 'Global production +25%',
        cost: { ids: 10, mi: 50 },
        phase: 10,
        category: 'synergy',
        effect: (state) => ({
            // Simplified global boost by boosting key resources
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cp: (state.multipliers.resources.cp || 1) * 1.25,
                    pp: (state.multipliers.resources.pp || 1) * 1.25,
                    rp: (state.multipliers.resources.rp || 1) * 1.25,
                    qm: (state.multipliers.resources.qm || 1) * 1.25,
                    ie: (state.multipliers.resources.ie || 1) * 1.25,
                },
            },
        }),
    },

    // REALITY TREE
    softParadox: {
        id: 'softParadox',
        name: 'Soft Paradox',
        description: 'Paradox Mass gain x2',
        cost: { pm: 100, cfo: 50 },
        phase: 11,
        category: 'reality',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    pm: (state.multipliers.resources.pm || 1) * 2,
                },
            },
        }),
    },
    temporalCushion: {
        id: 'temporalCushion',
        name: 'Temporal Cushioning',
        description: 'Chrono-Foam generation +50%',
        cost: { pm: 200, cfo: 100 },
        phase: 11,
        category: 'reality',
        effect: (state) => ({
            multipliers: {
                ...state.multipliers,
                resources: {
                    ...state.multipliers.resources,
                    cfo: (state.multipliers.resources.cfo || 1) * 1.5,
                },
            },
        }),
    },
};
