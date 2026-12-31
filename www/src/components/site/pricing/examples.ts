import type { Rates } from './rates';
import { meteredCall } from './rates';

// Jobs people know, with the operation that does each one.
const examples = [
	[
		'Brave Search',
		'web.search · per call',
		'Per call',
		'Search the web',
		1,
		'call',
		'searches',
	],
	[
		'Reducto',
		'parse.parse · per page',
		'Parse a page',
		'Parse a 12-page PDF',
		12,
		'page',
		'PDFs of 12 pages',
	],
	[
		'Corsair People',
		'people.enrich · per record',
		'Person or company found',
		'Enrich 25 contacts',
		25,
		'record',
		'lists of 25 contacts',
	],
	[
		'Firecrawl',
		'map.run · per call',
		null,
		'Map a website',
		1,
		'call',
		'site maps',
	],
	[
		'Deepgram',
		'media.transcribe · per second',
		null,
		'Transcribe a 30-minute call',
		1800,
		'second',
		'calls of 30 minutes',
	],
	[
		'Parallel',
		'images.search · per call',
		null,
		'Run five image searches',
		5,
		'call',
		'sets of five searches',
	],
] as const;

export function costExamples(data: Rates) {
	return examples.flatMap(
		([name, operation, legacy, title, amount, basis, volume]) => {
			const rate = data.rows.find(
				(row) =>
					row.name === name &&
					row.description === (data.snapshot ? legacy : operation),
			);
			if (rate?.credits == null) return [];
			const calls = basis === 'call' ? amount : 1;
			const unitsPerCall = amount / calls;
			const total =
				calls * meteredCall(unitsPerCall, rate.credits, rate.minCredits);
			const perThousand = total > 0 ? Math.floor(1000 / total) : null;
			return [
				{
					name,
					title,
					quantity: amount,
					unit: basis,
					price: rate.credits,
					minimum: rate.minCredits,
					calls,
					total,
					volumeLabel: volume,
					perThousand,
				},
			];
		},
	);
}

export function peopleExample(data: Rates) {
	const find = (op: string) =>
		data.rows.find(
			(row) =>
				row.name === 'Corsair People' &&
				row.description ===
					(data.snapshot ? 'Person or company found' : op + ' · per record'),
		);
	const employee = find('companies.listEmployees');
	const email = find('people.findWorkEmail');
	if (
		employee?.credits == null ||
		email?.credits == null ||
		employee.minCredits ||
		email.minCredits
	)
		return null;
	// The employee list is one call. Email lookups are separate calls.
	const list = meteredCall(5, employee.credits);
	const lookup = meteredCall(1, email.credits);
	const emails = 3 * lookup;
	return {
		list,
		emails,
		total: list + emails,
		preview: meteredCall(2, employee.credits),
		email: lookup,
	};
}
