import { HUB_ME_BILLING_URL } from '@/lib/site-links';
import { Plans } from './billing';
import { Edition, meta } from './edition';
import { FAQ, Section } from './frame';
import {
	billingQuestions,
	callsLabel,
	creditLabel,
	definitions,
	format,
	free,
	freeSummary,
	plans,
	priceLabel,
} from './plans';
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
	'Corsair MCP pricing · ' + plans.map((p) => p.name).join(', '),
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
			lead={`Start free with ${format(free.calls)} tool calls and ${creditLabel(free)} credits a month.`}
			trail={[['Pricing', '/pricing']]}
		>
			<Plans />
			<Section className="ae-glossary">
				<h2>Pricing at a glance.</h2>
				<dl>
					{definitions.map(([term, text]) => (
						<div key={term}>
							<dt>{term}</dt>
							<dd>{text}</dd>
						</div>
					))}
				</dl>
			</Section>
			<Section className="as-rule ae-compare">
				<h2>Compare plans.</h2>
				<table aria-label="Monthly plan comparison">
					<thead>
						<tr>
							<th scope="col">Plan</th>
							{plans.map((p) => (
								<th scope="col" key={p.name}>
									{p.name}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						<tr>
							<th scope="row">Monthly price</th>
							{plans.map((p) => (
								<td key={p.name}>{priceLabel(p)}</td>
							))}
						</tr>
						<tr>
							<th scope="row">Tool calls</th>
							{plans.map((p) => (
								<td key={p.name}>{callsLabel(p, true)}</td>
							))}
						</tr>
						<tr>
							<th scope="row">Credits</th>
							{plans.map((p) => (
								<td key={p.name}>{creditLabel(p)}</td>
							))}
						</tr>
						<tr>
							<th scope="row">Connected apps</th>
							{plans.map((p) => (
								<td key={p.name}>Unlimited</td>
							))}
						</tr>
					</tbody>
				</table>
			</Section>
			<FAQ groups={{ Plans: billingQuestions }} />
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
			<Section id="rates" className="as-rule">
				<div className="as-heading">
					<h2>All API prices.</h2>
					<a href={home + '/pricing#credits'} className="as-link">
						Estimate usage
					</a>
				</div>
				<RateTable />
			</Section>
			<Section band className="ae-glossary">
				<div className="as-heading">
					<h2>How charges work.</h2>
					<a href={HUB_ME_BILLING_URL} className="as-link">
						Open billing
					</a>
				</div>
				<dl>
					<div>
						<dt>One balance</dt>
						<dd>
							Use the same credits across all {count} providers. Name the
							provider in your request.
						</dd>
					</div>
					<div>
						<dt>Unit price</dt>
						<dd>
							Ask your agent to check <code>list_operations</code> for the rate
							per page, search or second of audio.
						</dd>
					</div>
					<div>
						<dt>Credit hold</dt>
						<dd>
							Corsair reserves credits before the call. A Firecrawl scrape holds
							one credit and a search holds two.
						</dd>
					</div>
					<div>
						<dt>Final charge</dt>
						<dd>
							Corsair charges for actual usage once the provider responds.
						</dd>
					</div>
				</dl>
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
							'How can I add credits?',
							'Open Billing in Corsair Hub to see available credit packs.',
						],
					],
				}}
			/>
		</Edition>
	);
}
