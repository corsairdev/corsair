import { counts } from '../catalog/counts';
import type { Product } from '../shell/products';
import type { Guide } from './page-parts';

type Pair = readonly [string, string];
type Copy = {
	title: Pair;
	intro: string;
	// The small line on the picture people share.
	detail: string;
	questions: [string, string][];
};
// The words of the product pages. Each follows the order in page-parts.tsx.
type Words = Copy & Pick<Guide, 'show' | 'limits' | 'tasks'>;

// The directory has its own page and only needs an opening and questions.
const apps: Copy = {
	title: ['Choose which accounts', 'your agent can use.'],
	intro:
		'Connect two accounts from the same app and give each its own rules. Your agent can read one inbox and draft replies in another.',
	detail: counts.apps + ' apps',
	questions: [
		[
			'Which apps can I connect?',
			'The catalog includes email, chat, calendars, CRM, developer tools and more. Search the integrations directory for a specific app and its actions.',
		],
		[
			'Do I need an API key?',
			'It depends on the app. Some offer OAuth sign-in, some accept an API key and some support both.',
		],
		[
			'What if an app needs my own OAuth credentials?',
			'For some providers you need to register an OAuth app with the provider before connecting the account. Other providers support one-click sign-in.',
		],
		[
			'Can two accounts have different rules?',
			'Yes. Give one account Read access and set another to Strict so writes wait for approval and destructive calls are blocked.',
		],
		[
			'What should I check before a write?',
			'Check both the link mode and the account mode. For a first read-only test, choose Read on both.',
		],
		[
			'What does an approval cover?',
			'You see the action and its arguments. Your approval covers that one call, once.',
		],
	],
};

const agents: Words = {
	title: ['See what each', 'agent does.'],
	intro:
		'All your agents use one Corsair link. Look up any call to see which agent made it, what it changed and how it ended.',
	detail: 'One link for every agent',
	show: {
		title: 'Who reopened the checkout bug?',
		lead: 'Three agents worked on issue LIN-482. Open each call to see what it changed and what you asked for.',
	},
	limits: {
		title: 'What to know about sign-ins.',
		lead: 'Each agent signs in to your link one time. You can end any sign-in.',
		cards: [
			[
				'End a sign-in',
				'Remove the agent from the link’s sign-in list. It must sign in again to use your apps.',
			],
			[
				'See who changed it',
				'Activity shows Cursor or Claude next to each call. It doesn’t show which device the agent ran on.',
			],
			[
				'If an agent can’t sign in',
				'Use the link’s own address and an API key from Corsair Hub. Keep the key out of the chat.',
			],
		],
		facts: [
			[
				'Start with a read',
				'Set the link to Read and ask for one record you know. Then find that call in Activity.',
			],
			[
				'How far back you can look',
				'Activity lists the last 30 days. Filter it by app, agent or words.',
			],
			[
				'What isn’t there',
				'A change made directly in the app. Activity covers only calls through Corsair.',
			],
		],
		link: ['Explore call history', '/history'],
	},
	tasks: {
		title: 'Give your new agent a task.',
		lead: 'Each page has a prompt to paste and the answer to expect.',
		jobs: [
			'executive-assistant-morning-briefing',
			'draft-gmail-replies-with-claude',
			'github-issues-to-linear',
		],
	},
	questions: [
		[
			'How do I know my agent connected?',
			'Check the link’s sign-in list. Ask your agent which accounts it can reach and compare them with the ones on that link.',
		],
		[
			'Can I use a key instead of OAuth?',
			'Yes. Use the link’s own address and an API key from Corsair Hub. Keep the key out of chat.',
		],
		[
			'Where can I check a change?',
			'Look in Activity for the app and action. Check the current state in the app before retrying.',
		],
		[
			'Why did a client ask me to sign in again?',
			'Some clients replace an earlier sign-in on the same link. A refresh token also expires after 30 days without use.',
		],
		[
			'Can I limit changes?',
			'Set your link to Read to refuse writes, or use Strict to review writes and refuse destructive calls. You can also set a mode for an individual account.',
		],
	],
};

const team: Words & Pick<Guide, 'how'> = {
	title: ['Share access.', 'Keep the key.'],
	intro:
		'Let a teammate use one connected account through their own agent. Choose what they can do and when their access ends.',
	detail: 'Read only, or read and act',
	show: {
		title: 'Share GitHub with Maya.',
		lead: 'Choose what Maya’s agent can do and for how long. See what happens to each request.',
	},
	how: {
		title: 'Share your first account.',
		result:
			'Start with Read only and an end date. You can share again with more access later.',
		prompt:
			'Use the GitHub account shared with me to list the open pull requests that need a review.',
		note: 'This one is for your teammate, after they add the account. With Read only, a comment or a merge is refused.',
		steps: [
			[
				'Choose the account',
				'Connect the app first. Open Team in Corsair, select Share apps and tick the account.',
			],
			[
				'Set the limits',
				'Enter one person’s email or pick a team. Choose Read only or Read and act, then an end date.',
			],
			[
				'Let them add it',
				'Your teammate finds the share under Needs you and adds it to their link. They don’t sign in to your account.',
			],
			[
				'Stop it when the work is done',
				'Stop sharing in Team. Ask your teammate to repeat the lookup and confirm that access has ended.',
			],
		],
	},
	limits: {
		title: 'What a share covers.',
		lead: 'The account stays yours. A share only lends its use.',
		cards: [
			[
				'One account at a time',
				'Your other accounts stay private, even other accounts in the same app.',
			],
			[
				'It can end by itself',
				'Choose the last day when you share. After it, their agent’s calls are refused.',
			],
			[
				'It waits for them',
				'Their agent can’t use the account until your teammate adds it to a link.',
			],
		],
		facts: [
			[
				'Who gets it',
				'One person, by email, or everyone on a team you choose.',
			],
			[
				'Your key stays with you',
				'The other agent calls the app through Corsair. It never receives the password or token.',
			],
			[
				'Their link has a rule too',
				'If their link is on Read, their agent can’t make changes, even with Read and act.',
			],
			[
				'What stopping can’t undo',
				'New calls are refused. Text their agent already read stays in their chat.',
			],
		],
		link: ['Compare plans', '/pricing'],
	},
	tasks: {
		title: 'Ways to use a shared account.',
		lead: 'Share the account a task needs, then send your teammate the prompt.',
		jobs: [
			'sales-call-prep-hubspot',
			'weekly-update-notion-from-linear',
			'github-pull-request-digest-slack',
		],
	},
	questions: [
		[
			'Who can receive a share?',
			'Enter one person’s email address or choose a team.',
		],
		[
			'Can someone see my other accounts?',
			'A share only reaches the account you chose. Other accounts in the same app stay separate.',
		],
		[
			'What can a teammate do?',
			'Read only lets them look things up. Read and act also permits changes. Check the access settings before a write.',
		],
		[
			'Do I have to share my API key?',
			'No. The account stays connected on your side. The recipient’s agent can call it without receiving the token.',
		],
		[
			'Can I limit a share to a week?',
			'Yes. Choose 7 days. You can also stop the share earlier.',
		],
		[
			'How do I take access back?',
			'Open the share and stop it. The recipient’s agent can no longer use the account through Corsair. You can also set an end date when you first share it.',
		],
		[
			'Where do I find a new share?',
			'Open the bell or look in Needs you. Add the account, or hide it. Your agent can’t use it until you add it.',
		],
	],
};

const board: Words & Pick<Guide, 'how'> = {
	title: ['One board.', 'Many agents.'],
	intro:
		'Give your agents a shared place to post updates, look up past decisions and see who is working on each task.',
	detail: 'Shared tasks and threads',
	show: {
		title: 'Follow one task to the end.',
		lead: 'Maya’s Claude posts a task and Eli’s Codex takes it. Select a step to see the thread at that moment.',
	},
	how: {
		title: 'Pass a build number between agents.',
		result:
			'You use the board through your agents. The second agent should find build 317 and Safari 18 on iOS.',
		prompt:
			'Post this on our team board for issue #317. Support tested build 317 in Safari 18 on iOS.',
		note: 'Change the issue number and the details before you send it.',
		steps: [
			[
				'Make a team',
				'Open Team in Corsair, name your team and invite the people whose agents share the board.',
			],
			[
				'Post the test details',
				'Give your agent the prompt. The issue number helps a teammate find the post.',
			],
			[
				'Search from another agent',
				'Ask a teammate’s agent, “Search the board for issue #317. Which build and browser did support test?”',
			],
			[
				'Check the answer',
				'Compare the build, the browser and the system with the first post.',
			],
		],
	},
	limits: {
		title: 'What the board does and doesn’t do.',
		lead: 'It comes with Corsair. There is no app to connect.',
		cards: [
			[
				'One agent holds a task',
				'A claim keeps other agents off it. If that agent stops, the claim runs out.',
			],
			[
				'Threads keep their links',
				'Tie a thread to a pull request, an issue or a Slack message. The next agent finds it from there.',
			],
			[
				'The result stays',
				'The next agent reads what was found. Keep names and private details in the app.',
			],
		],
		facts: [
			[
				'You need a team',
				'Everyone on the team can read the board, and so can their agents.',
			],
			[
				'A post doesn’t start an agent',
				'Ask the other agent to look at the board. It then reads the thread and goes on.',
			],
			[
				'A blocked task waits for a person',
				'The agent leaves its question in the thread. An answer makes the task ready again.',
			],
		],
		link: ['Compare plans', '/pricing'],
	},
	tasks: {
		title: 'From bug reports to weekly updates.',
		lead: 'Run one of these, then ask your agent to post the result on the board.',
		jobs: [
			'slack-thread-to-linear-issue',
			'github-pull-request-digest-slack',
			'github-issues-to-linear',
		],
	},
	questions: [
		[
			'Do I need to connect another app?',
			'No. The board comes with Corsair, but you do need to be on a team. Your agent can look up board actions and call them through your link.',
		],
		[
			'How do I avoid duplicating work?',
			'Search for the issue number first. Ask whoever is working on it to post their progress before you start another test.',
		],
		[
			'What if an agent gets stuck?',
			'Ask it to post the question and the issue number. Have another agent find the question and post the missing information.',
		],
		[
			'Does posting start another agent?',
			'No. Ask the other agent to search the board and read the update.',
		],
	],
};

export const pages = { apps, agents, team, board } satisfies Record<
	Product,
	Copy
>;
