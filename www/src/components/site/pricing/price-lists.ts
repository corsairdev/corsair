import { count } from '../kit/numbers';
import { byProvider, providerId } from './providers';
import type { Rates } from './rates';
import { phoneUnits, rateUnit, readablePrice, unitCost } from './rates';

const everyday = new Set(['page', 'second', 'token', 'record']);
// The lowest price of each paid provider, in credits and as text.
function lowestPrices({ rows, creditsPerUsd }: Rates) {
	const byName = new Map<string, Rates['rows']>();
	for (const row of rows) {
		if (row.credits === 0 && !row.minCredits) continue;
		byName.set(row.name, [...(byName.get(row.name) ?? []), row]);
	}
	return [...byName]
		.map(([name, paid]) => {
			// Say it in pages or minutes where a provider sells those. A provider
			// credit says nothing here, so use the minimum for one call instead.
			const starts = paid.map(({ credits, minCredits, description }) => {
				const unit = rateUnit(description);
				if (unit === 'call' && credits !== null)
					return {
						credits: unitCost(unit, credits, minCredits).credits,
						unit,
						open: false,
					};
				return minCredits && !everyday.has(unit)
					? { credits: minCredits, unit: 'call', open: true }
					: { credits: credits ?? 0, unit, open: false };
			});
			const plain = starts.filter((start) => everyday.has(start.unit));
			const calls = starts.filter((start) => start.unit === 'call');
			const low = [plain, calls, starts]
				.find((group) => group.length)!
				.reduce((a, b) => (b.credits < a.credits ? b : a));
			const single = starts.every(
				(start) =>
					!start.open &&
					start.credits === low.credits &&
					start.unit === low.unit,
			);
			const { amount, unit } = readablePrice(
				low.credits,
				low.unit,
				creditsPerUsd,
			);
			return {
				name,
				low,
				price: low.unit.startsWith('$1 of')
					? 'The provider’s own price'
					: (single ? '' : 'from ') + amount + (unit && ' per ' + unit),
			};
		})
		.sort((a, b) => byProvider(a.name, b.name));
}

// What each paid provider's calls start at, for a list of all of them.
export const startingPrices = (data: Rates) =>
	lowestPrices(data).map(({ name, price }) => ({ name, price }));

/**
 * How far some credits go with a provider, at its lowest price: "500 calls".
 * Null for a unit that says nothing here, such as a token.
 */
export function reach(data: Rates, id: string, credits: number) {
	const low = lowestPrices(data).find(
		({ name }) => providerId(name) === id,
	)?.low;
	if (!low?.credits) return null;
	// A call uses one provider credit or more.
	const unit = low.unit === 'provider credit' ? 'call' : low.unit;
	const [size, name] = unit === 'second' ? [60, 'minute'] : [1, unit];
	const least = id === 'corsairphone' ? phoneUnits.standard : size;
	const times = Math.floor(credits / (low.credits * least));
	return times > 1 && ['call', 'page', 'record', 'minute'].includes(name)
		? count(times, name)
		: null;
}
