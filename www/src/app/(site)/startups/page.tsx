import { Steps } from '@/components/site/kit/kit';
import { number } from '@/components/site/kit/numbers';
import { Block, DealTicket } from '@/components/site/pricing/deal-ticket';
import { OtherDeal } from '@/components/site/pricing/deals';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { FAQ } from '@/components/site/shell/frame';
import { deals, STARTUP_MAIL } from '@/lib/deals';
import { members, plans } from '@/lib/plans';
import { HUB_ME_BILLING_URL } from '@/lib/site-links';

const PATH = '/startups';
const { months, credits, halfPriceMonths } = deals.startup;
const title = 'Team is free for early startups.';
const lead = `Use the Team plan for ${months} months and pay nothing. Open-source companies get it too.`;
export const metadata = meta(PATH, title, lead);

export default function StartupsPage() {
	return (
		<Edition
			trail={[
				['Pricing', '/pricing'],
				['Startups', PATH],
			]}
			title={title}
			lead={lead}
			art={
				<DealTicket
					tone="startup"
					months={months}
					mark={<Block />}
					href={STARTUP_MAIL}
					label="Ask for your startup code"
				/>
			}
			actions={
				<a className="as-start" href={STARTUP_MAIL}>
					Ask for your code
				</a>
			}
		>
			<Chapter id="how" band title="How to get it.">
				<Steps
					steps={[
						{
							title: 'Check that you fit',
							body: (
								<>
									<p>
										<b>Startup:</b> less than 2 years old, with less than $5M
										raised.
									</p>
									<p>
										<b>Open source:</b> your main product is in a public repo,
										with an OSI-approved license.
									</p>
								</>
							),
						},
						{
							title: 'Email us',
							body: (
								<p>
									Write to{' '}
									<a className="ae-source" href={STARTUP_MAIL}>
										team@corsair.dev
									</a>{' '}
									from your company address. We reply with a code within one
									business day.
								</p>
							),
						},
						{
							title: 'Enter the code in Billing',
							body: (
								<p>
									Open{' '}
									<a className="ae-source" href={HUB_ME_BILLING_URL}>
										Billing
									</a>{' '}
									and add a card. You pay nothing while Team is free, and we
									remind you before the first charge.
								</p>
							),
						},
					]}
				/>
			</Chapter>
			<OtherDeal show="yc" />
			<FAQ
				groups={{
					Startups: [
						[
							'What do I get?',
							`The Team plan for ${months} months, with ${number(credits)} credits a month and ${members(plans.team)}.`,
						],
						[
							`What happens after ${months} months?`,
							`Team is half price for the next ${halfPriceMonths} months. Then it is the normal price. You can cancel in Billing at any time.`,
						],
						[
							'What do I write in the email?',
							'Your website, your founding date and how much you raised. A Crunchbase or AngelList page is enough. For open source, send the link to your public repo.',
						],
						[
							'Can I use two deals?',
							'No. Each company gets one. If you can get a bigger deal later, it replaces the first one.',
						],
					],
				}}
			/>
		</Edition>
	);
}
