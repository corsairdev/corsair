import { count, number } from '../kit/numbers';
import { Folio } from '../shell/folio';
import { costExamples } from './examples';
import { loadRates } from './load-rates';
import type { Weighed } from './luggage-scale';
import { LuggageScale } from './luggage-scale';
import { PriceBoard } from './price-board';
import { startingPrices } from './price-lists';
import { RateTable } from './rate-table';
import { rateStamp, readablePrice, unitCost, usd } from './rates';

// One example job, with its sum in a sentence.
function weigh(
	{
		name,
		title,
		quantity,
		unit,
		price,
		minimum,
		total,
		calls,
	}: ReturnType<typeof costExamples>[number],
	perUsd: number,
): Weighed {
	const cost = unitCost(unit, price, minimum);
	const each = readablePrice(cost.credits, unit, perUsd);
	const floor =
		cost.minimum * calls > price * quantity
			? ' The minimum is ' + usd(minimum, perUsd) + ' per call.'
			: '';
	return {
		name,
		title,
		dollars: total / perUsd,
		credits: total,
		sum:
			count(quantity / each.times, each.unit) +
			' at ' +
			each.amount +
			(quantity === each.times ? '.' : ' each.') +
			floor +
			' It takes ' +
			count(total, 'credit') +
			' from your plan.',
	};
}

export async function OperationBoard({
	full = false,
}: {
	full?: boolean;
	// Its place in the page's tabs, read from here by tabsOf.
	id?: string;
	stop?: string;
}) {
	const data = await loadRates();
	const live = !data.snapshot;
	if (full)
		return (
			<Folio
				id="rates"
				title="Every price, by provider."
				lead={
					data.snapshot
						? 'Live prices are not available now. These are the last ones we saved, so check the price in your agent before a paid call.'
						: 'Open a provider to see what each operation costs. Most have a price for one call, one page or one record.'
				}
			>
				<RateTable key={data.date} data={data} />
			</Folio>
		);
	const examples = live ? costExamples(data) : [];
	return (
		<Folio
			id="pricing"
			stop="Prices"
			band
			title="What does a tool call cost?"
			lead={
				live
					? 'Calls to your own apps, such as Slack and Linear, are free. Paid tools charge for each call, and these are the live prices.'
					: 'Calls to your own apps, such as Slack and Linear, are free. Live prices are temporarily unavailable, so check the price in your agent before you run a paid call.'
			}
			link={[
				live
					? 'See all ' + number(data.rows.length) + ' prices'
					: 'Explore paid APIs',
				'/paid-apis#rates',
			]}
		>
			{examples.length > 0 && (
				<LuggageScale
					jobs={examples.map((job) => weigh(job, data.creditsPerUsd))}
				/>
			)}
			{live && (
				<PriceBoard
					prices={startingPrices(data)}
					stamp={rateStamp(data)}
					minimum={usd(
						Math.max(...data.rows.map((row) => row.minCredits)),
						data.creditsPerUsd,
					)}
				/>
			)}
		</Folio>
	);
}
