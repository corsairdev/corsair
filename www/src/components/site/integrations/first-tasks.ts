// Match the first read-only example in the corresponding client guide.
export const firstTasks: Record<string, string> = {
	airtable: 'Find blocked projects.',
	asana: 'Find overdue tasks and their owners.',
	betterstack: 'Compare monitor uptime.',
	bitbucket: 'Check open pull requests.',
	bugsnag: 'Rank errors by frequency.',
	d2lbrightspace: 'Find the lowest class averages.',
	deepseek: 'Check your balance.',
	discord: 'Catch up on support questions.',
	dopplermarketingautomation: 'Compare campaign results.',
	excel: 'Check the revenue forecast.',
	figma: 'Group design comments by theme.',
	github: 'Open PRs older than three days.',
	gmail: 'Catch up on long email threads.',
	googlecalendar: 'Find your busiest day.',
	googledrive: 'Review the files in a folder.',
	googlemaps: 'Find a quiet spot nearby.',
	googlesheets: 'Compare win rates by rep.',
	helpscout: 'Group refund requests by topic.',
	hubspot: 'Find deals that went quiet.',
	jira: 'Find issues without an owner.',
	kalshi: 'Check which position closes first.',
	kibana: 'Rank rules by alert frequency.',
	linear: 'See what’s blocking your work.',
	linkedin: 'Draft a new headline.',
	linkup: 'Research a policy change.',
	ngrok: 'Find endpoints pointing to development.',
	notion: 'Pull decisions from a planning page.',
	onedrive: 'Find a contract draft.',
	oura: 'Compare sleep and readiness.',
	outlook: 'Find replies you owe.',
	rollbar: 'Rank production errors.',
	salesforce: 'Find opportunities that need attention.',
	sentry: 'Triage new checkout errors.',
	sevdesk: 'List overdue invoices.',
	splitwise: 'Settle a trip budget.',
	stripe: 'Spot a spike in failed payments.',
	supabase: 'Check project health.',
	tailscale: 'Find inactive devices.',
	ticktick: 'Find tasks without deadlines.',
	timely: 'Compare hours by client.',
	twentyfirst: 'Find pricing table designs.',
	whatsapp: 'Check template approvals.',
	xero: 'Group overdue invoices by customer.',
};

// These questions use the same reads as the corresponding guide.
export const taskQuestions: Record<string, string> = {
	airtable:
		'In the Projects table of my Project Tracker base, find records where Status is Blocked. Summarize their notes separately. Do not infer status from notes.',
	asana:
		'As of today, which incomplete Website relaunch tasks are overdue? Show the owner, due date and days late for each occurrence.',
	discord:
		'Group questions posted in #support over the past 24 hours by topic. Quote one with its message ID. State the time window and exclude threads.',
	figma:
		'Group unresolved comments on the checkout file by theme. Quote one with its frame name if mentioned. Separate suggestions from confirmed decisions and name who needs to respond.',
	github:
		'Which open pull requests in acme/storefront were created more than three days ago? Show the author, age and number of changed files for each.',
	gmail:
		'Rank the three longest threads with Brightwell Foods this month by message count. Summarize where each ended and quote the last request that still needs my reply.',
	googlecalendar:
		'Total next week’s meeting hours by day and type in Pacific time. Count each event in full even if two overlap. Which day has the most scheduled hours?',
	googledrive:
		'Find my Q4 Board folder. If names collide, ask for the folder link. List each file with owner, last edit and link. Flag shared drive files without individual owners.',
	googlesheets:
		'In Q4 pipeline, divide each rep’s wins by wins plus losses. Exclude open deals. Flag fewer than five closed deals and leave win rate blank for zero closed deals.',
	hubspot:
		'Group open deals closing this month by owner. Flag at least 14 days since Last contacted (notes_last_contacted). Mark missing dates unknown. Ignore changes to the close date when measuring contact.',
	jira: 'Find PAY issues with statusCategory != Done AND assignee IS EMPTY. Group by priority, highest first.',
	linear:
		'Group my open issues by project. Quote any blocker mentioned in the text. Label inferred dependencies separately and say if you cannot verify a formal blocking relation.',
	linkedin:
		'Read my LinkedIn name. I’m a founder building payroll tools for small teams. Use that description to draft three unpublished headlines here.',
	notion:
		'Find the Q1 planning page. Separate decisions from open questions and cite each section. Flag nested pages you cannot read.',
	onedrive:
		'Find Brightwater Logistics contract drafts. Cite each version and paragraph for payment terms and billing dates. Flag conflicts without assuming which draft governs.',
	outlook:
		'In my Sales mailbox, check this month’s Brightwater Logistics messages and sent replies. Separate outstanding requests from automated receipts.',
	salesforce:
		'Find open opportunities over USD 40,000 closing this quarter with LastActivityDate at least 10 days ago. Show owner, date and NextStep. Flag blanks separately.',
	sentry:
		'Rank unresolved checkout issues by most events in the last 24 hours. Show counts and one possible cause each. Label estimates and flag unavailable time ranges.',
	stripe:
		'Group last month’s USD charges with status failed by day in UTC. Flag the peak day. Separately show today’s available USD balance.',
	supabase:
		'Check project health and inspect recent logs for an unhealthy project. Show one redacted entry with service and UTC time. Separate observed symptoms from possible causes.',
	xero: 'As of today, group invoices over 30 days past due by customer. Show partial payments and totals by currency. Draft a reminder here for the largest USD balance.',
};
