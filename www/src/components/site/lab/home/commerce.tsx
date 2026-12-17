import { DEALS_MAIL, GATEWAY_PLANS } from '@/lib/gateway-plans';
import { HUB_ME_BILLING_URL } from '@/lib/site-links';
import { Converter, Plans } from './billing';
import { Chapter, Edition, meta } from './edition';
import { FAQ, Section } from './frame';
import { Prices } from './prices';
import { home } from './products';
import { snapshot } from './rates';
import './commerce.css';

const count = new Set(snapshot.rates.map((row) => row[0])).size;
const pricing =
	'Start free with 30 connections and 100 credits a month. Pro adds unlimited connections, more credits and team sharing.';
const apis =
	'Search the web, enrich a contact or transcribe a call. Corsair Cloud uses its own provider keys and charges your balance in credits.';
export const pricingMeta = meta(
	'/pricing',
	'Corsair MCP pricing · Free, Pro and Enterprise',
	pricing,
);
export const apiMeta = meta(
	'/paid-apis',
	'Paid APIs for AI agents and credit rates',
	apis,
);

function Balance() {
	return (
		<Section band id="credits">
			<div className="as-heading">
				<h2>One balance, {count} paid APIs.</h2>
				<a className="as-link" href={home + '/paid-apis'}>
					How paid APIs work
				</a>
			</div>
			<p>
				Enter a balance to see how much of each unit it could cover. Each row
				uses the whole balance independently. Estimates round down to complete
				units. Minimum charges and the amount held before a call can affect what
				runs.
			</p>
			<Converter />
		</Section>
	);
}
export function Pricing() {
	return (
		<Edition
			title="Plans for your agents."
			extra={{
				mainEntity: {
					'@type': 'Service',
					name: 'Corsair MCP gateway',
					offers: GATEWAY_PLANS.map((plan) => ({
						'@type': 'Offer',
						name: plan.name,
						description: plan.features.join('. '),
						...(plan.price.startsWith('$')
							? { price: plan.price.slice(1), priceCurrency: 'USD' }
							: {}),
					})),
				},
			}}
			lead={pricing}
			trail={[['Pricing', '/pricing']]}
		>
			<div className="as-width ae-plan-wrap">
				<Plans />
				<p>
					Eligible YC companies and startups can get 50% off Pro.{' '}
					<a className="as-link" href={DEALS_MAIL}>
						Ask about the discount
					</a>
				</p>
			</div>
			<Balance />
			<FAQ
				groups={{
					Plans: [
						[
							'What counts as a connection?',
							'One account in one app. Connecting both work and personal Gmail counts as two connections.',
						],
						[
							'What happens at 30 connections on Free?',
							'Existing accounts keep working. To add another, disconnect an account or upgrade to Pro.',
						],
						[
							'What costs credits?',
							'Calls that use Corsair’s provider keys, document parsing and the AI assistant in Hub use credits. Your plan lists tool calls separately.',
						],
						[
							'Do monthly credits roll over?',
							'No. Free includes 100 credits a month and Pro includes 10,000. Both plans can buy another 1,000 credits for $5.',
						],
						[
							'Can I cancel Pro?',
							'Yes. Cancel in Hub under Billing. Pro continues until the end of the period you paid for, then your account moves to Free.',
						],
						[
							'Does this include the developer dashboard?',
							'Your login works for both. The MCP plan and developer dashboard are billed separately.',
						],
					],
				}}
			/>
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
						Convert credits
					</a>
				</>
			}
		>
			<Chapter
				title="Paid APIs at a glance."
				band
				intro={
					<p>
						Choose a provider by name in your request. The same balance covers
						all {count} providers on this board.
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
			<Section className="as-half ae-full" id="rates">
				<div>
					<h2>Provider rates.</h2>
					<p>
						These are Corsair Cloud rates from <code>list_operations</code> on{' '}
						{snapshot.date}. Check the operation before a large job.
					</p>
					<p>
						At these rates, parsing ten pages with Reducto uses ten credits.
						Splitting those pages costs another twenty.
					</p>
					<a className="as-link" href={home + '/pricing#credits'}>
						Estimate a job
					</a>
				</div>
				<Prices expanded />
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
							'Open Billing in Corsair Hub. Free and Pro both support packs of 1,000 credits for $5.',
						],
					],
				}}
			/>
		</Edition>
	);
}
