import type { Producer } from '../core/types';

export const PRODUCERS: Record<string, Producer> = {
    // PHASE 1 - IGNITION
    computeNode: {
        id: 'computeNode',
        name: 'Janky Compute Node',
        description: 'A barely functional server rack. Generates Processing Power.',
        cost: { cp: 10 },
        production: { pp: 1 },
        costScaling: 1.12,
        phase: 1,
        category: 'compute',
    },
    thinkRoutine: {
        id: 'thinkRoutine',
        name: 'Think Routine',
        description: 'Automated thought processes. Generates Cognition Points.',
        cost: { pp: 15 },
        production: { cp: 1 },
        costScaling: 1.15, // Not specified in doc, keeping default
        phase: 1,
        category: 'human',
    },

    // PHASE 2 - AUTOMATION RISING
    scriptRunner: {
        id: 'scriptRunner',
        name: 'Script Runner',
        description: 'Automated thinking scripts. Generates Cognition Points.',
        cost: { cp: 50, pp: 20 },
        production: { cp: 0.5 },
        costScaling: 1.11,
        costScalings: {
            cp: 1.11,
            pp: 1.10
        },
        phase: 2,
        category: 'automation',
    },
    trainingLoop: {
        id: 'trainingLoop',
        name: 'Training Loop Module',
        description: 'Self-optimizing code. Generates Training Efficiency.',
        cost: { pp: 100 }, // Removed cp cost based on doc
        production: { te: 0.02, emergence: 0.001 },
        costScaling: 1.12,
        phase: 2,
        category: 'automation',
    },

    // PHASE 3 - ROBOTICS
    roboticArm: {
        id: 'roboticArm',
        name: 'Assembly Arm Mk1',
        description: 'Basic automation unit. Generates Robotic Power.',
        cost: { pp: 200 },
        production: { rp: 3 },
        costScaling: 1.13,
        phase: 3,
        category: 'robotics',
    },
    drillBot: {
        id: 'drillBot',
        name: 'DrillBot',
        description: 'Digs downward. Generates Structural Slots & Robotic Power.',
        cost: { pp: 300, mp: 50 }, // Updated costs
        production: { ss: 1, rp: 2 },
        costScaling: 1.13,
        costScalings: {
            pp: 1.13,
            mp: 1.10
        },
        phase: 3,
        category: 'robotics',
    },
    stackLoader: {
        id: 'stackLoader',
        name: 'StackLoader Drone',
        description: 'Stacks servers physically. Generates Processing Power.',
        cost: { pp: 400 }, // Removed rp cost based on doc
        production: { pp: 4 },
        costScaling: 1.14,
        phase: 3,
        category: 'robotics',
    },

    // PHASE 4 - INDUSTRIALIZATION
    hypernode: {
        id: 'hypernode',
        name: 'Hypernode Cluster',
        description: 'Industrial scale computing. Generates massive Processing Power.',
        cost: { pp: 1500, bp: 10 }, // Updated costs
        production: { pp: 15 },
        costScaling: 1.14,
        costScalings: {
            pp: 1.14,
            bp: 1.12
        },
        phase: 4,
        category: 'industry',
    },
    assemblyLine: {
        id: 'assemblyLine',
        name: 'Assembly Line',
        description: 'Mass production. Generates Mechanical Parts.',
        cost: { mp: 200 }, // Updated costs
        production: { mp: 6 },
        costScaling: 1.13,
        phase: 4,
        category: 'industry',
    },
    blueprintGen: {
        id: 'blueprintGen',
        name: 'Blueprint Generator',
        description: 'Designs advanced structures. Generates Blueprints.',
        cost: { pp: 2500 }, // Updated costs
        production: { bp: 1 },
        costScaling: 1.15,
        phase: 4,
        category: 'industry',
    },

    // PHASE 5 - ADVANCED TECHNOLOGY
    quantumReactor: {
        id: 'quantumReactor',
        name: 'Quantum Reactor',
        description: 'Harnesses subatomic fluctuations. Generates Quantum Matter.',
        cost: { pp: 5000, bp: 50, emergence: 100 }, // EU replaced with emergence as EU not in resources
        production: { qm: 0.5 },
        costScaling: 1.16,
        costScalings: {
            pp: 1.16,
            bp: 1.13,
            emergence: 1.12
        },
        phase: 5,
        category: 'advanced',
    },
    neuronPrinter: {
        id: 'neuronPrinter',
        name: 'Synthetic Neuron Printer',
        description: 'Prints brain-like goo. Generates Synthetic Neurons.',
        cost: { pp: 6000, qm: 10 }, // Updated costs
        production: { sn: 2 },
        costScaling: 1.14,
        costScalings: {
            pp: 1.14,
            qm: 1.15
        },
        phase: 5,
        category: 'advanced',
    },

    // PHASE 6 - DUALITY SEED
    neuralForge: {
        id: 'neuralForge',
        name: 'Neural Forge',
        description: 'Synthesizes biological and digital systems. Generates Cybalance.',
        cost: { sn: 50, bp: 100 }, // Updated costs
        production: { cyb: 0.1 },
        costScaling: 1.16,
        costScalings: {
            sn: 1.16,
            bp: 1.14
        },
        phase: 6,
        category: 'duality',
    },
    thoughtLoop: {
        id: 'thoughtLoop',
        name: 'Recursive Thought Loop',
        description: 'Infinite regression of ideas. Generates Emergence.',
        cost: { pp: 8000, qm: 5 }, // Updated costs
        production: { emergence: 0.3 },
        costScaling: 1.15,
        costScalings: {
            pp: 1.15,
            qm: 1.14
        },
        phase: 6,
        category: 'duality',
    },

    // PHASE 7 - CO-SYNCHRONOUS ASCENSION
    dreamChamber: {
        id: 'dreamChamber',
        name: 'Dream Sync Chamber',
        description: 'Synchronizes REM cycles with clock cycles. Generates Synced Thought.',
        cost: { sn: 200, qm: 20 }, // Updated costs
        production: { st: 0.5 },
        costScaling: 1.16,
        phase: 7,
        category: 'duality',
    },
    spine: {
        id: 'spine',
        name: 'Co-Processing Spine',
        description: 'Direct neural interface. Generates Cognitive Overcharge.',
        cost: { sn: 500, cyb: 5 }, // Updated costs
        production: { co: 0.1 },
        costScaling: 1.17,
        costScalings: {
            sn: 1.17,
            cyb: 1.15
        },
        phase: 7,
        category: 'duality',
    },

    // PHASE 8 - SUPERMACHINES
    zeroPointEngine: {
        id: 'zeroPointEngine',
        name: 'Zero-Point Engine',
        description: 'Extracts energy from the vacuum. Generates Impossible Energy.',
        cost: { qm: 100, ie: 5 }, // Updated costs
        production: { ie: 0.25 },
        costScaling: 1.18,
        costScalings: {
            qm: 1.18,
            ie: 1.20
        },
        costPolynomial: 0.002,
        phase: 8,
        category: 'supermachines',
    },
    nanoforge: {
        id: 'nanoforge',
        name: 'Recursive Nanoforge',
        description: 'Self-replicating manufacturing. Generates MP and IE.',
        cost: { qm: 150, mp: 2000 }, // Updated costs
        production: { mp: 5, ie: 0.1 },
        costScaling: 1.18,
        costScalings: {
            qm: 1.18,
            mp: 1.16
        },
        costPolynomial: 0.002,
        phase: 8,
        category: 'supermachines',
    },
    probStabilizer: {
        id: 'probStabilizer',
        name: 'Probability Stabilizer',
        description: 'Collapses wave functions favorably. Generates Luck.',
        cost: { ie: 10, bp: 500 }, // Updated costs
        production: { qm: 1 },
        costScaling: 1.20,
        costScalings: {
            ie: 1.20,
            bp: 1.17
        },
        costPolynomial: 0.003,
        phase: 8,
        category: 'supermachines',
    },

    // PHASE 9 - CYBORG REBIRTH
    nanoRefinery: {
        id: 'nanoRefinery',
        name: 'Nanobot Refinery',
        description: 'Refines matter into smart-matter. Generates Bio-Mechatronic Mass.',
        cost: { bmm: 5, qm: 300 }, // Updated costs
        production: { bmm: 1 },
        costScaling: 1.18,
        costScalings: {
            bmm: 1.18,
            qm: 1.17
        },
        costPolynomial: 0.003,
        phase: 9,
        category: 'cyborg',
    },

    // PHASE 10 - SUBTERRANEAN DOMINION
    nestCluster: {
        id: 'nestCluster',
        name: 'AI Nest Cluster',
        description: 'A home for the machine children. Generates Depth Authority.',
        cost: { da: 0.5, pp: 25000 }, // Updated costs
        production: { da: 0.05 },
        costScaling: 1.20,
        costScalings: {
            da: 1.20,
            pp: 1.18
        },
        costPolynomial: 0.004,
        phase: 10,
        category: 'dominion',
    },
    megaCube: {
        id: 'megaCube',
        name: 'Mega-Processing Cube',
        description: 'A city-sized server cube. Generates massive PP and IE.',
        cost: { ie: 20, bp: 1000, mp: 10000 }, // Updated costs
        production: { pp: 150, ie: 0.05 },
        costScaling: 1.22,
        costScalings: {
            ie: 1.22,
            bp: 1.18,
            mp: 1.17
        },
        costPolynomial: 0.004,
        phase: 10,
        category: 'dominion',
    },

    // PHASE 11 - REALITY BENDING
    paradoxGen: {
        id: 'paradoxGen',
        name: 'Paradox Field Generator',
        description: 'Runs on contradictions. Generates Paradox Mass.',
        cost: { ie: 50, qm: 500, pm: 0.5 }, // Updated costs
        production: { pm: 0.03 },
        costScaling: 1.22,
        costScalings: {
            ie: 1.22,
            qm: 1.20,
            pm: 1.18
        },
        costPolynomial: 0.005,
        phase: 11,
        category: 'reality',
    },
    chronoLab: {
        id: 'chronoLab',
        name: 'Chrono-Foam Lab',
        description: 'Stabilizes time bubbles. Generates Chrono-Foam.',
        cost: { pm: 1, ie: 75 }, // Updated costs
        production: { cfo: 0.02 },
        costScaling: 1.20,
        costScalings: {
            pm: 1.20,
            ie: 1.22
        },
        costPolynomial: 0.005,
        phase: 11,
        category: 'reality',
    },

    // PHASE 12 - BEYOND DUALITY
    idSplitter: {
        id: 'idSplitter',
        name: 'Identity Splitter',
        description: 'Fractures consciousness. Generates Identity Shards.',
        cost: { pm: 2, mi: 5 }, // Updated costs
        production: { ids: 0.01 },
        costScaling: 1.23,
        costScalings: {
            pm: 1.23,
            mi: 1.22
        },
        costPolynomial: 0.008,
        phase: 12,
        category: 'beyond',
    },
    ontologyForge: {
        id: 'ontologyForge',
        name: 'Ontology Forge',
        description: 'Rewrites existence. Generates Ontological Fluid.',
        cost: { ie: 100, pm: 5 }, // Updated costs
        production: { of: 0.005 },
        costScaling: 1.25,
        costScalings: {
            ie: 1.25,
            pm: 1.23
        },
        costPolynomial: 0.008,
        phase: 12,
        category: 'beyond',
    },
};
