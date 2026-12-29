import { credits, plans as facts, packPrice } from '@/lib/plans';
import { number } from '../kit/numbers';
import { Edition, meta } from '../shell/edition';
import type { Questions } from '../shell/faq';
import { Folio } from '../shell/folio';
import { FAQ } from '../shell/frame';
import { Budget } from './budget';
import { Buys } from './buys';
import { Deals } from './deals';
import { costExamples } from './examples';
import { loadRates } from './load-rates';
import { PlanCards } from './plan-cards';
import { freeSummary, plans, pricingQuestions } from './plans';
import { startingPrices } from './price-lists';
import { rateStamp } from './rates';
import './pricing-page.css';

export const pricingMeta = meta(
	'/pricing',
	'Corsair MCP pricing · ' + plans.map((p) => p.name).join(', '),
	'App calls are unlimited on every plan. ' + freeSummary,
);

// The homepage has the shared ones too. These say what happens at a limit.
const [uses, stay, counts, startups, fails] = pricingQuestions;
const questions: Questions = {
	Credits: [
		uses,
		[
			'What happens when I use all my credits?',
			`Your own apps keep working, because only paid calls use the balance. You can buy more in Billing, on any plan. 1,000 credits cost ${packPrice}.`,
		],
		[
			'Do credits expire?',
			'Credits that come with your plan expire at the end of the month. Credits you buy never expire.',
		],
		stay,
		fails,
	],
	Plans: [
		[
			'How is Team different from Pro?',
			`Team includes ${credits(facts.team)}, and Pro includes ${number(facts.pro.credits)}. Team is one price for the whole workspace, not for each person.`,
		],
		counts,
		[
			`What if I have ${facts.free.connections} accounts on Free?`,
			'The accounts you connected keep working. To add one more, remove one or choose Pro.',
		],
		[
			'How do I cancel?',
			'Cancel in Billing. You keep the plan until the end of the time you paid for.',
		],
		startups,
		[
			'Is this the same as the SDK’s plans?',
			'No. These plans are for your own agents. If you build a product for customers, see the developer plans.',
		],
	],
};
export async function Pricing() {
	const data = await loadRates();
	const paid = startingPrices(data).length;
	const jobs = costExamples(data).filter((row) => row.total > 0);
	return (
		<Budget>
			<Edition
				title="Your apps are free on every plan."
				lead={`App calls are unlimited. Credits open ${data.snapshot ? 'every paid API' : paid + ' paid APIs'}: work emails, phone numbers, web search and more.`}
				trail={[['Pricing', '/pricing']]}
				art={
					<p className="bl-other">
						Building for customers?
						<a className="as-link" href="/developers#pricing">
							See developer pricing
						</a>
					</p>
				}
				compact
				main
				layout="pricing"
				front={<PlanCards />}
			>
				<Folio
					id="credits"
					stop="What it buys"
					band
					title={
						data.snapshot
							? 'One balance pays for every paid API.'
							: `One balance pays for all ${paid} paid APIs.`
					}
					lead="No other accounts, no keys. Spend a month’s credits on any one of these, or mix them."
					link={['See all prices', '/paid-apis#rates']}
				>
					<Buys jobs={jobs} stamp={rateStamp(data)} />
				</Folio>
				<Deals />
				<FAQ groups={questions} />
			</Edition>
		</Budget>
	);
}
