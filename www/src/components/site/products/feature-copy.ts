import { CLAIM_HREF, DOCS_URL, MCP_DOCS_URL } from '@/lib/site-links';
import type { Guide } from './page-parts';

type Pair = readonly [string, string];
export type ActivityRow = [
	time: string,
	agent: string,
	app: string,
	action: string,
	outcome: string,
	detail: string,
];
// The words of the feature pages. Each follows the order in page-parts.tsx.
export type Feature = Omit<Guide, 'tasks'> & {
	path: string;
	name: string;
	title: string;
	lead: string;
	action: Pair;
	second?: Pair;
	// Webhooks leads to the SDK guides in their place.
	tasks?: Guide['tasks'];
	questions: [string, string][];
};

const start: Pair = ['Start free', CLAIM_HREF];
export const featurePages = {
	'sign-in': {
		path: '/sign-in',
		name: 'One-click sign-in',
		title: 'Sign in on the app’s own page.',
		lead: 'Choose your account and approve it on the app’s page. Your agent can then use the app, and it never sees your password.',
		action: start,
		second: ['See an example', '#example'],
		show: {
			title: 'Three ways an app connects.',
			lead: 'The app decides what it needs. Pick one to see what you do, what Corsair keeps and what your agent gets.',
		},
		how: {
			title: 'Connect your first account.',
			result:
				'Your agent should list the channels of the workspace you chose. If it can’t see Slack, reconnect Corsair in your agent.',
			prompt:
				'List the Slack channels you can see through Corsair. Don’t post anything.',
			note: 'Send this after you connect Slack. It only reads.',
			steps: [
				[
					'Choose the app',
					'Open Apps in Corsair and pick one, or ask your agent to connect it.',
				],
				[
					'Check the account',
					'On the app’s page, look at which workspace or account you’re signed in to. Then approve.',
				],
				[
					'Pick a rule',
					'New links start on Open, so your agent can make changes at once. Choose Read if you only want to look things up.',
				],
				[
					'Ask for something small',
					'Go back to your agent and try the prompt above.',
				],
			],
		},
		limits: {
			title: 'What to know before you sign in.',
			lead: 'You can take the access back at any time.',
			facts: [
				[
					'Not every app has one click',
					'Some take an API key. Some ask you to register your own OAuth app first.',
				],
				[
					'Five accounts for each app',
					'Your work inbox and your personal inbox can both connect, each with its own rule.',
				],
				[
					'If access stops working',
					'The app can end a sign-in. Open Apps in Corsair and sign in again with the same account.',
				],
				[
					'How to disconnect',
					'Remove the account under Apps. Then remove Corsair in the app’s own settings too.',
				],
			],
			link: ['Find your app', '/integrations'],
		},
		tasks: {
			title: 'Connect two apps, then try a task.',
			lead: 'Each page names the apps it needs and has a prompt to paste.',
			jobs: [
				'summarize-slack-channels',
				'draft-gmail-replies-with-claude',
				'slack-thread-to-linear-issue',
			],
		},
		questions: [
			[
				'Does my agent see my password or token?',
				'No. With one-click sign-in, you enter your password on the app’s own page. Corsair encrypts the token or API key and adds it to each call outside your agent’s reach.',
			],
			[
				'How do I know how an app connects?',
				'Its page under Integrations lists OAuth, an API key or both. When you connect the app, Corsair shows the steps, including whether you need your own OAuth app.',
			],
			[
				'How do I disconnect one?',
				'Remove the account on the Apps page. Your agents can no longer use it through Corsair. You can also remove Corsair’s access in the app’s own settings.',
			],
		],
	},
	search: {
		path: '/search',
		name: 'Search',
		title: 'Search across your apps.',
		lead: 'Your agent looks through the mail, chat, issues, documents and calendars you’ve connected, then shows where each answer came from.',
		action: start,
		second: ['Read the docs', MCP_DOCS_URL],
		show: {
			title: 'One question, several apps.',
			lead: 'You don’t have to say where to look. Turn an app off to see what your agent can no longer find.',
		},
		how: {
			title: 'Try it on something you remember.',
			result:
				'You should get an answer and the records it came from. If something is missing, ask which apps were searched.',
			prompt:
				'What did we promise Acme on pricing? Show me where each part of the answer came from.',
			note: 'Change the company and the topic to something you know the answer to.',
			steps: [
				[
					'Connect where the answer lives',
					'Connect the accounts you want to search and check that they’re on your link.',
				],
				[
					'Give it a clue',
					'Add a name, a date or the words someone used, such as “Acme’s renewal, last week”.',
				],
				[
					'Check the source',
					'Open the message, note or issue behind the answer before you rely on it.',
				],
				[
					'Ask for a live check',
					'If it must be current, ask your agent to read the app live.',
				],
			],
		},
		limits: {
			title: 'What you can search.',
			lead: 'Search only reads. A change is a separate call and follows your rules.',
			facts: [
				[
					'Mail, chat and calendars',
					'Gmail, Outlook, Slack and Google Calendar.',
				],
				[
					'Work and documents',
					'Linear, GitHub, HubSpot, Notion and Google Drive.',
				],
				[
					'Your other apps',
					'Your agent reads them live, with their own read actions.',
				],
				[
					'How fresh it is',
					'Search starts with a synced copy, which can be behind the app. Ask for a live read when it matters.',
				],
			],
			link: ['See every app’s actions', '/integrations'],
		},
		tasks: {
			title: 'Tasks that start with a search.',
			lead: 'Each page has a prompt to paste and the answer to expect.',
			jobs: [
				'sales-call-prep-hubspot',
				'summarize-slack-channels',
				'executive-assistant-morning-briefing',
			],
		},
		questions: [
			[
				'Can it change anything?',
				'No. Search only reads. Changes go through a separate step that follows your approval rules.',
			],
			[
				'Can I search just one app?',
				'Yes. Name it in your question, like “in Slack”.',
			],
			[
				'How current are the results?',
				'Corsair syncs recent data and can read older records live. Check the original before relying on a date or price.',
			],
			[
				'Does a search use credits?',
				'Built-in AI and paid APIs on Corsair’s key use credits. Check your balance and the rate for any paid operation before you run it.',
			],
		],
	},
	files: {
		path: '/files',
		name: 'Files',
		title: 'Move files between apps.',
		lead: 'Ask your agent to take a report from Drive and post it in Slack. The file goes from app to app, and the original stays where it is.',
		action: start,
		second: ['How long files are kept', '/security#retention'],
		show: {
			title: 'From Drive to Slack in one step.',
			lead: 'Choose where the report goes and which rule your link has. Watch where the file is at each moment.',
		},
		how: {
			title: 'Move your first file.',
			result:
				'The file should appear in the other app. The original stays where it was.',
			prompt:
				'Find the Q4 report in Google Drive and show me which file you found. When I confirm, post it in #finance on Slack.',
			note: 'Change the file name and the channel before you send it.',
			steps: [
				[
					'Connect both apps',
					'Your agent needs the app that has the file and the app it goes to.',
				],
				[
					'Name the file and the place',
					'Give the file’s name and the exact channel, folder or issue. Ask to see the match first.',
				],
				[
					'Approve it if asked',
					'Posting a file is a write. On Strict, check the destination, approve it and tell your agent to continue.',
				],
				[
					'Open it at the other end',
					'Check that it’s the right version and that the right people can see it.',
				],
			],
		},
		limits: {
			title: 'How long Corsair holds a file.',
			lead: 'Corsair holds a copy only while your agent uses it.',
			facts: [
				[
					'A file from an app',
					'One hour after its last use, and a day at most. Your agent can fetch it again.',
				],
				['A file you attach', 'A day, unless you ask your agent to keep it.'],
				[
					'No copy at all',
					'A workspace owner can turn on Keep no copy of files. Corsair then reads the app each time.',
				],
				['Size', 'An app can receive a file of up to 25 MB.'],
				[
					'Long documents',
					'Your agent can read one page at a time, or only the passages that answer a question.',
				],
				[
					'Scans and photos',
					'They have no text of their own. Your agent needs an app such as Reducto to read them.',
				],
			],
			link: ['Everything Corsair keeps', '/security#retention'],
		},
		tasks: {
			title: 'Try one of these next.',
			lead: 'Each page has a prompt to paste and the answer to expect.',
			jobs: [
				'draft-gmail-replies-with-claude',
				'slack-thread-to-linear-issue',
				'weekly-update-notion-from-linear',
			],
		},
		questions: [
			[
				'Can I keep a file in my repo?',
				'Check whether repo tools are enabled and connect a GitHub repo. Choose Once to allow a single save.',
			],
			[
				'What happens when a file is gone?',
				'If it came from an app, your agent can fetch it again while the account is connected and the original is still there. Attach a chat file again if you need it later.',
			],
			[
				'Who should get a download link?',
				'Treat the link like the file itself. Share it only with people who should see the contents.',
			],
		],
	},
	history: {
		path: '/history',
		name: 'Call history',
		title: 'Find the call behind a change.',
		lead: 'Activity lists the calls your agents make through Corsair: which agent, which app, which action and how it ended.',
		action: ['Open Activity', 'https://hub.corsair.dev/me/activity'],
		second: ['See an example', '#example'],
		show: {
			title: 'Two hours, three agents.',
			lead: 'Read it like a train timetable. Each line is one request, and each stop is a call to an app.',
		},
		how: {
			title: 'Trace a change.',
			result:
				'You should know which agent made the change, in which app and when. Try it here first: search the list for $49.',
			steps: [
				['Open Activity', 'Choose the app and how many days to look back.'],
				[
					'Narrow the list',
					'Search for the amount, the issue number or the person. Compare the time with the record in the app.',
				],
				[
					'Open the call',
					'Read what you asked, each action it ran and how it ended.',
				],
				[
					'Act on what you find',
					'Remove a sign-in you don’t recognise. If an agent did more than you wanted, choose a stricter rule.',
				],
			],
			link: ['Choose a stricter rule', '/approvals'],
		},
		limits: {
			title: 'What to check in a call.',
			lead: 'Activity answers who and when. The app has the final state.',
			facts: [
				[
					'Failed or didn’t finish',
					'Look in the app before you ask again. A second try can repeat the change.',
				],
				[
					'What isn’t there',
					'A change made directly in the app. Activity covers only calls through Corsair.',
				],
				[
					'How far back it goes',
					'You can look back 30 days. Records older than 90 days are deleted as you use Corsair.',
				],
				[
					'What it keeps',
					'What your agent sent, encrypted. It doesn’t keep the app’s answer.',
				],
			],
			link: ['About agents and sign-ins', '/agents'],
		},
		tasks: {
			title: 'Run a task, then find it.',
			lead: 'Each of these makes calls in two apps. Open Activity after it runs.',
			jobs: [
				'github-issues-to-linear',
				'slack-thread-to-linear-issue',
				'executive-assistant-morning-briefing',
			],
		},
		questions: [
			[
				'Can I stop an agent I don’t recognise?',
				'Remove an obsolete sign-in from the link’s sign-in list. Some clients replace an earlier sign-in when you reconnect.',
			],
			[
				'What if a refund didn’t finish?',
				'Check the payment and refund history in Stripe. If you can’t confirm the outcome, pause before sending another request.',
			],
			[
				'Can I search it?',
				'Yes. Search for an app, an agent, an action or words from your request. Then check the matching record in the app itself.',
			],
		],
	},
	reminders: {
		path: '/reminders',
		name: 'Reminders',
		title: 'Plan a reminder.',
		lead: 'Ask your agent to post a message later, once or on repeat. It writes an automation that runs at the time you choose.',
		action: start,
		second: ['See an example', '#example'],
		show: {
			title: 'Once, or every Monday?',
			lead: 'Choose how often and in which time zone. The calendar shows each post in January 2027.',
		},
		how: {
			title: 'Plan your first reminder.',
			result:
				'Your agent should show the next run and the channel. Check both before you say yes.',
			prompt:
				'Prepare a weekly reminder for #finance on Mondays at 09:00 UTC. The message should say “Chase the late invoices.” Show me the next run and destination before enabling it.',
			note: 'Change the channel, the time and the message before you send it.',
			steps: [
				[
					'Choose the place',
					'Connect Slack and check that the account can post in #finance. Name the workspace if two teams use that name.',
				],
				[
					'Say the time zone',
					'Give the day, the time and the time zone. Without the zone, 09:00 can mean two different hours.',
				],
				[
					'Check the plan',
					'Read the next run and the message. Then tell your agent to turn it on.',
				],
				[
					'Look at the first post',
					'Open #finance after the first run. Look for the post before you ask for it again.',
				],
			],
		},
		limits: {
			title: 'What to know before the first run.',
			lead: 'Reminders are automations, and your agent can list and change them.',
			facts: [
				[
					'It needs a GitHub repo',
					'Automations are kept in a repo that you connect to your link. A link on Read or Strict can’t save them.',
				],
				[
					'It has no end date',
					'A weekly reminder goes on until you stop it. Ask your agent to list them or to remove one.',
				],
				[
					'A post doesn’t start an agent',
					'It tells people something. To have work done, ask for an automation that does the work.',
				],
				[
					'It can start from an event',
					'An automation can also run when something happens in one of your apps.',
				],
			],
			link: ['About the team board', '/board'],
		},
		tasks: {
			title: 'Tasks that run on a schedule.',
			lead: 'Try the task once. When the result is right, ask your agent to repeat it.',
			jobs: [
				'slack-reminders',
				'weekly-update-notion-from-linear',
				'executive-assistant-morning-briefing',
			],
		},
		questions: [
			[
				'Does a board post wake my agent up?',
				'No. Ask your agent to search the team board and read the message.',
			],
			[
				'Can I use a different time zone?',
				'Include the time zone you want in your request and check the next run against your local calendar.',
			],
			[
				'Can a routine start when something happens in an app?',
				'Yes. A routine can run on a schedule or in response to an app event.',
			],
		],
	},
	webhooks: {
		path: '/webhooks',
		name: 'Webhooks',
		title: 'Run your code when something happens.',
		lead: 'A payment fails, a pull request opens or a customer writes in. With the TypeScript SDK, Corsair checks the event’s signature and calls your handler.',
		action: ['Set up webhooks', DOCS_URL + '/guides/webhooks'],
		second: ['Open-source SDK', '/developers'],
		show: {
			title: 'A payment fails and your code runs.',
			lead: 'Your handler posts the news in Slack. Send a fake event too, and see where it stops.',
		},
		how: {
			title: 'Handle your first event.',
			result:
				'One test payment should give one message in #billing. If it’s missing, check the signature and your handler’s logs.',
			steps: [
				[
					'Add one route',
					'Pass the headers, the raw body and the query to processWebhook. Every plugin shares this route.',
				],
				[
					'Save the signing secret',
					'Give the app’s signing secret to its plugin. Corsair uses it to check who sent the event.',
				],
				[
					'Register your URL',
					'Paste your public address into the app’s webhook settings and choose the events. Use a tunnel on your own machine.',
				],
				[
					'Send a test event',
					'Send one test payment failure from Stripe. Look at your route’s answer, then at #billing.',
				],
			],
			link: ['Read the webhook guide', DOCS_URL + '/guides/webhooks'],
		},
		limits: {
			title: 'What your route has to do.',
			lead: 'With the SDK, the route is yours. Corsair Cloud can deliver the events for you.',
			facts: [
				[
					'One route for every app',
					'Stripe and GitHub call the same address. Corsair works out which app it is.',
				],
				[
					'Which code to answer',
					'Answer 400 to a bad signature and 500 when your handler fails. Each app decides if it sends the event again.',
				],
				[
					'A try can come twice',
					'Check for an existing post before your handler writes another one.',
				],
				[
					'Not every app sends events',
					'Some need a URL in their settings. Others have no webhooks. Each app’s guide says which.',
				],
				[
					'Delivery from Corsair Cloud',
					'Cloud sends signed events to your endpoint, tries again after a failure and keeps the log for 14 days.',
				],
				[
					'Google changes can wait',
					'Gmail, Calendar and Drive changes may arrive with the next check, a little later.',
				],
			],
			link: ['See Stripe’s events', DOCS_URL + '/plugins/stripe/webhooks'],
		},
		questions: [
			[
				'Do I need to write code?',
				'Yes. For the SDK, write a route and an event handler. For Cloud forwarding, provide an endpoint that verifies the signature.',
			],
			[
				'Can I test on my own machine?',
				'Yes. Use a tunnel such as ngrok so the app can reach your computer. The guide walks through it.',
			],
			[
				'What if I want something on a schedule?',
				'Run a routine on a schedule or schedule your own code with the SDK.',
			],
		],
	},
} satisfies Record<string, Feature>;
