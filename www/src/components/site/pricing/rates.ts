import { snapshot } from './saved-rates';

/** The price list: live from Hub, or the one we saved. */
export type Rates = {
	date: string;
	// True for the saved list, when the live one is not available.
	snapshot: boolean;
	creditsPerUsd: number;
	rows: Rate[];
};
export type Rate = {
	name: string;
	// "operation · per unit" on the live list, words on the saved one.
	description: string;
	// Null when the price depends on use.
	credits: number | null;
	minCredits: number;
};

export const fallbackRates: Rates = {
	date: snapshot.date,
	snapshot: true,
	creditsPerUsd: 1000,
	rows: snapshot.rates
		.filter(([name]) => name !== 'Corsair Phone')
		.map(([name, description, credits]) => ({
			name,
			description,
			credits,
			minCredits: 0,
		})),
};

export function rateStamp({ date, snapshot }: Rates) {
	return snapshot
		? 'Saved rates · ' + date.slice(0, 10)
		: 'Rates checked · ' +
				new Date(date).toISOString().slice(0, 16).replace('T', ' ') +
				' UTC';
}

const dollars = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	maximumFractionDigits: 12,
});
export function usd(credits: number, creditsPerUsd: number) {
	return dollars.format(credits / creditsPerUsd);
}

// A second or a token costs too little to read, so price a minute or a million.
const readable: Record<string, [times: number, unit: string]> = {
	second: [60, 'minute'],
	character: [1_000, '1,000 characters'],
	token: [1_000_000, '1M tokens'],
};
export function readablePrice(
	credits: number,
	unit: string,
	creditsPerUsd: number,
) {
	const [times, name] = readable[unit] ?? [1, unit];
	return { amount: usd(credits * times, creditsPerUsd), unit: name, times };
}
// A saved price has its unit in words: "Per second of audio", "Parse a page".
export const rateUnit = (description: string) =>
	description.split(' · ')[1]?.replace(/^per /, '') ??
	/^(?:Per|\w+ a) (call|second|character|page)\b/.exec(description)?.[1] ??
	'';

// How many units one Corsair Phone lookup uses, by the search that finds the
// number. A miss uses none. From Hub: oss/plugins/corsairphone PHONE_CREDITS.
export const phoneUnits = { standard: 5, deep: 250 };

// Match Hub's creditsForUsage before combining separate calls.
export function meteredCall(units: number, price: number, minimum = 0) {
	return Math.max(minimum, Math.ceil(Number((units * price).toFixed(6))));
}

// What one unit costs. Hub charges a call in whole credits, minimum included.
export function unitCost(unit: string, credits: number, minimum: number) {
	return unit === 'call'
		? { credits: meteredCall(1, credits, minimum), minimum: 0 }
		: { credits, minimum };
}
