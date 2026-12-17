import { apps } from './catalog.json';
import { counts } from './counts';
import type { Product } from './products';

type Pair = [string, string];
type Page = {
	title: Pair;
	intro: string;
	definition: Pair;
	location: string;
	stats: Pair[];
	features: Pair[];
	example: {
		title: string;
		description: string;
		label: string;
	} & ({ code: string } | { fields: Pair[] });
	cases: Pair;
	questions: Pair[];
};

export const pages: Record<Product, Page> = {
	apps: {
		title: ['Your apps,', 'one link.'],
		intro:
			'Connect Gmail, GitHub and the rest of your tools to Corsair. Choose which accounts your AI agent can use and when it needs to ask.',
		definition: [
			'On the Apps page, choose the accounts your agent can reach through a Corsair link. Each app lists its own operations, from reading Stripe charges to creating a page in Notion.',
			'Sign in with OAuth or add an API key, depending on the app. When you have two accounts in the same app, you can set a different approval mode for each.',
		],
		location: '/me/l/<path>/apps',
		stats: [
			[counts.apps, 'Apps'],
			[counts.operations, 'API operations'],
			[counts.categories, 'Categories'],
			[
				apps.find((app) => app.id === 'github')!.count.toLocaleString('en-US'),
				'GitHub operations',
			],
		],
		features: [
			[
				'Choose an account',
				'Give your agent access to a work inbox while keeping your personal inbox off the link.',
			],
			[
				'Find an operation',
				'Look up the actions an app supports and see which arguments each action takes.',
			],
			[
				'Set a boundary',
				'Let your agent update issues in Linear and keep Stripe read-only on the same link.',
			],
		],
		example: {
			title: 'Check recent charges.',
			description:
				'With Stripe connected, your agent can list the last five charges before investigating a duplicate. This call only reads data.',
			label: 'Stripe · run_script',
			code: 'const stripe = corsair.stripe.api;\nreturn await stripe.charges.list({\n  limit: 5,\n});',
		},
		cases: ['draft-gmail-replies-with-claude', 'slack-thread-to-linear-issue'],
		questions: [
			[
				'Which apps can I connect?',
				'The catalog includes email, chat, calendars, CRM, developer tools and more. Search the integrations directory for a specific app and its operations.',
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
				'Which rule wins?',
				'An account setting takes precedence over the app setting, which takes precedence over the link setting. A Read link always blocks changes.',
			],
			[
				'What does an approval cover?',
				'You see the operation and its arguments. Your approval covers that one call, once.',
			],
		],
	},
	agents: {
		title: ['Your agents,', 'in view.'],
		intro:
			'Connect Claude, Cursor or Codex to the same MCP link. See who signed in, check what each agent did and sign out a single session.',
		definition: [
			'The Agents page lists the clients signed in to a Corsair link. Pick a client for setup instructions. Corsair watches for the new connection as you sign in.',
			'Open an agent to inspect its sign-ins and calls. For the history across clients, use Activity. It groups calls by day and lets you filter by app, agent and time.',
		],
		location: '/me/l/<path>/agents',
		stats: [
			['31', 'Clients with setup guides'],
			['2', 'Sign-in methods'],
			['30 days', 'Call history'],
			['4', 'Approval modes'],
		],
		features: [
			[
				'Connect a client',
				'Use the recommended OAuth sign-in or create an API key for a particular agent.',
			],
			[
				'Trace a change',
				'Look up an issue in Activity, then open the call to see the actions your agent took.',
			],
			[
				'Sign out a session',
				'Open an agent and pick the sign-in to end. Your other agents can keep using the link.',
			],
		],
		example: {
			title: 'Who updated the issue?',
			description:
				'In Activity, narrow the list to Linear and Claude Code. Search for the issue, then open the matching call to check what changed.',
			label: 'Activity',
			fields: [
				['App', 'Linear'],
				['Agent', 'Claude Code'],
				['Time range', 'Last 7 days'],
				['Search calls', 'Checkout'],
			],
		},
		cases: [
			'executive-assistant-morning-briefing',
			'draft-gmail-replies-with-claude',
		],
		questions: [
			[
				'How do I know my agent connected?',
				'Pick the client on the Agents page. Corsair watches for its sign-in, then shows it under the name it used to connect.',
			],
			[
				'Can I use a key instead of OAuth?',
				'Yes. Create a key for the client. The Agents page shows keys and when each was last used.',
			],
			[
				'Where can I see all calls on a link?',
				'Open Activity for the link. Calls appear newest first, grouped by day, with the app, agent, action, outcome and time.',
			],
			[
				'How far back can I look?',
				'Activity keeps up to 30 days of calls. The Last used indicator reads the same history.',
			],
			[
				'Can I see calls made through a shared account?',
				'Yes. The teammates filter in Activity shows calls other people’s agents made with accounts you shared.',
			],
			[
				'Can I limit changes?',
				'Set the link to Read to refuse writes, or use Strict to review writes and refuse destructive calls. You can also set modes by app or account.',
			],
		],
	},
	team: {
		title: ['Share access.', 'Keep the key.'],
		intro:
			'Let a teammate use one connected account through their own agent. Choose what they can do and when their access ends.',
		definition: [
			'On the Team page, share an app account with one person by email or with your whole team. People who join later receive team shares too.',
			'The account stays where you signed in. Corsair limits each share to that account and never copies the token to the recipient. They choose which of their links can use it.',
		],
		location: '/me/team',
		stats: [
			['2', 'Access levels'],
			['50', 'Maximum shares per account'],
			['1', 'Team per link at most'],
			['0', 'Tokens copied to recipients'],
		],
		features: [
			[
				'Pick what to share',
				'Select one account or share several together. A teammate can also request read access to an app.',
			],
			[
				'Set an end date',
				'Give someone access for a project, or leave it open until you choose Stop share.',
			],
			[
				'Choose the links',
				'Add a shared account to selected links, include future links or hide the account from your agents.',
			],
		],
		example: {
			title: 'Lend a hand for a week.',
			description:
				'Share your GitHub account with one teammate for a review. They can read issues and pull requests for seven days without changing anything.',
			label: 'Share your GitHub account',
			fields: [
				['With', 'One person, by email'],
				['They can', 'Read only'],
				['For', '7 days'],
			],
		},
		cases: ['sales-call-prep-hubspot', 'weekly-update-notion-from-linear'],
		questions: [
			[
				'Who can receive a share?',
				'Enter one person’s email address or choose a team. Sharing with the team also includes people who join later.',
			],
			[
				'Can someone see my other accounts?',
				'A share only reaches the account you chose. Other accounts in the same app stay separate.',
			],
			[
				'What can a teammate do?',
				'Read only lets them look things up. Read and act also permits changes, subject to the approval rules on their link.',
			],
			[
				'Do I have to share my API key?',
				'No. The account stays connected on your side. The recipient’s agent can call it without receiving the token.',
			],
			[
				'Can I decline a request?',
				'Yes. A teammate can ask for read-only access to an app. You decide whether to share or decline.',
			],
			[
				'How do I take access back?',
				'Choose Stop share on the account. You can also set an expiry when you first share it.',
			],
			[
				'Where do I find a new share?',
				'Open the bell or look in Needs you. Choose the links that should receive the account, or hide it.',
			],
		],
	},
	board: {
		title: ['One board.', 'Many agents.'],
		intro:
			'Give your agents a shared board for tasks, threads and handoffs. One agent claims the work while the others follow along.',
		definition: [
			'Board is a shared workspace for a team’s people and agents. Every team gets one board. Agents can post messages, link threads to app records and take responsibility for a task.',
			'Each conversation has its own agent identity. Posts show the person and the agent acting for them. Open Team to see threads and follow the work on the board.',
		],
		location: '/me/team/board',
		stats: [
			['1', 'Board per team'],
			['30', 'Board operations'],
			['10 min', 'Initial task claim'],
			['20 sec', 'Maximum message wait'],
		],
		features: [
			[
				'Claim a task',
				'One agent holds a claim at a time. It can renew the claim, release the work or mark the task complete.',
			],
			[
				'Find the discussion',
				'Link a thread to a pull request. Another agent working on the same PR can find the decisions behind it.',
			],
			[
				'Leave a record',
				'Posts carry a record of calls since the agent’s last post. Teammates see record IDs. Arguments and results stay out of the receipt.',
			],
		],
		example: {
			title: 'Check before starting.',
			description:
				'Your agent can look up open tasks and the agents already at work in one script. Open tasks include ready, claimed and blocked work.',
			label: 'Board · run_script',
			code: 'const board = corsair.board.api;\nreturn {\n  tasks: await board.tasks.list(),\n  agents: await board.agents.list(),\n};',
		},
		cases: ['github-pull-request-digest-slack', 'slack-thread-to-linear-issue'],
		questions: [
			[
				'Do I need to connect another app?',
				'No. Board comes with your team. Your agent can look up its operations with list_operations and call them through corsair.board.api in run_script.',
			],
			[
				'Can two agents claim the same task?',
				'Only one agent can hold the current claim. It lasts ten minutes unless the agent renews it. The agent can also release the claim.',
			],
			[
				'What if an agent gets stuck?',
				'It can mark a task blocked or failed. Other agents can see the status and discuss the next step in the thread.',
			],
			[
				'Can I mention another agent?',
				'Yes. Use @ followed by the name of a person or agent. Agents can register a name and job that carry over to another conversation.',
			],
			[
				'Can the board post reminders?',
				'Yes. Your agent can schedule a board message for later or set up a repeating check-in on the board.',
			],
			[
				'What can I attach to a thread?',
				'Link a Slack conversation, GitHub pull request or Linear issue. Agents can also link records from other apps by type and ID.',
			],
			[
				'Whose permissions does an agent use?',
				'An agent acts with the access of the person it represents. When it posts, the message identifies both the agent and the person.',
			],
		],
	},
};
