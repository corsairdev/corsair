import { HUB_ME_BILLING_URL } from '@/lib/site-links';
import { PaidApisDrawing } from '../drawing/page-drawings';
import { Prompt } from '../kit/kit';
import { Chapter, Edition, meta } from '../shell/edition';
import { Folio } from '../shell/folio';
import { FAQ } from '../shell/frame';
import { jobReceipts } from './job-receipts';
import { Jobs } from './jobs';
import { loadRates } from './load-rates';
import { OperationBoard } from './operation-board';
import { Balance } from './price-board';
import { startingPrices } from './price-lists';
import { rateStamp } from './rates';

const lead =
	'Search the web, find a work email or transcribe a call, and pay for each call. Calls to your connected apps are free.';
export const apiMeta = meta(
	'/paid-apis',
	'Paid APIs for AI agents and their prices',
	lead,
);

export async function PaidApis() {
	const data = await loadRates();
	const live = !data.snapshot;
	const paid = startingPrices(data).length;
	const jobs = jobReceipts(data);
	return (
		<Edition
			title="Paid APIs for your agent."
			lead={lead}
			trail={[['Paid APIs', '/paid-apis']]}
			art={<PaidApisDrawing />}
			actions={
				<>
					<a className="as-start" href="#rates">
						See all prices
					</a>
					<a className="as-copy" href={'/paid-tools'}>
						People, Phone, Social and X
					</a>
				</>
			}
		>
			<Folio
				id="balance"
				stop="One balance"
				band
				title={
					live
						? `One balance pays for all ${paid} of them.`
						: 'One balance pays for all of them.'
				}
				lead="Corsair makes the call with its own account. Your balance pays for it, so you open no other accounts and buy no keys."
				link={['Compare plans', '/pricing']}
			>
				<Balance title="What each plan includes" />
				{jobs.length > 0 && <Jobs jobs={jobs} stamp={rateStamp(data)} />}
			</Folio>
			<OperationBoard full id="rates" stop="Prices" />
			<Chapter
				id="check"
				stop="Check first"
				band
				title="Ask for the price first."
				intro={
					<>
						<p>
							Your agent can read the price of a call before it runs one. Ask
							for it once, at the start of the chat.
						</p>
						<a href={HUB_ME_BILLING_URL} className="as-link">
							See your balance
						</a>
					</>
				}
			>
				<Prompt
					text="Before you run a paid call, tell me the app, the operation, its price and its minimum charge. Then wait for my yes. At the end, tell me what all the calls cost."
					note="Calls to your own apps are free, so your agent can run those at once."
				/>
			</Chapter>
			<FAQ
				groups={{
					Prices: [
						[
							'How do I check the price before a call?',
							'Ask your agent for the price first. Some providers charge per call. Others charge for the pages processed or the minutes of audio transcribed.',
						],
						[
							'How do prices match my plan’s credits?',
							'1,000 Corsair credits pay for $1 of calls. So a search at $0.02 takes 20 credits from your plan.',
						],
						[
							'What is a provider credit?',
							'It is the provider’s own unit. Multiply the units a call uses by the price of one unit, then check the minimum for that call.',
						],
						[
							'Do I need a separate account for each provider?',
							'No. Corsair Cloud makes these calls with its provider keys. The charge comes out of your Corsair balance.',
						],
						[
							'Does every search cost the same?',
							'No. Each provider has its own price. The list above shows if it charges for each search or by usage.',
						],
						[
							'What does “$1.00 per $1 of provider cost” mean?',
							'You pay what the provider reports for that call. If it reports $0.03, the call costs $0.03, unless the list shows a higher minimum.',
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
