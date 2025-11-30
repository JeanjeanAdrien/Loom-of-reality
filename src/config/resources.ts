import type { Resource } from '../core/types';

export const RESOURCES: Record<string, Resource> = {
    time: {
        id: 'time',
        name: 'Time',
        description: 'The raw fabric of existence.',
        initialAmount: 0,
    },
    threads: {
        id: 'threads',
        name: 'Threads',
        description: 'Spun from time, used to weave stories.',
        initialAmount: 0,
    },
    stories: {
        id: 'stories',
        name: 'Stories',
        description: 'Complex narratives woven from threads.',
        initialAmount: 0,
    },
};
