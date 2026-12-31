import { plans } from '@/lib/plans';
import { number } from '../kit/numbers';
import { loadRates } from '../pricing/load-rates';
import { reach } from '../pricing/price-lists';

const { free } = plans;

/** What an app that costs credits costs you at first: nothing. */
export async function FreeCredits({ id }: { id: string }) {
	const far = reach(await loadRates(), id, free.credits);
	return (
		<p className="ig-free">
			<strong>{number(free.credits)} free credits every month.</strong>{' '}
			{far && `Enough for up to ${far}.`}
		</p>
	);
}
