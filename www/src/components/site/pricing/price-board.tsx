import { packPrice } from '@/lib/plans';
import { planBalance } from './plans';
import type { startingPrices } from './price-lists';
import { ProviderMark } from './provider-mark';
import { providerId, providerRates } from './providers';
import './price-board.css';

// What each plan pays for in a month, and the price of more.
export function Balance({ title }: { title: string }) {
	return (
		<div className="pb-balance">
			<h3>{title}</h3>
			<ul>
				{planBalance.map(([name, amount]) => (
					<li key={name}>
						<span>{name}</span>
						<strong>{amount}</strong>
						credits a month
					</li>
				))}
				<li>
					<span>More</span>
					<strong>{packPrice}</strong>
					for 1,000 credits
				</li>
			</ul>
		</div>
	);
}

// Paid providers with what their calls start at.
export function Providers({
	prices,
	href,
	pick,
}: {
	prices: ReturnType<typeof startingPrices>;
	href: (id: string) => string;
	// Opens a provider in the same place. The link still works in a new tab.
	pick?: (name: string) => void;
}) {
	return (
		<ul className="pb-list">
			{prices.map(({ name, price }) => (
				<li key={name}>
					<a
						href={href(providerId(name))}
						onClick={
							pick &&
							((event) => {
								if (event.metaKey || event.ctrlKey || event.shiftKey) return;
								event.preventDefault();
								pick(name);
							})
						}
					>
						<ProviderMark name={name} />
						<span>
							<strong>{name}</strong>
							{price}
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

// Every paid provider on the live price list, each with a link to its prices.
export function PriceBoard({
	prices,
	stamp,
	minimum,
}: {
	prices: ReturnType<typeof startingPrices>;
	stamp: string;
	// The highest minimum on the list, in dollars.
	minimum: string;
}) {
	return (
		<div className="pb">
			<Balance title={`One balance pays for all ${prices.length} of them.`} />
			<Providers prices={prices} href={providerRates} />
			<p>
				1,000 credits pay for $1 of calls. Some calls have a minimum charge of
				up to {minimum}. {stamp}.
			</p>
		</div>
	);
}
