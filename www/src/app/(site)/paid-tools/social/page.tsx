import { loadRates } from '@/components/site/pricing/load-rates';
import { meta } from '@/components/site/shell/edition';
import { Guide, guides } from '../guide';
import { toolPrices } from '../prices';

export const metadata = meta(
	'/paid-tools/social',
	'Corsair Social · Creator search and public contact emails',
	guides.social.lead,
);
// Hub's own description of creators.findEmails: "a few to 20 credits".
const emailLimit = 20;
export default async function Social() {
	const { cost, did, money, stamp } = toolPrices(
		await loadRates(),
		'Corsair Social',
	);
	const page = cost('creators.search');
	const email = page && money(emailLimit);
	return (
		<Guide
			tool="social"
			price={
				page
					? `${page} for a page of results, a profile or a post. An email lookup costs up to ${email}.`
					: 'You pay for each call, even when a creator lists no email.'
			}
			result={{
				title: 'Who reviews quiet keyboards?',
				lead: 'Search by topic, then read recent posts to see who fits. Look for an email only when you have chosen someone.',
				stamp,
				examples: [
					{
						name: 'Find creators',
						calls: [
							{
								call: 'creators.search',
								did: did(
									'Search YouTube and Instagram',
									cost('creators.search', { calls: 2 }),
								),
							},
							{
								call: 'creators.posts',
								did: did(
									'Read two creators’ latest posts',
									cost('creators.posts', { calls: 2 }),
								),
							},
						],
						rows: [
							[
								'Desk Notes on YouTube',
								'Tests silent switches in a shared office. It fits.',
							],
							[
								'Key Journal on Instagram',
								'Reviews a split keyboard for small desks. It says nothing about noise.',
							],
						],
					},
					{
						name: 'Look for an email',
						calls: [
							{
								call: 'creators.findEmails',
								did: did(
									'Check the creator’s public pages',
									email && 'up to ' + email,
								),
							},
						],
						rows: [
							['Email', 'hello@desknotes.example'],
							['Found on', 'The About page of the YouTube channel'],
						],
					},
					{
						name: 'Read one post',
						calls: [
							{
								call: 'posts.get',
								did: did('Open one video from its link', cost('posts.get')),
							},
						],
						rows: [
							['Post', 'Silent switches in an open office, tested'],
							['Numbers', '48,200 views and 1,930 likes'],
						],
					},
				],
			}}
			prompts={[
				{
					title: 'Find creators through recent posts',
					text: 'Use Corsair Social to find two creators on YouTube or Instagram who review [quiet mechanical keyboards for shared offices]. Show me the planned searches and profile checks with the price of each, and wait for my yes. Then show the creator, a recent post, its link and why it fits. Stop before looking up contact details.',
					note: 'Open the original posts before you choose a creator.',
				},
				{
					title: 'Check one creator for an email',
					text: 'Use Corsair Social to check [creator profile URL] for a public contact email. Include the page it is on. If no email is public, say so. Don’t send a message.',
					note: 'This is a separate lookup, and it costs more than reading a profile.',
				},
			]}
			facts={[
				[
					'It searches four networks',
					'TikTok, Instagram, YouTube and Threads. It also reads profiles on Bluesky and Twitch.',
				],
				[
					'It can’t read X',
					<>
						Use{' '}
						<a className="ae-source" href="/paid-tools/x">
							Corsair X
						</a>{' '}
						for posts and profiles on X.
					</>,
				],
				[
					'It finds public emails only',
					'It reads the creator’s own pages. Many list no email, and you still pay for the call.',
				],
				[
					'Ask for the source',
					'Tell your agent to link each post and profile, so you can judge the fit yourself.',
				],
			]}
			questions={[
				[
					'How much does a shortlist cost?',
					'The cost depends on the calls your agent makes and the units each uses. Two creators can take several searches and profile checks.',
				],
				[
					'What if no email is listed?',
					'Many creators publish no contact email. The call can still be charged even when the email field is empty.',
				],
				[
					'Can I start with a known profile?',
					'Yes. Give your agent the creator’s profile and ask for recent posts or a public contact email. Skip the broader search.',
				],
			]}
		/>
	);
}
