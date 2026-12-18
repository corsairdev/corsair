import { HUB_ME_BILLING_URL } from '@/lib/site-links';
import { Plans } from './billing';
import { Chapter, Edition, meta } from './edition';
import { FAQ, Section } from './frame';
import { freeSummary, pricingQuestions } from './plans';
import { Prices } from './prices';
import { home } from './products';
import { snapshot } from './rates';
import './commerce.css';
import { RateTable } from './rate-table';

const count = new Set(snapshot.rates.map((row) => row[0])).size;
const pricing = 'Choose a plan by monthly tool calls. ' + freeSummary;
const apis =
	'Search the web, enrich a contact or transcribe a call. Corsair Cloud uses its own provider keys and charges your balance in credits.';
export const pricingMeta = meta(
	'/pricing',
	'Corsair MCP pricing · Free, Starter, Pro and Growth',
	pricing,
);
export const apiMeta = meta(
	'/paid-apis',
	'Paid APIs for AI agents and credit rates',
	apis,
);

export function Pricing() {
	return (
		<Edition
			title="Pricing by usage."
			lead="Calls to your apps count as tool calls. Paid APIs also use credits."
			trail={[['Pricing', '/pricing']]}
		>
			<Plans />
			<FAQ groups={{ Plans: pricingQuestions }} />
		</Edition>
	);
}

export function PaidApis() {
	return (
		<Edition
			title="Paid APIs for your agent."
			lead={apis}
			trail={[['Paid APIs', '/paid-apis']]}
			art={<Prices />}
			actions={
				<>
					<a className="as-start" href="#rates">
						See all rates
					</a>
					<a className="as-copy" href={home + '/pricing#credits'}>
						Estimate usage
					</a>
				</>
			}
		>
			<Chapter
				title="Pay for the work your agent does."
				band
				intro={
					<p>
						Choose a provider by name in your request. One balance covers all{' '}
						{count} providers.
					</p>
				}
			>
				<ol className="ae-steps">
					<li>
						<strong>Check the unit</strong>
						<p>
							Ask your agent to look up the operation with{' '}
							<code>list_operations</code>. A search, a page and a second of
							audio have different rates.
						</p>
					</li>
					<li>
						<strong>Reserve credits</strong>
						<p>
							Corsair sets aside credits before sending the request. For
							example, Firecrawl holds one credit for a scrape and two for a
							search.
						</p>
					</li>
					<li>
						<strong>Settle the call</strong>
						<p>
							Corsair records the usage and charges for the units consumed.
							Review your balance in Hub.
						</p>
						<a href={HUB_ME_BILLING_URL} className="as-link">
							Open billing
						</a>
					</li>
				</ol>
			</Chapter>
			<Section id="rates" className="as-rule">
				<div className="as-heading">
					<h2>All API prices.</h2>
					<a href={home + '/pricing#credits'} className="as-link">
						Estimate usage
					</a>
				</div>
				<RateTable />
			</Section>
			<FAQ
				groups={{
					Credits: [
						[
							'Do I need a separate account for each provider?',
							'No. Corsair Cloud makes these calls with its provider keys. The charge comes out of your Corsair balance.',
						],
						[
							'Does one search always cost one credit?',
							'No. A Parallel search costs two credits and an Apollo people search costs one in the December 17, 2026 rate list. Some providers charge by usage.',
						],
						[
							'How does a cost-based rate work?',
							'Exa, AnyAPI and DataForSEO measure the underlying provider cost. At the listed rates, $1 of provider cost uses 100 credits. Exa has a one-credit minimum.',
						],
						[
							'Does the amount held always equal the charge?',
							'No. A hold reserves a budget before the provider responds. The final charge depends on the operation and actual usage.',
						],
						[
							'How can I add credits?',
							'Open Billing in Corsair Hub to see available credit packs.',
						],
					],
				}}
			/>
		</Edition>
	);
}
