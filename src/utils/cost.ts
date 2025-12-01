import type { Producer } from '../core/types';

/**
 * Calculates the cost of a producer for a specific resource at a given count.
 * Formula: Cost = Base * (Growth^n) * (1 + p * n^2)
 * 
 * @param producer The producer definition
 * @param count The current number of producers owned
 * @param resourceId The resource ID to calculate cost for
 * @returns The calculated cost
 */
export function calculateProducerCost(producer: Producer, count: number, resourceId: string): number {
    const baseCost = producer.cost[resourceId] || 0;
    if (baseCost === 0) return 0;

    // Use specific scaling if available, otherwise default
    const growthFactor = producer.costScalings?.[resourceId] ?? producer.costScaling;

    // Exponential term: Growth^n
    const exponentialTerm = Math.pow(growthFactor, count);

    // Polynomial term: (1 + p * n^2) - only if defined
    const polynomialTerm = producer.costPolynomial
        ? (1 + producer.costPolynomial * Math.pow(count, 2))
        : 1;

    return Math.floor(baseCost * exponentialTerm * polynomialTerm);
}
