import { Steps } from '@/components/site/kit/kit';
import { number } from '@/components/site/kit/numbers';
import { DealTicket } from '@/components/site/pricing/deal-ticket';
import { OtherDeal } from '@/components/site/pricing/deals';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { FAQ } from '@/components/site/shell/frame';
import { YCMark } from '@/components/site/shell/marks';
import { deals, YC_MAIL } from '@/lib/deals';
import { members, plans } from '@/lib/plans';
import { HUB_ME_BILLING_URL, YC_URL } from '@/lib/site-links';

const PATH = '/yc';
const { yc, alumni } = deals;
const title = 'Team is free for YC companies.';
const lead = `Use the Team plan for ${yc.months} months and pay nothing. We are a YC company too.`;
export const metadata = meta(PATH, title, lead);

export default function YCPage() {
	return (
		<Edition
			trail={[
				['Pricing', '/pricing'],
				['YC', PATH],
			]}
			title={title}
			lead={lead}
			art={
				<DealTicket
					tone="yc"
					months={yc.months}
					mark={<YCMark />}
					href={HUB_ME_BILLING_URL}
					label="Enter your YC code in Billing"
				/>
			}
			actions={
				<>
					<a className="as-start" href={HUB_ME_BILLING_URL}>
						Enter your code
					</a>
					<a className="as-copy" href={YC_URL}>
						Corsair on Y Combinator
					</a>
				</>
			}
		>
			<Chapter id="how" band title="How to get it.">
				<Steps
					steps={[
						{
							title: 'Copy your code',
							body: 'It is on the deals page on Bookface.',
						},
						{
							title: 'Enter it in Billing',
							body: 'Add a card. You pay nothing while Team is free, and we remind you before the first charge.',
						},
						{
							title: 'Send us one email',
							body: (
								<p>
									Write to{' '}
									<a className="ae-source" href={YC_MAIL}>
										team@corsair.dev
									</a>{' '}
									from the address you used in Billing, so we can check it.
								</p>
							),
						},
					]}
				/>
			</Chapter>
			<OtherDeal show="startup" />
			<FAQ
				groups={{
					YC: [
						[
							'What do I get?',
							`The Team plan for ${yc.months} months, with ${number(yc.credits)} credits a month and ${members(plans.team)}. If you are not in the current batch, you get ${number(yc.laterCredits)} credits a month in the second year.`,
						],
						[
							`What happens after ${yc.months} months?`,
							'Team is half price for as long as you keep it. You can cancel in Billing at any time.',
						],
						[
							'I was in YC, and this is my next company.',
							`A company founded by YC alumni gets Team free for ${alumni.months} months, with ${number(alumni.credits)} credits a month. Then it is half price too. Your code is also on Bookface.`,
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
