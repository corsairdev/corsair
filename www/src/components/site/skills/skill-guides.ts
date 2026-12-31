import type { GatewaySkill } from '@/lib/gateway-skills';
import type { Example, TryApp } from './try-apps';

type Guide = {
	summary: string;
	// What the optional apps and the repository add, in one or two sentences.
	extra?: string;
	example: Example;
	// Optional apps to switch on in the example.
	adds?: (Omit<TryApp, 'name' | 'on'> & { on?: boolean })[];
	steps: string[];
	checks: [title: string, body: string][];
};

// Every skill that can change something has this check.
const strict: [string, string] = [
	'Before it writes',
	'Set the app to Strict. Then you approve each write before it runs.',
];

const guides: Record<string, Guide> = {
	'morning-brief': {
		summary: 'Start with today’s calendar and see who is joining each meeting.',
		extra:
			'Gmail or Outlook adds mail that waits for you. Linear adds issues. Slack can receive the brief.',
		example: {
			app: 'googlecalendar',
			title: 'Today',
			prompt:
				'Give me a brief for today from my work calendar, in New York time. List each meeting with its time and guests.',
			end: 'Show it here.',
			calls: [
				{
					app: 'googlecalendar',
					call: 'events.getMany',
					did: 'Read today’s events',
				},
				{
					app: 'gmail',
					call: 'threads.list',
					did: 'Found threads that wait for you',
				},
				{
					app: 'linear',
					call: 'issues.list',
					did: 'Found your overdue issues',
				},
			],
			rows: [
				{ label: '9 am', value: 'Design review with Mira.' },
				{ label: '11 am', value: 'Northpine pilot with Ren.' },
				{
					label: 'Waiting for your reply',
					value: 'Ren asked you to confirm the export deadline.',
					needs: ['gmail'],
				},
				{
					label: 'Overdue in Linear',
					value: 'ENG-78 · Export fails.',
					needs: ['linear'],
				},
			],
		},
		adds: [
			{
				id: 'gmail',
				ask: 'Add the email threads that wait for my reply.',
				moved: 'Gmail adds the threads that wait for your reply.',
			},
			{
				id: 'linear',
				ask: 'Add my overdue Linear issues.',
				moved: 'Linear adds your overdue issues.',
			},
		],
		steps: [
			'List today’s events with their guests.',
			'Add overdue issues from Corsair, and from Linear if it is connected.',
			'Add threads that wait for your reply, if mail is connected.',
			'Send the brief to the place you choose.',
		],
		checks: [
			[
				'An event is missing',
				'Open it in Google Calendar and see which calendar owns it. Give your agent that name.',
			],
			['The times are wrong', 'Name your city or time zone in the prompt.'],
		],
	},
	'meeting-follow-ups': {
		summary: 'Turn meeting decisions into Corsair issues with owners.',
		extra:
			'Gmail or Outlook saves the recap as a draft. The scheduled run reads each meeting that ended since the last run.',
		example: {
			app: 'fireflies',
			title: 'Northpine kickoff',
			prompt:
				'Read the transcript of the Northpine kickoff from December 14. Propose an issue for each action, with its owner. Write a short recap.',
			end: 'Show the issues here and file nothing yet.',
			calls: [
				{
					app: 'fireflies',
					call: 'transcripts.list',
					did: 'Found the meeting',
				},
				{
					app: 'fireflies',
					call: 'transcripts.get',
					did: 'Read the transcript',
				},
				{
					app: 'gmail',
					call: 'drafts.create',
					did: 'Saved the recap as a draft',
				},
			],
			rows: [
				{
					label: 'Issue to file · Mira',
					value: 'Send the import checklist by Thursday.',
				},
				{
					label: 'Recap',
					value:
						'We agreed to start Friday. Mira will send the checklist Thursday.',
				},
				{
					label: 'In Gmail Drafts',
					value: 'The recap, addressed to the guests. Not sent.',
					needs: ['gmail'],
				},
			],
		},
		adds: [
			{
				id: 'gmail',
				ask: 'Save the recap as a Gmail draft to the guests.',
				moved: 'Gmail saves the recap as a draft. It sends nothing.',
			},
		],
		steps: [
			'Read the transcript of each finished meeting.',
			'Find the decisions, the owners and the follow-up dates.',
			'File your actions in Corsair, with a link to the meeting.',
			'Save the recap as a draft, if mail is connected.',
		],
		checks: [
			[
				'The owner is unclear',
				'Ask for the words in the transcript. Leave the action without an owner until someone confirms it.',
			],
			strict,
		],
	},
	'document-inbox': {
		summary:
			'Find an answer in a Gmail attachment and check the original page.',
		extra:
			'Google Drive keeps a second copy. To store files in Corsair, connect a GitHub repo and turn on repo access.',
		example: {
			app: 'gmail',
			title: 'Northpine agreement.pdf',
			prompt:
				'Find Northpine agreement.pdf in Gmail. Use saved text first. If there is none, show me the attachment and ask before you parse that one file. What is the deposit, and when is it due? Quote the exact words and give the page.',
			calls: [
				{ app: 'gmail', call: 'messages.list', did: 'Found the email' },
				{
					app: 'gmail',
					call: 'messages.getAttachment',
					did: 'Opened the attachment',
				},
				{
					app: 'reducto',
					call: 'parse.parse',
					did: 'Turned the pages into text',
				},
				{
					app: 'googledrive',
					call: 'files.upload',
					did: 'Saved a copy in Drive',
				},
			],
			rows: [
				{
					label: 'The deposit',
					value: '20%, within ten days of signing.',
				},
				{
					label: 'Exact words · page 4',
					value: '“A 20% deposit is due within ten days of signing.”',
				},
				{
					label: 'In Google Drive',
					value: 'A copy of Northpine agreement.pdf.',
					needs: ['googledrive'],
				},
			],
		},
		adds: [
			{
				id: 'googledrive',
				ask: 'Save a copy of the file in Google Drive.',
				moved: 'Google Drive keeps a second copy of the file.',
			},
		],
		steps: [
			'Find new attachments in Gmail.',
			'Read tables and scanned pages with Reducto.',
			'Save each file and its text in a folder for the sender.',
			'Tell you what arrived, so you can ask about it later.',
		],
		checks: [
			[
				'The quote is missing',
				'Give your agent the Gmail link and the file name. Look at the scan before you pay to parse it again.',
			],
			[
				'What it costs',
				'Reducto on Corsair’s account uses credits for each page.',
			],
			[
				'Contract terms',
				'Compare the quoted words with the original page before you act.',
			],
			strict,
		],
	},
	'inbox-cleanup': {
		summary: 'Review a sender list before archiving Gmail messages.',
		example: {
			app: 'gmail',
			title: 'Unread, last 30 days',
			prompt:
				'Count my unread subscriptions and alerts from the last 30 days, by sender. Show the messages with their dates. Stop before you archive anything.',
			calls: [
				{
					app: 'gmail',
					call: 'messages.list',
					did: 'Found unread subscriptions and alerts',
				},
			],
			rows: [
				{ label: 'Studio Weekly', value: '8 newsletters.' },
				{ label: 'Field Notes', value: '3 alerts.' },
				{
					label: 'Waiting for you',
					value: 'Which senders do you want to archive? Nothing has moved.',
				},
			],
		},
		steps: [
			'Find unread subscriptions and alerts from the last 30 days.',
			'Count them by sender.',
			'Archive only the messages you approve.',
			'Ask again if the list changes.',
		],
		checks: [
			[
				'Receipts from the same sender',
				'Leave that sender out if it mixes newsletters with receipts.',
			],
			[
				'You want a message back',
				'Find it in All Mail and move it to the inbox.',
			],
			[
				'Approve a group',
				'Look at the messages behind each count. Name only the senders you want to archive.',
			],
			strict,
		],
	},
	'daily-signups-report': {
		summary:
			'Count new signups yesterday and see how many of last week’s users haven’t returned.',
		extra:
			'Your tables need signup and activity dates. PostHog adds activity. Slack or Gmail can receive the report.',
		example: {
			title: 'Signups · Dec 14',
			prompt:
				'Count yesterday’s signups in UTC with users.created_at. Then count the users who were active last week, Monday to Sunday, and have no event since. Use events.user_id and events.created_at. Show both date ranges. Return counts without names.',
			end: 'Show it here and send nothing.',
			calls: [
				{
					app: 'posthog',
					call: 'query.run',
					did: 'Read first-day activity',
				},
			],
			rows: [
				{ label: 'New yesterday', value: '14 signups.' },
				{
					label: 'Not back yet',
					value:
						'3 users. They were active Dec 7–13 and have no event on Dec 14, up to 9 am UTC.',
				},
				{
					label: 'Active on day one · PostHog',
					value: '11 of the 14 new users.',
					needs: ['posthog'],
				},
			],
		},
		adds: [
			{
				id: 'posthog',
				ask: 'From PostHog, add how many new users were active on their first day.',
				moved: 'PostHog adds what new users did on their first day.',
			},
		],
		steps: [
			'Count yesterday’s signups in Postgres.',
			'Compare last week’s users with newer activity.',
			'Check who will see the report before it includes names.',
			'Send it to the place you choose.',
		],
		checks: [
			[
				'The count differs from your dashboard',
				'Compare the time zone and the dates. Count each user ID once.',
			],
			[
				'Not back is not canceled',
				'The report shows activity. It does not know if someone canceled.',
			],
		],
	},
	'revenue-digest': {
		summary:
			'Reconcile weekly changes in monthly recurring revenue from Stripe.',
		extra: 'Slack or Gmail can receive the digest.',
		example: {
			app: 'stripe',
			title: 'Revenue, last week',
			prompt:
				'Compare my Stripe MRR at the last two Monday midnights in UTC. Use USD subscriptions only. Show new subscriptions, upgrades, downgrades and cancellations. List refunds and failed payments separately. Stop if historical values are missing.',
			end: 'Show it here.',
			calls: [
				{
					app: 'stripe',
					call: 'subscriptions.list',
					did: 'Read the subscriptions',
				},
				{ app: 'stripe', call: 'refunds.list', did: 'Read the refunds' },
				{ app: 'stripe', call: 'invoices.list', did: 'Found failed payments' },
				{ app: 'slack', call: 'messages.post', did: 'Posted the digest' },
			],
			rows: [
				{ label: 'Monthly revenue', value: '$8,400. It was $8,000.' },
				{
					label: 'What changed',
					value: '$500 new, plus $100 in upgrades, less $200 canceled.',
				},
				{
					label: 'Needs a follow-up',
					value: 'One failed payment of $90.',
				},
				{
					label: 'In Slack',
					value: 'Posted in #revenue.',
					needs: ['slack'],
				},
			],
		},
		adds: [
			{
				id: 'slack',
				ask: 'Then post it in #revenue in Slack.',
				moved: 'Slack receives the digest in the channel you name.',
			},
		],
		steps: [
			'Check that both dates have values.',
			'Work out the monthly value of each subscription.',
			'Add new revenue and upgrades. Take away downgrades and cancellations.',
			'List refunds and failed payments separately.',
		],
		checks: [
			[
				'The totals disagree',
				'Check annual plans, upgrades and discounts. Compare the subscription IDs at both dates.',
			],
			[
				'Refunds and failed payments',
				'They are not in the monthly total. Look at them one by one.',
			],
		],
	},
	'churn-watch': {
		summary:
			'Start with paying Stripe customers and look for reasons to check in.',
		extra:
			'PostHog shows a drop in use. Intercom shows complaints. Gmail saves a draft for each customer.',
		example: {
			app: 'stripe',
			title: 'Northpine',
			prompt: 'Confirm in Stripe that Northpine is a paying customer.',
			end: 'Show it here. Skip outreach and ask before you write to Corsair CRM.',
			calls: [
				{
					app: 'stripe',
					call: 'customers.list',
					did: 'Found the customer',
				},
				{
					app: 'stripe',
					call: 'subscriptions.list',
					did: 'Checked the subscription',
				},
				{
					app: 'posthog',
					call: 'query.run',
					did: 'Compared two weeks of sessions',
				},
				{
					app: 'intercom',
					call: 'conversations.search',
					did: 'Looked for complaints',
				},
			],
			rows: [
				{ label: 'Stripe', value: 'Northpine is a paying customer.' },
				{
					label: 'Usage · PostHog',
					value: 'Weekly sessions fell from 30 to 12.',
					needs: ['posthog'],
				},
				{
					label: 'Complaints · Intercom',
					value: 'One open conversation about a failed import.',
					needs: ['intercom'],
				},
			],
		},
		adds: [
			{
				id: 'posthog',
				ask: 'Match the same company in PostHog, or mark its usage unknown. Compare sessions over the last two full weeks.',
				moved: 'PostHog shows if the customer uses the product less.',
			},
			{
				id: 'intercom',
				ask: 'Look in Intercom for open complaints.',
				moved: 'Intercom shows open complaints.',
			},
		],
		steps: [
			'List the paying customers from Stripe.',
			'Look for less use or open complaints in the apps you connected.',
			'Draft a short email for each customer at risk, if Gmail is connected.',
			'Ask before it writes a follow-up in Corsair CRM.',
		],
		checks: [
			[
				'Usage is zero',
				'Check that the Stripe customer and the PostHog group are the same company. If not, mark it unknown.',
			],
			strict,
		],
	},
	'weekly-traffic-report': {
		summary:
			'See which traffic sources and pages drove this week’s change in visits.',
		extra:
			'PostHog adds signups. Ahrefs adds backlinks. Slack can receive the report.',
		example: {
			app: 'googleanalytics',
			title: 'Northpine website, last week',
			prompt:
				'Compare the last two complete weeks, Monday to Sunday, for the Northpine website. Break down Google Analytics sessions by source and landing page.',
			end: 'Show it here.',
			calls: [
				{
					app: 'googleanalytics',
					call: 'reports.run',
					did: 'Read sessions by source and page',
				},
				{ app: 'posthog', call: 'query.run', did: 'Counted the signups' },
				{
					app: 'ahrefs',
					call: 'siteExplorer.allBacklinks',
					did: 'Found new backlinks',
				},
			],
			rows: [
				{
					label: 'Biggest change',
					value: 'Organic Search to /imports: 330 sessions. It was 120.',
				},
				{ label: 'All sources', value: '300 more sessions.' },
				{
					label: 'Signups · PostHog',
					value: '41. It was 30.',
					needs: ['posthog'],
				},
				{
					label: 'New backlinks · Ahrefs',
					value: '5, all to /imports.',
					needs: ['ahrefs'],
				},
				{
					label: 'Not proven',
					value:
						'A new article went live that week. The numbers can’t show that it is the reason.',
				},
			],
		},
		adds: [
			{
				id: 'posthog',
				ask: 'Add signups from PostHog.',
				moved: 'PostHog adds signups.',
			},
			{
				id: 'ahrefs',
				ask: 'Add new backlinks from Ahrefs.',
				moved: 'Ahrefs adds new backlinks.',
			},
		],
		steps: [
			'Read sessions, pages and sources from Google Analytics.',
			'Compare each source with the week before.',
			'Report the largest changes first.',
			'List possible reasons separately.',
		],
		checks: [
			[
				'The totals look low',
				'Check the property, the filters and the time zone of the report.',
			],
			['Two reports disagree', 'Check that both measure sessions.'],
		],
	},
	'inbox-to-crm': {
		summary: 'Update Corsair CRM from external Gmail conversations.',
		extra:
			'Google Calendar adds meetings. HubSpot gets the same updates. Coworkers, newsletters and alerts are skipped.',
		example: {
			app: 'gmail',
			title: 'Ren Hall · Northpine',
			prompt:
				'Review yesterday’s Gmail threads with ren@northpine.example. Propose the changes for Corsair CRM.',
			end: 'Pause if several contacts match. Save nothing.',
			calls: [
				{
					app: 'gmail',
					call: 'threads.list',
					did: 'Found yesterday’s threads',
				},
				{ app: 'gmail', call: 'threads.get', did: 'Read them' },
				{
					app: 'googlecalendar',
					call: 'events.getMany',
					did: 'Found your meetings with Ren',
				},
				{
					app: 'hubspot',
					call: 'contacts.search',
					did: 'Looked for Ren in HubSpot',
				},
			],
			rows: [
				{
					label: 'Corsair CRM',
					value: 'Ren Hall is already a contact.',
				},
				{
					label: 'Note to add',
					value: '“Dec 14 · Ren requested the pilot checklist.”',
				},
				{
					label: 'Meeting to add',
					value: 'Dec 14 · Northpine pilot.',
					needs: ['googlecalendar'],
				},
				{
					label: 'HubSpot',
					value: 'Two contacts match. Paused until you choose one.',
					needs: ['hubspot'],
				},
			],
		},
		adds: [
			{
				id: 'googlecalendar',
				ask: 'Include yesterday’s meetings with Ren.',
				moved: 'Google Calendar adds your meetings.',
			},
			{
				id: 'hubspot',
				ask: 'Propose the same changes for HubSpot.',
				moved: 'HubSpot gets the same updates.',
			},
		],
		steps: [
			'Find conversations and meetings with people outside your company.',
			'Look for each person in the CRM by email and domain.',
			'Ask you when several contacts match.',
			'Update the last contact date and add a short note.',
		],
		checks: [
			[
				'Two contacts match',
				'Compare their email addresses. Give your agent the ID of the right one.',
			],
			strict,
		],
	},
	'lead-list': {
		summary:
			'Research up to 25 companies per run and save sourced matches in Corsair CRM.',
		extra:
			'Apollo adds people to contact. HubSpot shows companies you already know.',
		example: {
			app: 'exa',
			title: 'US logistics software',
			prompt:
				'Find three US logistics software companies with 20–100 employees. Leave out current customers in Corsair CRM. Show the sources and drop companies you can’t verify.',
			end: 'Show the list here and save nothing.',
			calls: [
				{ app: 'exa', call: 'search.search', did: 'Searched for companies' },
				{ app: 'exa', call: 'contents.get', did: 'Read each company’s site' },
				{
					app: 'apollo',
					call: 'people.search',
					did: 'Found who runs operations',
				},
				{
					app: 'hubspot',
					call: 'companies.searchByDomain',
					did: 'Looked for the company in HubSpot',
				},
			],
			rows: [
				{
					label: 'Northpine · 64 employees',
					value:
						'US logistics software. Sources: northpine.example/about and northpine.example/team.',
				},
				{
					label: 'Who to contact · Apollo',
					value: 'Ren Hall, operations lead.',
					needs: ['apollo'],
				},
				{
					label: 'HubSpot',
					value: 'No company with this domain.',
					needs: ['hubspot'],
				},
				{
					label: 'Found',
					value: '1 of the 3 you asked for. The others could not be verified.',
				},
			],
		},
		adds: [
			{
				id: 'apollo',
				ask: 'Add the person who runs operations, from Apollo.',
				moved: 'Apollo adds a person to contact.',
			},
			{
				id: 'hubspot',
				ask: 'Check if the company is in HubSpot.',
				moved: 'HubSpot shows if you already know the company.',
			},
		],
		steps: [
			'Ask for the size, industry, location and what to leave out.',
			'Search with Exa and check each match on the company’s site.',
			'Find people with Apollo, if it is connected.',
			'Save the companies that fit in Corsair CRM, with their sources.',
		],
		checks: [
			[
				'No company fits',
				'Ask which filter ruled them out. Change one filter before you search again.',
			],
			[
				'What it costs',
				'Exa and Apollo searches on Corsair’s account use credits.',
			],
		],
	},
	'meeting-prep': {
		summary: 'Prepare a sourced brief for meetings with external attendees.',
		extra:
			'Gmail adds your last three threads with each person. Firecrawl reads the company’s site.',
		example: {
			app: 'googlecalendar',
			title: 'Northpine pilot · 10 am',
			prompt:
				'Prepare me for today’s 10 am Northpine pilot. Check Ren Hall’s role and suggest two questions. Cite your sources.',
			end: 'Show it here and save nothing.',
			calls: [
				{
					app: 'googlecalendar',
					call: 'events.getMany',
					did: 'Found the meeting',
				},
				{
					app: 'exa',
					call: 'search.search',
					did: 'Looked up Ren and the company',
				},
				{
					app: 'gmail',
					call: 'threads.list',
					did: 'Found your last threads',
				},
			],
			rows: [
				{
					label: 'Ren Hall',
					value:
						'Operations lead at Northpine. Source: northpine.example/team.',
				},
				{
					label: 'Last email · Gmail',
					value: 'Ren asked you to confirm the export deadline.',
					needs: ['gmail'],
				},
				{
					label: 'Two questions',
					value:
						'How many people will join the pilot? Which team should test imports first?',
				},
			],
		},
		adds: [
			{
				id: 'gmail',
				ask: 'Add what we last discussed, from Gmail.',
				moved: 'Gmail adds what you last discussed.',
			},
		],
		steps: [
			'Find today’s meetings with people outside your company.',
			'Look up each person and their company on the web.',
			'Add your past emails, if Gmail is connected.',
			'Write two questions for each meeting and save new contacts.',
		],
		checks: [
			[
				'Two people share a name',
				'Compare the email domain in the calendar with the company’s site.',
			],
			[
				'What it costs',
				'Exa and Firecrawl lookups on Corsair’s account use credits.',
			],
		],
	},
	'competitor-watch': {
		summary:
			'See what changed on a competitor’s website since your last check.',
		extra:
			'Exa adds the news. Slack can receive the changes. To keep each copy, connect a GitHub repo and turn on repo access.',
		example: {
			app: 'firecrawl',
			title: 'northpine.example/pricing',
			prompt:
				'Read https://northpine.example/pricing and save it once as a baseline, with seat limits and monthly prices in USD. Do not compare or schedule anything yet.',
			calls: [
				{ app: 'firecrawl', call: 'scrape.run', did: 'Read the pricing page' },
				{ app: 'exa', call: 'search.search', did: 'Searched the news' },
			],
			rows: [
				{ label: 'Baseline · Dec 7', value: '5 seats for $49 a month.' },
				{
					label: 'Changes',
					value: 'None yet. This is the first copy.',
				},
				{
					label: 'In the news · Exa',
					value: 'One article this week, about a new import tool.',
					needs: ['exa'],
				},
			],
		},
		adds: [
			{
				id: 'exa',
				ask: 'Add this week’s news about the company, with links.',
				moved: 'Exa adds this week’s news.',
			},
		],
		steps: [
			'Choose the pages and save the first copies.',
			'Read the same pages again each week.',
			'Compare the same plan and ignore layout changes.',
			'Report only what changed, with links.',
		],
		checks: [
			[
				'The first run shows no changes',
				'That is correct. The first run only saves a copy to compare with.',
			],
			[
				'What it costs',
				'Each page Firecrawl reads on Corsair’s account uses credits.',
			],
		],
	},
	'team-standup': {
		summary: 'Group merged pull requests and open reviews by author.',
		extra:
			'Linear or Jira adds issues that moved. Without Slack, the update stays in the chat.',
		example: {
			app: 'github',
			title: 'northpine/desk, yesterday',
			prompt:
				'For northpine/desk, group yesterday’s merged pull requests and open reviews by author, in Eastern time.',
			end: 'Show it here.',
			calls: [
				{
					app: 'github',
					call: 'pullRequests.list',
					did: 'Read the pull requests',
				},
				{
					app: 'github',
					call: 'pullRequests.listRequestedReviewers',
					did: 'Checked who must review',
				},
				{
					app: 'linear',
					call: 'issues.list',
					did: 'Found issues that moved',
				},
				{ app: 'slack', call: 'messages.post', did: 'Posted the update' },
			],
			rows: [
				{ label: 'Jules', value: 'Merged #318.' },
				{ label: 'Teo', value: '#325 waits for a review from Mira.' },
				{
					label: 'Moved in Linear',
					value: 'ENG-78 · Export fails · In review.',
					needs: ['linear'],
				},
				{
					label: 'In Slack',
					value: 'Posted in #standup.',
					needs: ['slack'],
				},
			],
		},
		adds: [
			{
				id: 'linear',
				ask: 'Add the Linear issues that moved.',
				moved: 'Linear adds the issues that moved.',
			},
			{
				id: 'slack',
				ask: 'Then post it in #standup in Slack.',
				moved: 'Slack receives the update in the channel you name.',
			},
		],
		steps: [
			'Choose the GitHub repositories.',
			'Collect merges since the last standup, weekends included.',
			'Add open reviews and the issues that moved.',
			'Group everything by author and post it.',
		],
		checks: [
			[
				'A pull request is missing',
				'Check its merge time and base branch. Paste its URL to check the review.',
			],
			[
				'More than one day',
				'For repeats, ask for everything “since the previous successful standup”.',
			],
		],
	},
	'release-notes': {
		summary: 'Turn merged pull requests into release notes for customers.',
		extra:
			'Notion can hold the draft. To save it in Corsair files, connect a GitHub repo and turn on repo access.',
		example: {
			app: 'github',
			title: 'northpine/desk v2.4.0',
			prompt:
				'Summarize northpine/desk from v2.3.0 to v2.4.0 for customers. Leave out internal changes. Link each change to its pull request.',
			end: 'Show the draft here.',
			calls: [
				{
					app: 'github',
					call: 'repositories.compareCommits',
					did: 'Compared the two versions',
				},
				{
					app: 'github',
					call: 'pullRequests.get',
					did: 'Read each pull request',
				},
				{ app: 'notion', call: 'pages.createPage', did: 'Saved the draft' },
			],
			rows: [
				{
					label: 'Fixed',
					value: 'Imports now preserve existing owners. Source: #318.',
				},
				{
					label: 'Left out',
					value: 'Refactors and CI changes.',
				},
				{
					label: 'In Notion',
					value: 'A new page with the draft, for you to edit.',
					needs: ['notion'],
				},
			],
		},
		adds: [
			{
				id: 'notion',
				ask: 'Save it as a new page in Notion.',
				moved: 'Notion keeps the draft as a page.',
			},
		],
		steps: [
			'Take the two versions you name.',
			'Leave out refactors and CI changes.',
			'Write the rest for customers, under New, Improved and Fixed.',
			'Save a draft for you to edit.',
		],
		checks: [
			[
				'Nothing between the versions',
				'Check the tag names in GitHub, or give the two commit IDs.',
			],
			['No tags', 'Give both commit IDs or two dates.'],
		],
	},
	'bug-triage': {
		summary: 'Rank new and recurring Sentry errors by affected users.',
		extra:
			'GitHub finds the likely commit. Linear can hold the tickets. Slack can receive a summary.',
		example: {
			app: 'sentry',
			title: 'desk-web, last 24 hours',
			prompt:
				'Rank the new and regressed errors in the desk-web production project from the last 24 hours. Show the top three by affected users, with Sentry links. Check for duplicates in Corsair issues.',
			end: 'Show it here and file nothing.',
			calls: [
				{
					app: 'sentry',
					call: 'issues.list',
					did: 'Read new and regressed errors',
				},
				{
					app: 'github',
					call: 'repositories.listCommits',
					did: 'Read the latest commits',
				},
				{
					app: 'linear',
					call: 'issues.search',
					did: 'Looked for existing tickets',
				},
			],
			rows: [
				{
					label: 'Import timeout · 42 users',
					value: 'No matching issue yet.',
				},
				{ label: 'Failed invite · 17 users', value: 'Already filed.' },
				{ label: 'Blank preview · 9 users', value: 'No matching issue yet.' },
				{
					label: 'Likely cause · GitHub',
					value: '#318 changed the import code. Check it first.',
					needs: ['github'],
				},
				{
					label: 'Linear',
					value: 'No ticket for the import timeout.',
					needs: ['linear'],
				},
			],
		},
		adds: [
			{
				id: 'github',
				ask: 'Find the commit that most likely caused the first one.',
				moved: 'GitHub adds the likely cause.',
			},
			{
				id: 'linear',
				ask: 'Check Linear for a ticket too.',
				moved: 'Linear shows tickets that exist already.',
			},
		],
		steps: [
			'Read the errors since the last run, and show both times.',
			'Group duplicates and rank them by affected users.',
			'Look for the likely commit, if GitHub is connected.',
			'File the top ones, in the number you choose.',
		],
		checks: [
			[
				'Several errors look alike',
				'Compare their stack traces and releases. Search for the Sentry link before you file again.',
			],
			strict,
		],
	},
	'signup-welcome': {
		summary:
			'Every new signup gets a personal note about the tools their team already uses, drafted in your Gmail.',
		extra:
			'PostHog, Stripe or a Slack channel can show who signed up. A read-only database shows what they did.',
		example: {
			app: 'gmail',
			title: 'Welcome note to Ren',
			prompt:
				'Write a welcome note for one signup from yesterday, ren@northpine.example. Look up the company and the tools it uses. Save the note as a Gmail draft.',
			end: 'Do not send it.',
			calls: [
				{
					app: 'posthog',
					call: 'query.run',
					did: 'Read what Ren did after signing up',
				},
				{
					app: 'gmail',
					call: 'drafts.create',
					did: 'Saved the note as a draft',
				},
			],
			rows: [
				{
					label: 'Company',
					value: 'Northpine. The team uses Slack and HubSpot.',
				},
				{
					label: 'After signing up · PostHog',
					value: 'Ren connected Slack and stopped there.',
					needs: ['posthog'],
				},
				{
					label: 'In Gmail Drafts',
					value:
						'“Hi Ren, welcome. Connect Slack and HubSpot first, then invite your team.” Not sent.',
				},
			],
		},
		adds: [
			{
				id: 'posthog',
				ask: 'Use PostHog to see what they did after signing up.',
				moved: 'PostHog shows what the person did after signing up.',
			},
		],
		steps: [
			'Find yesterday’s signups in the place you name.',
			'Look up each company and the tools it uses.',
			'Draft a short note in Gmail about those tools.',
			'Keep a record in Corsair CRM, so nobody gets two notes.',
		],
		checks: [
			[
				'Personal addresses',
				'A gmail.com address gets a shorter note, with no company lookup.',
			],
			['What it costs', 'Company lookups on Corsair’s account use credits.'],
		],
	},
	'health-wrapped': {
		summary:
			'Your year in sleep, recovery and movement from WHOOP, Oura or Google Health, told like Spotify Wrapped.',
		extra: 'One of them is enough.',
		example: {
			title: 'Your year',
			prompt:
				'Make my Health Wrapped for this year from the apps I connected. Find my longest night, my best day and my strongest month.',
			calls: [
				{ app: 'whoop', call: 'sleeps.list', did: 'Read your sleep' },
				{ app: 'whoop', call: 'recoveries.list', did: 'Read your recovery' },
				{ app: 'whoop', call: 'workouts.list', did: 'Read your workouts' },
				{ app: 'oura', call: 'dailyStress.list', did: 'Read your stress' },
				{ app: 'fitbit', call: 'dataPoints.list', did: 'Read your steps' },
			],
			rows: [
				{
					label: 'Longest night',
					value: 'March 2, with 9 hours and 40 minutes of sleep.',
					needs: ['whoop'],
				},
				{
					label: 'Best day',
					value: 'June 14, with your highest recovery.',
					needs: ['whoop'],
				},
				{
					label: 'Strongest month',
					value: 'September, with 21 workouts.',
					needs: ['whoop'],
				},
				{
					label: 'Calmest week · Oura',
					value: 'The last week of July.',
					needs: ['oura'],
				},
				{
					label: 'Steps · Google Health',
					value: '3.1 million.',
					needs: ['fitbit'],
				},
			],
		},
		adds: [
			{
				id: 'whoop',
				on: true,
				moved: 'Connect at least one app.',
				missing: {
					label: 'WHOOP is off',
					value: 'There is no sleep, recovery or workout from WHOOP.',
				},
			},
			{ id: 'oura', moved: 'Oura adds its own sleep and stress data.' },
			{ id: 'fitbit', moved: 'Google Health adds your steps.' },
		],
		steps: [
			'See which of the three apps you connected.',
			'Read a year of sleep, recovery, workouts and steps.',
			'Find your longest night, best day and strongest month.',
			'Make a video in a coding agent, or slides in Claude or ChatGPT.',
		],
		checks: [
			[
				'Google Health is empty',
				'Link your Fitbit in the Google Health app first, with the same Google account.',
			],
			[
				'What it leaves out',
				'Weight, heart rhythm and cycle data stay out unless you ask for them.',
			],
		],
	},
};
export function skillGuide(skill: GatewaySkill): Guide {
	return (
		guides[skill.slug] ?? {
			summary: skill.summary,
			example: {
				app: skill.required[0],
				title: skill.name,
				prompt:
					skill.summary + ' Show the result here before you change anything.',
				calls: [],
				rows: [{ label: 'What you get', value: skill.result }],
			},
			steps: [...skill.steps],
			checks: [
				[
					'If something is missing',
					'Check that the account is connected in Corsair. Then try again with one record you know.',
				],
				strict,
			],
		}
	);
}
