import type { Rates } from '@/components/site/pricing/rates';
import {
	meteredCall,
	phoneUnits,
	rateStamp,
	usd,
} from '@/components/site/pricing/rates';

// The live price of a paid tool's calls, ready to put after a sentence. With no
// live price the page says nothing about it, and never an old one.
export function toolPrices(data: Rates, name: string) {
	const live = !data.snapshot;
	const rate = (operation: string) =>
		data.rows.find(
			(row) =>
				live &&
				row.name === name &&
				row.description.startsWith(operation + ' · '),
		);
	const money = (credits: number) => usd(credits, data.creditsPerUsd);
	// What some calls cost. Each call is rounded up on its own, as Hub does, and
	// the records are the ones that one call returns.
	const cost = (operation: string, { calls = 1, records = 1 } = {}) => {
		const row = rate(operation);
		return row?.credits == null
			? undefined
			: money(calls * meteredCall(records, row.credits, row.minCredits));
	};
	const phone = (search: keyof typeof phoneUnits) => {
		const row = rate('phones.find');
		return row?.credits == null
			? undefined
			: money(meteredCall(phoneUnits[search], row.credits, row.minCredits));
	};
	return {
		cost,
		phone,
		money,
		// "Find five people · $0.01"
		did: (what: string, price: string | undefined) =>
			price ? what + ' · ' + price : what,
		stamp: live
			? rateStamp(data) + '.'
			: 'Live prices are not available now. Ask your agent for the price first.',
	};
}
