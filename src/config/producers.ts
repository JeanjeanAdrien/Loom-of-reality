import type { Producer } from '../core/types';

export const PRODUCERS: Record<string, Producer> = {
    timeAnchor: {
        id: 'timeAnchor',
        name: 'Time Anchor',
        description: 'Generates Time passively.',
        cost: { time: 10 },
        production: { time: 1 },
        costScaling: 1.15,
    },
    threadSpinner: {
        id: 'threadSpinner',
        name: 'Thread Spinner',
        description: 'Spins Time into Threads.',
        cost: { time: 50 },
        production: { threads: 1 },
        costScaling: 1.2,
    },
    storyLoom: {
        id: 'storyLoom',
        name: 'Story Loom',
        description: 'Weaves Threads into Stories.',
        cost: { threads: 100 },
        production: { stories: 0.5 },
        costScaling: 1.25,
    },
};
