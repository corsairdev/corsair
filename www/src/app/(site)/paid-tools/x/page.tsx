import { loadRates } from '@/components/site/pricing/load-rates';
import { meta } from '@/components/site/shell/edition';
import { Guide, guides } from '../guide';
import { toolPrices } from '../prices';

export const metadata = meta(
	'/paid-tools/x',
	'Corsair X · Posts, replies and profiles from X for your agent',
	guides.x.lead,
);
export default async function CorsairX() {
	const { cost, did, stamp } = toolPrices(await loadRates(), 'Corsair X');
	const page = cost('posts.search');
	return (
		<Guide
			tool="x"
			price={
				page
					? page + ' for each call or page of results. A failed call is free.'
					: 'You pay for each call or page of results. A failed call is free.'
			}
			result={{
				title: 'What do people say about you?',
				lead: 'Search for your product’s name. Your agent sorts the posts and links each one, so you can open it and reply yourself.',
				stamp,
				examples: [
					{
						name: 'Search posts',
						calls: [
							{
								call: 'posts.search',
								did: did('Read one page about Northpine', page),
							},
						],
						rows: [
							['Praise', '“Northpine export finally keeps the last row.”'],
							[
								'Question',
								'“Does Northpine support SSO yet? Asking for my team.”',
							],
							['Bugs', 'None on this page'],
						],
					},
					{
						name: 'Prepare for a call',
						calls: [
							{
								call: 'users.get',
								did: did('Read the profile', cost('users.get')),
							},
							{
								call: 'users.posts',
								did: did('Read the latest page of posts', cost('users.posts')),
							},
						],
						rows: [
							['Works on', 'Field operations at a delivery company'],
							['Posted about', 'Moving 40 people to single sign-on'],
							['Ask', 'Which app was the hardest to move?'],
						],
					},
					{
						name: 'Read the replies',
						calls: [
							{
								call: 'posts.replies',
								did: did(
									'Read one post and its first replies',
									cost('posts.replies'),
								),
							},
						],
						rows: [
							['Post', '“We moved our reports to Northpine this week.”'],
							['Most replies ask', 'How long the move took'],
						],
					},
				],
			}}
			prompts={[
				{
					title: 'Group this week’s mentions',
					text: 'Use Corsair X to search for posts about [your product] from the last 7 days. Read one page of results. Group them into praise, bugs and questions, and link each post. Tell me what the search cost.',
					note: 'Each extra page is another call.',
				},
				{
					title: 'Prepare for a call',
					text: 'Use Corsair X to look up [handle] and read their latest page of posts. Tell me what they work on, what they posted about this month and one thing to ask them. Link the posts you used.',
					note: 'Use a public account. Private posts stay private.',
				},
			]}
			facts={[
				[
					'It searches posts',
					'By words, account and date. It can also search for people and lists.',
				],
				[
					'It reads one post',
					'The text, media and counts, with its first replies and the accounts that reposted it.',
				],
				[
					'It reads an account',
					'Bio, links and follower counts, then its posts, replies, followers and who it follows.',
				],
				['It lists trends', 'What people on X talk about now.'],
				[
					'It can’t post, like or message',
					'To post, connect your own X account with your own X developer app.',
				],
				[
					'It reads a page at a time',
					'Tell your agent how many pages to read. Each one is a new call.',
				],
			]}
			questions={[
				[
					'Do I need an X account or a developer app?',
					'No. Corsair makes the call for you, and you pay for it from your Corsair balance.',
				],
				[
					'Can my agent post with it?',
					'No. Corsair X only reads. To post, connect your own X account with your own X developer app.',
				],
				[
					'What does a longer search cost?',
					'Results come a page at a time, and each page is one call. Tell your agent how many pages to read.',
				],
			]}
		/>
	);
}
