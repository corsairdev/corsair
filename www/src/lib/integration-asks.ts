/**
 * Example requests for an app's page. Each one
 * uses operations the plugin has (checked against explorer/data/plugins/<id>.json).
 * Names are made up. They fill the "Try these" section after any written use
 * cases; a page with an entry also heads its setup "How to connect <app> to
 * Claude or ChatGPT", the words people search for.
 */
const ASKS: Record<string, string[]> = {
	garmin: [
		'Show my sleep and HRV for the last 7 days.',
		'List my runs from last month and tell me which was the longest.',
		'How did my Body Battery and stress look this week?',
		'Compare my steps this week with last week.',
	],
	pexels: [
		'Find 5 landscape photos of a quiet harbor at dawn.',
		"Show today's curated photos and pick three for a newsletter header.",
		'Search for short videos of city traffic at night.',
		'List the featured collections and show the media in the first one.',
	],
	fal: [
		'Make a wide picture of a paper boat on a pond at dawn with fal.',
		'Remove the background from the photo I attached.',
		'Turn this photo into a 5-second video where the camera slowly moves in. Tell me what it costs first.',
		'Make a short, upbeat jingle for a coffee shop called Harbor.',
	],
	fitbit: [
		'How many steps did I take each day last week?',
		'Show my sleep records for the last 3 nights.',
		'What was my resting heart rate each day this week?',
		'List my workouts from last month and tell me which was the longest.',
	],
	github: [
		'List open pull requests in acme/website and summarize what each one changes.',
		'Find issues that mention checkout and are labeled bug.',
		'Show the review comments on pull request 42 in acme/website.',
		'Create an issue in acme/website titled "Fix footer links on mobile".',
	],
	gmail: [
		'Find unread emails from the last 2 days that mention an invoice and summarize them.',
		'Draft a reply to the latest email from Maria Lopez. Do not send it.',
		'List my labels and create one called Newsletters.',
		'Download the PDF attached to the last email from Tom Reed.',
	],
	dribbble: [
		'List my latest shots.',
		'Create a project called Spring brand refresh.',
		'Change the description of my shot called Harbor icons.',
		'Which Dribbble account am I signed in as?',
	],
	slack: [
		'Summarize what was said in #launch since yesterday.',
		'Read the replies in the latest thread in #launch.',
		'Post "Standup in 5 minutes" in #team.',
		'Schedule a message to #ops for tomorrow at 9 am.',
	],
	whoop: [
		'How was my recovery over the last 7 days?',
		'List my workouts this week and the strain of each.',
		'How long did I sleep last night?',
		'Show my body measurements.',
	],
	kalshi: [
		'Find Kalshi markets on the next Fed rate decision and show the odds.',
		'Show 30 days of price history for the market on the next Fed rate decision.',
		'Which of my open positions closes first?',
		'List my resting orders and how much cash they hold.',
	],
	googledrive: [
		'Find files in my Drive with "budget" in the name.',
		'Read the Launch plan doc and list its open questions.',
		'Create a folder called Client notes.',
		'Share the Launch plan doc with maria@example.com as a viewer.',
	],
	splitwise: [
		'Who owes me money on Splitwise, and how much?',
		'Add a $64 dinner to the Lisbon trip group and split it equally.',
		"List last month's expenses in the Flat 4B group.",
		'Show the balances in the Lisbon trip group.',
	],
	linear: [
		'List my open Linear issues by priority, and mark the ones with no update this week.',
		'Create a Linear issue in the Platform team for the login bug and assign it to Maria Lopez.',
		'Summarize the current cycle of the Platform team: done, in progress and blocked.',
		'Find Linear issues that mention checkout and were closed last month.',
	],
	outlook: [
		'Find unread Outlook emails from the last 2 days that need a reply and summarize them.',
		'Draft an email to Maria Lopez that moves our call to Friday. Do not send it.',
		'Show my Outlook meetings for next week and tell me where I have a free half hour.',
		'Create a folder called Invoices and move the emails with an invoice into it.',
	],
	googlesheets: [
		'Find my spreadsheet called Q1 budget and tell me the three largest costs.',
		'Add a row to the Leads tab of Sales 2027: Maria Lopez, Acme, maria@example.com.',
		'Create a spreadsheet called Trip costs with columns for date, item and amount, and a total at the bottom.',
		'Freeze the header row of my Sales 2027 sheet, make it bold and show the amounts as dollars.',
	],
	quickbooks: [
		'Which customers owe me money in QuickBooks, and how many days late is each invoice?',
		'Compare profit and loss for last month with the month before, and tell me what changed most.',
		'Create a QuickBooks invoice for Acme: 10 hours of consulting at $120. Do not send it.',
		'List the bills that are due in the next 14 days, with the total.',
	],
	squarespace: [
		'Which product variants have five or fewer units left? Skip the ones with unlimited stock.',
		'List my products that have no images, with the link to each one.',
		'Which orders are still waiting to be fulfilled? Show the oldest first.',
	],
	googlecalendar: [
		'What is on my calendar tomorrow, and where do I have a free hour?',
		'Add a 30-minute call with maria@example.com on Thursday at 3 pm.',
		'Move my dentist appointment to next Tuesday at the same time.',
		"Who am I meeting tomorrow? Read each company's website and tell me in two lines what it does.",
	],
	jira: [
		'List the Jira issues assigned to me that are due this week.',
		'Create a bug in the WEB project: the login button does nothing on mobile. Set the priority to High.',
		'Which issues in the current sprint of the Web board have no assignee?',
		'Move WEB-142 to In Review and comment that the fix is on staging.',
	],
	stripe: [
		'List the failed payments from the last 7 days, with the reason for each.',
		'Which subscriptions were cancelled last month, and how much did each one pay?',
		'Show open disputes and the last day to answer each one.',
		'Create a draft Stripe invoice for Acme: 10 hours of consulting at $120. Do not send it.',
	],
	openverse: [
		'Find calm piano music for a commercial video that only asks for a credit, and write the credit lines.',
		'Find a rain sound under 30 seconds in the public domain.',
		'Find 5 wide photos of a lighthouse that I can use without a credit.',
		'Pick a photo of a harbor at night, tell me its license and write the credit for my blog post.',
	],
	pixabay: [
		'Find a wide photo of a mountain lake and download it for my blog header.',
		'Find vector drawings of a coffee cup with a transparent background.',
		'Find videos of ocean waves shorter than 20 seconds.',
		"Show me Editor's Choice pictures of a city at night, in portrait format.",
	],
};

export function integrationAsks(id: string): string[] {
	return ASKS[id] ?? [];
}
