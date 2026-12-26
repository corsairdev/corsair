import { loadRates } from '@/components/site/pricing/load-rates';
import { meta } from '@/components/site/shell/edition';
import { Guide, guides } from '../guide';
import { toolPrices } from '../prices';

export const metadata = meta(
	'/paid-tools/phone',
	'Corsair Phone · Find a phone number from a LinkedIn profile',
	guides.phone.lead,
);
export default async function Phone() {
	const { phone, did, stamp } = toolPrices(await loadRates(), 'Corsair Phone');
	const standard = phone('standard');
	const deep = phone('deep');
	return (
		<Guide
			tool="phone"
			price={
				standard && deep
					? `${standard} for a number from the standard search, ${deep} from the deep one. A miss is free.`
					: 'You pay for a number it finds. A miss is free.'
			}
			result={{
				title: 'What number can I call?',
				lead: 'Two searches run in order. The deep search costs more, and it runs only when the standard one finds nothing.',
				stamp,
				examples: [
					{
						name: 'Standard search finds it',
						calls: [
							{
								call: 'phones.find',
								did: did('Find a number for Mira Chen', standard),
							},
						],
						rows: [
							['Mobile', '+1 202 555 0142'],
							['Do-not-call list', 'Not checked. Check it before you call.'],
						],
					},
					{
						name: 'Deep search finds it',
						calls: [
							{
								call: 'phones.find',
								did: did('Try standard, then find it in deep', deep),
							},
						],
						rows: [
							['Mobile', '+1 202 555 0179'],
							[
								'Do-not-call list',
								'On the US list. Do not call without permission.',
							],
						],
					},
					{
						name: 'No number',
						calls: [
							{
								call: 'phones.find',
								did: 'Both searches find nothing · Free',
							},
						],
						rows: [
							['Mobile', 'None on record'],
							['What next', 'Look up a work email with Corsair People.'],
						],
					},
				],
			}}
			prompts={[
				{
					title: 'Ask for a price before a number',
					text: 'Check whether Corsair Phone is available on this connection. List its operations, what each one needs, its price and what a miss costs. Stop before you run a lookup or use another provider.',
					note: 'If Phone is missing, check which Corsair account your agent signed in with.',
				},
				{
					title: 'Find one number',
					text: 'Use Corsair Phone to find a number for [person’s LinkedIn URL]. Use the standard search only. Tell me if the number is on a do-not-call list and what the lookup cost.',
					note: 'Want to try harder? Ask for the deep search after you see the first result.',
				},
			]}
			facts={[
				[
					'It needs a LinkedIn profile',
					'It can’t search by name or email. Corsair People gives you the profile link.',
				],
				[
					'You can switch the deep search off',
					standard
						? `Ask for the standard search only. One lookup then costs ${standard} at most.`
						: 'Ask for the standard search only, and the lookup stops there.',
				],
				[
					'It reports do-not-call lists',
					'The deep search shows the lists it checked. An empty result means not checked. It does not mean you may call.',
				],
				[
					'It doesn’t call or text anyone',
					'You get the number and what the lookup cost. What you do with it is up to you.',
				],
			]}
			questions={[
				[
					'Why is the price dated?',
					'The date tells you when the rates were checked. If you see saved rates, confirm the price with your agent before running a lookup.',
				],
				[
					'Can I use the number immediately?',
					'Check that it belongs to the intended person, respect any restrictions and confirm you have permission to contact them. Finding a number does not establish consent.',
				],
				[
					'What if I only need an email?',
					'Use Corsair People with the person’s LinkedIn profile. You can skip the phone lookup.',
				],
			]}
		/>
	);
}
