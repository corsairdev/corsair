import { z } from 'zod';
import { providerNames } from './providers';
import type { Rates } from './rates';
import { fallbackRates } from './rates';

const price = z.number().finite().nonnegative();
const feed = z.object({
	asOf: z.string().datetime(),
	creditsPerUsd: z.number().positive().finite(),
	rates: z
		.array(
			z.object({
				plugin: z.string().regex(/^[a-z0-9_-]+$/i),
				operationId: z.string().min(1),
				credits: price.nullable(),
				minCredits: price,
				unit: z
					.string()
					.regex(/^[a-z][a-z0-9_]*$/)
					.refine((value) => value !== 'unknown'),
			}),
		)
		.min(1),
});
const units: Record<string, string> = {
	usd: '$1 of provider cost',
	credit: 'provider credit',
	search_unit: 'search unit',
};

// The remote catalog is untrusted JSON. Its shape is only known after validation.
export function readRates(value: unknown): Rates {
	const parsed = feed.safeParse(value);
	if (
		!parsed.success ||
		parsed.data.rates.some((r) =>
			r.unit === 'by_use'
				? r.credits !== null || !r.minCredits
				: r.credits === null,
		)
	)
		return fallbackRates;
	const { asOf, creditsPerUsd, rates } = parsed.data;
	const rows = rates
		.filter((r) => r.plugin.toLowerCase() !== 'apollo')
		.map(({ plugin, operationId, unit, credits, minCredits }) => ({
			name:
				providerNames.get(plugin) ?? plugin[0].toUpperCase() + plugin.slice(1),
			description:
				operationId +
				(unit === 'by_use'
					? ' · usage based'
					: ' · per ' +
						(Object.hasOwn(units, unit)
							? units[unit]
							: unit.replaceAll('_', ' '))),
			credits,
			minCredits,
		}));
	return rows.length
		? { date: asOf, snapshot: false, creditsPerUsd, rows }
		: fallbackRates;
}
