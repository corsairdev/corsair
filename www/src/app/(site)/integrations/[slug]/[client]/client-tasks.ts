import { firstResults } from '@/components/site/integrations/first-results';
import type { ClientPagePair } from '@/lib/client-pages';

// The export has no task IDs. Bind each example to an explicit route, operation
// signature and subject so another read on the same app cannot inherit it.
const routes: Record<
	string,
	{ id: string; operations: string; subject: string; check: string }
> = {
	'airtable/claude': {
		id: 'blocked-projects',
		operations: 'bases.getMany,bases.getSchema,records.search',
		subject: 'Blocked',
		check:
			'Check the status field in Project Tracker. A delay mentioned only in notes needs separate review.',
	},
	'asana/claude': {
		id: 'overdue-relaunch',
		operations: 'projects.getTasks',
		subject: 'overdue',
		check:
			'Compare each due date with today in your workspace timezone. Check the date of the specific occurrence for recurring tasks.',
	},
	'betterstack/claude': {
		id: 'weekly-uptime',
		operations: 'monitors.list,monitors.availability,monitors.responseTimes',
		subject: 'availability',
		check:
			'Use the same seven days for every monitor. Check for gaps in monitoring before ranking downtime.',
	},
	'bitbucket/claude': {
		id: 'oldest-open',
		operations: 'pullRequests.listPullRequests',
		subject: 'checkout-service',
		check:
			'Compare creation dates in checkout-service. Check reviewer activity separately before following up.',
	},
	'bugsnag/claude': {
		id: 'storefront-errors',
		operations: 'projects.list,errors.list',
		subject: 'Storefront',
		check:
			'Match the project and time range. A repeat event can come from the same user.',
	},
	'd2lbrightspace/claude': {
		id: 'class-averages',
		operations: 'grades.list,grades.statistics',
		subject: 'Biology',
		check:
			'Check the course section and grading scale before comparing averages. Leave ungraded work out.',
	},
	'deepseek/claude': {
		id: 'remaining-balance',
		operations: 'user.getBalance',
		subject: 'balance',
		check:
			'Compare the currency and balance with the billing screen for the same account.',
	},
	'discord/claude': {
		id: 'support-topics',
		operations: 'channels.list,messages.list',
		subject: 'support',
		check:
			'Choose the support channel by ID. Ask which threads were read before treating a question as unanswered.',
	},
	'dopplermarketingautomation/claude': {
		id: 'campaign-results',
		operations: 'campaigns.list,campaigns.resultsSummary',
		subject: 'campaigns',
		check:
			'Compare delivered counts before ranking open rates. Keep unsent campaigns out of the comparison.',
	},
	'excel/claude': {
		id: 'revenue-forecast',
		operations: 'files.find,worksheets.list,ranges.get',
		subject: 'Revenue',
		check:
			'Open the Revenue sheet and compare one monthly value with the target cell. Check the workbook version if they differ.',
	},
	'figma/claude': {
		id: 'checkout-comments',
		operations: 'comments.list',
		subject: 'checkout',
		check:
			'Open one unresolved comment on its frame. Check whether the author actually named a blocker.',
	},
	'github/claude': {
		id: 'old-pull-requests',
		operations: 'pullRequests.list,pullRequests.listFiles',
		subject: 'storefront',
		check:
			'Replace acme/storefront with owner/repository. Compare the creation date with today and count files across all pages.',
	},
	'gmail/claude': {
		id: 'longest-threads',
		operations: 'messages.list,threads.get',
		subject: 'Brightwell',
		check:
			'Replace Brightwell Foods with a customer name or email address. Open the invoice thread and check the last request, “Can you send us a corrected invoice?” Check later replies before following up.',
	},
	'googlecalendar/claude': {
		id: 'meeting-hours',
		operations: 'events.getMany',
		subject: 'meetings',
		check:
			'Choose a calendar and timezone. Count both meetings in an overlap for meeting hours. Count the shared minutes once for time occupied.',
	},
	'googledrive/claude': {
		id: 'board-folder',
		operations: 'search.filesAndFolders,files.get',
		subject: 'Q4',
		check:
			'Paste the Q4 folder link if two folders share its name. On a shared drive, leave missing individual owners blank.',
	},
	'googlemaps/claude': {
		id: 'sunday-coffee',
		operations: 'places.textSearch,places.getPlaceDetails',
		subject: 'Sunday',
		check:
			'Check the station city and Sunday hours on the listing before travelling. A rating alone cannot establish noise level.',
	},
	'googlesheets/claude': {
		id: 'pipeline-win-rate',
		operations: 'spreadsheets.list,sheets.getRows',
		subject: 'win rate',
		check:
			'Check one rep by dividing wins by wins plus losses. Exclude open deals and flag fewer than five closed deals.',
	},
	'helpscout/claude': {
		id: 'refund-topics',
		operations: 'conversations.list,threads.list',
		subject: 'refunds',
		check:
			'Count each conversation once. Open an example from each group to verify the refund reason.',
	},
	'hubspot/claude': {
		id: 'quiet-deals',
		operations: 'deals.search,deals.getMany',
		subject: 'activity',
		check:
			'Check the last activity date on one deal. A close date edit alone does not establish contact with a customer.',
	},
	'jira/claude': {
		id: 'unassigned-pay',
		operations: 'issues.search',
		subject: 'PAY',
		check:
			'In PAY, check the status filter and confirm that Assignee is empty. An owner outside your team still counts as assigned.',
	},
	'kalshi/claude': {
		id: 'first-close',
		operations: 'portfolio.positions,markets.get',
		subject: 'closes',
		check:
			'Check the market close time and position side. Keep settlement time and trading fees separate.',
	},
	'kibana/claude': {
		id: 'rule-frequency',
		operations: 'alerting.listRules',
		subject: 'rules',
		check:
			'Check one rule’s execution history for the same week. If only the latest run is available, leave weekly totals unknown.',
	},
	'linear/claude': {
		id: 'blocked-issues',
		operations: 'issues.search',
		subject: 'blocked',
		check:
			'Open WEB-21 and look for a blocking relation. If the index appears only in the description, label it a possible dependency.',
	},
	'linkedin/claude': {
		id: 'headline-drafts',
		operations: 'profile.getMyInfo',
		subject: 'headline',
		check:
			'Supply the payroll positioning yourself. Check the name against your profile and keep all three drafts in chat.',
	},
	'linkup/claude': {
		id: 'battery-policy',
		operations: 'answers.get',
		subject: 'passports',
		check:
			'Open each cited decision and compare its publication date with the date the rule takes effect.',
	},
	'ngrok/claude': {
		id: 'development-endpoints',
		operations: 'endpoints.list,endpoints.get',
		subject: 'endpoints',
		check:
			'Check the domain and traffic policy on one endpoint. A name containing dev alone cannot confirm where traffic goes.',
	},
	'notion/claude': {
		id: 'planning-decisions',
		operations: 'pages.searchPage,pages.getMarkdown',
		subject: 'planning',
		check:
			'Ask for a section heading beside each decision. If a nested page is missing, check sharing before treating its questions as open.',
	},
	'onedrive/claude': {
		id: 'contract-terms',
		operations: 'items.search,items.download',
		subject: 'contract',
		check:
			'Compare the file version and payment clause with the signed copy. If two drafts disagree, report both dates.',
	},
	'oura/claude': {
		id: 'sleep-readiness',
		operations: 'summary.getSleep,summary.getReadiness',
		subject: 'readiness',
		check:
			'Match each night to the next morning. Drop missing scores from the comparison and avoid drawing a causal conclusion.',
	},
	'outlook/claude': {
		id: 'pending-replies',
		operations: 'messages.search,messages.get',
		subject: 'Brightwater',
		check:
			'Replace Brightwater Logistics with a sender in your mailbox. Check Sent for a later reply and exclude automated receipts.',
	},
	'rollbar/claude': {
		id: 'production-errors',
		operations: 'items.list',
		subject: 'production',
		check:
			'Check the environment filter and count window on the top item. Keep staging events out.',
	},
	'salesforce/claude': {
		id: 'inactive-opportunities',
		operations: 'opportunities.searchOpportunities,soqlSosl.runSoqlQuery',
		subject: 'opportunities',
		check:
			'Check the quarter, currency and last activity date. Keep missing dates separate from confirmed inactivity.',
	},
	'sentry/claude': {
		id: 'checkout-events',
		operations: 'issues.listForOrganization,issues.getEvent',
		subject: 'checkout',
		check:
			'Compare event counts for the same 24 hours. Check affected users separately and treat any cause as a hypothesis.',
	},
	'sevdesk/claude': {
		id: 'aging-invoices',
		operations: 'invoice.getInvoices',
		subject: 'invoices',
		check:
			'Compare the issue date and payment status. Check the due date separately before sending a reminder.',
	},
	'splitwise/claude': {
		id: 'lisbon-balances',
		operations: 'groups.list',
		subject: 'Lisbon',
		check:
			'Check each person’s net balance in one currency. Keep the proposed settlements in chat.',
	},
	'stripe/claude': {
		id: 'failed-charges',
		operations: 'charges.list,balance.get',
		subject: 'failed',
		check:
			'Check failed charge statuses in one currency and timezone. Today’s available balance covers a different period.',
	},
	'supabase/claude': {
		id: 'project-health',
		operations:
			'projects.listAllProjects,projects.getHealth,analytics.getProjectLogs',
		subject: 'unhealthy',
		check:
			'Match a log timestamp and service to the health check. Redact request data and investigate timeouts before assigning a cause.',
	},
	'tailscale/claude': {
		id: 'inactive-devices',
		operations: 'devices.list',
		subject: 'device',
		check:
			'Check the selected tailnet in the admin console and compare Last seen on one machine. Report missing timestamps separately.',
	},
	'ticktick/claude': {
		id: 'missing-dates',
		operations: 'tasks.listAll',
		subject: 'due date',
		check:
			'Open one task in its original list. Check for a due date on the task itself before scheduling it.',
	},
	'timely/claude': {
		id: 'client-hours',
		operations: 'reports.totals',
		subject: 'hours',
		check:
			'Check last month’s date range. Missing billing rates can change the cost ranking.',
	},
	'twentyfirst/claude': {
		id: 'pricing-components',
		operations: 'components.search,components.getInstallPackage',
		subject: 'pricing',
		check:
			'Compare package dependencies with your project before installing anything. Leave code size unknown if the source is unavailable.',
	},
	'whatsapp/claude': {
		id: 'template-status',
		operations: 'messageTemplates.list,messageTemplates.getStatus',
		subject: 'templates',
		check:
			'Check the template language in WhatsApp Manager. Translations can have different review states.',
	},
	'xero/claude': {
		id: 'overdue-balances',
		operations: 'invoices.list',
		subject: 'unpaid',
		check:
			'Check the due date and outstanding amount after partial payments. Compare balances within each currency.',
	},
	'slack/claude': {
		id: 'launch-decisions',
		operations: 'channels.getHistory,channels.getReplies',
		subject: 'launch',
		check:
			'Replace launch with the channel ID from its Slack link. If a private channel is missing, check the workspace, membership and app access. Only report zero messages after a successful read for the requested dates.',
	},
	'linear/cursor': {
		id: 'branch-issue',
		operations: 'issues.findByBranchName,issues.get',
		subject: 'branch',
		check:
			'Copy your branch name from Cursor’s status bar. After reviewing the plan, ask Cursor to run only those two reads through a Read link. Compare the key and title with Linear. If there is no match, check the workspace and paste the issue key. Check sub-issues in Linear.',
	},
	'tailscale/chatgpt': {
		id: 'user-access',
		operations: 'users.list',
		subject: 'suspended',
		check:
			'Open Users in the Tailscale admin console and check the selected tailnet. For a 401 check for an expired or revoked credential and reconnect. For a 403 check user read access. If the call succeeds, compare the unfiltered user count before reporting zero suspended or pending users.',
	},
	'dataforseo/claude': {
		id: 'account-balance',
		operations: 'account.userData',
		subject: 'balance',
		check:
			'Compare the account owner with your DataForSEO dashboard. A provider balance cannot tell you how many Corsair credits remain.',
	},
	'apollo/claude': {
		id: 'company-search',
		operations: 'organizations.search',
		subject: 'logistics',
		check:
			'Check the location, employee range and technology filters before approving any paid lookup. Leave unknown technology matches unconfirmed.',
	},
	'googledrive/claude-code': {
		id: 'billing-spec',
		subject: 'Billing API spec',
		operations: 'search.filesAndFolders,files.exportText',
		check:
			'If multiple specs match, use the Drive file ID. Confirm the revision before allowing a separate export and local file read. Review any proposed edits separately.',
	},
	'smsalert/claude': {
		id: 'sms-balance',
		subject: 'SMS credits',
		operations: 'account.balance,reports.sent',
		check:
			'Use the same reporting week in the campaign dashboard. A sent entry alone cannot confirm delivery.',
	},
	'exa/claude': {
		id: 'similar-pages',
		subject: 'Brightwell',
		operations: 'search.findSimilar,contents.get',
		check:
			'Supply a public URL. Check the hosted operation list and separate prices for discovery and content retrieval. Stop if either price is missing.',
	},
	'firecrawl/claude': {
		id: 'pricing-page',
		subject: 'Larkspur',
		operations: 'scrape.run',
		check:
			'Replace the sample URL with a public pricing page. Verify the single-page rate. If prices require a login or a second page, stop.',
	},
	'parallel/claude': {
		id: 'battery-rules',
		subject: 'lithium',
		operations: 'search.search',
		check:
			'Supply the itinerary, airline and battery capacity. Check the search price before running it. If sources disagree, ask the airline.',
	},
};
type Example = {
	lead: string;
	rows: [string, string][];
	question?: string;
	plan?: boolean;
};
const examples: Record<string, Example> = {
	'battery-rules': {
		lead: 'Plan a search for battery rules on a specific flight.',
		plan: true,
		rows: [
			['Sources', 'Current regulator and airline guidance for the route.'],
			[
				'Comparison',
				'Separate spare batteries from installed batteries and cabin bags from checked bags.',
			],
		],
	},
	'pricing-page': {
		lead: 'Plan a single-page pricing comparison.',
		plan: true,
		rows: [
			[
				'One scrape',
				'https://elm.example/pricing only. Do not crawl linked pages.',
			],
			[
				'Columns',
				'Plan, currency, amount and billing period. Leave unlisted prices blank.',
			],
		],
	},
	'similar-pages': {
		lead: 'Plan a search for related case studies.',
		plan: true,
		rows: [
			['Seed URL', 'https://elm.example/case-study'],
			[
				'Limit',
				'Five similar pages at most. Price the content reads separately before requesting them.',
			],
		],
	},
	'sms-balance': {
		lead: 'Check your SMS balance and recent campaigns.',
		plan: false,
		rows: [
			['Remaining', '350 SMS credits'],
			['Last week', 'Tuesday · Appointment reminders'],
		],
	},
	'billing-spec': {
		lead: 'Compare the billing spec with your local routes.',
		plan: true,
		rows: [
			[
				'Drive',
				'Find Billing API spec and export only the confirmed document as text.',
			],
			[
				'Repository',
				'Compare method and path pairs. If the spec lists GET /invoices and the repo only has POST /invoices, flag the missing GET route.',
			],
		],
	},
	'blocked-projects': firstResults.airtable,
	'overdue-relaunch': firstResults.asana,
	'weekly-uptime': firstResults.betterstack,
	'storefront-errors': firstResults.bugsnag,
	'class-averages': firstResults.d2lbrightspace,
	'remaining-balance': firstResults.deepseek,
	'support-topics': firstResults.discord,
	'campaign-results': firstResults.dopplermarketingautomation,
	'revenue-forecast': firstResults.excel,
	'checkout-comments': firstResults.figma,
	'longest-threads': firstResults.gmail,
	'meeting-hours': firstResults.googlecalendar,
	'board-folder': firstResults.googledrive,
	'sunday-coffee': firstResults.googlemaps,
	'pipeline-win-rate': firstResults.googlesheets,
	'refund-topics': firstResults.helpscout,
	'quiet-deals': firstResults.hubspot,
	'unassigned-pay': firstResults.jira,
	'first-close': firstResults.kalshi,
	'rule-frequency': firstResults.kibana,
	'blocked-issues': firstResults.linear,
	'headline-drafts': firstResults.linkedin,
	'battery-policy': firstResults.linkup,
	'development-endpoints': firstResults.ngrok,
	'planning-decisions': firstResults.notion,
	'contract-terms': firstResults.onedrive,
	'sleep-readiness': firstResults.oura,
	'pending-replies': firstResults.outlook,
	'production-errors': firstResults.rollbar,
	'inactive-opportunities': firstResults.salesforce,
	'checkout-events': firstResults.sentry,
	'aging-invoices': firstResults.sevdesk,
	'lisbon-balances': firstResults.splitwise,
	'failed-charges': firstResults.stripe,
	'project-health': firstResults.supabase,
	'inactive-devices': firstResults.tailscale,
	'missing-dates': firstResults.ticktick,
	'client-hours': firstResults.timely,
	'pricing-components': firstResults.twentyfirst,
	'template-status': firstResults.whatsapp,
	'overdue-balances': firstResults.xero,

	'launch-decisions': {
		lead: 'Check launch decisions and find questions still waiting for an answer.',
		rows: [
			[
				'Decision · Tuesday 10 am',
				'Mina confirmed a Friday release in #launch.',
			],
			[
				'Open · Wednesday 2 pm',
				'“Will support cover Saturday?” Eli was asked. No reply in the threads checked.',
			],
		],
	},
	'branch-issue': {
		plan: true,
		lead: 'Plan a Linear lookup for a branch without running a command in Cursor.',
		question:
			'Find the Linear issue for maya/web-21-search-index. Show its key, title and description. Stop if no issue matches.',
		rows: [
			['Branch', 'Pass maya/web-21-search-index to issues.findByBranchName.'],
			[
				'If it returns WEB-21',
				'Use the returned ID with issues.get and compare its title with the branch.',
			],
		],
	},
	'user-access': {
		lead: 'Check which tailnet users are suspended or waiting for approval.',
		rows: [
			['Mina · suspended', 'Member · 2 devices'],
			['Eli · needs-approval', 'Member · 0 devices'],
		],
	},
	'account-balance': {
		plan: true,
		lead: 'Check whose DataForSEO account the request would read.',
		question:
			'Check whether account.userData would show my own balance and subscription expiry dates. Stop if the account owner is unclear.',
		rows: [
			[
				'Account',
				'Confirm this is your own account before requesting any balance.',
			],
			[
				'If the owner is unknown',
				'Stop and check your subscription directly in DataForSEO.',
			],
		],
	},
	'company-search': {
		plan: true,
		lead: 'Plan a company search and check the filters before spending credits.',
		rows: [
			['Company filters', 'Logistics · Ohio · 50 to 200 employees'],
			[
				'Technology',
				'Require evidence of Snowflake use before including a company.',
			],
		],
	},
	'old-pull-requests': {
		...firstResults.github,
		question:
			'Which open pull requests in acme/storefront were created more than three days ago? Include author, age and file count.',
	},
	'oldest-open': {
		lead: 'Find the oldest open pull request.',
		question:
			'Sort open pull requests in checkout-service by creation date, oldest first.',
		rows: [
			['#84 Retry refunds', 'Open 6 days'],
			['#87 Fix tax rounding', 'Open 2 days'],
		],
	},
};
export function clientTask(
	app: string,
	client: string,
	prompt: ClientPagePair['prompts'][number],
) {
	const task = routes[app + '/' + client];
	if (
		!task ||
		task.operations !== prompt.uses.join() ||
		!prompt.q.includes(task.subject)
	)
		return;
	const example = examples[task.id];
	if (example) return { ...example, check: task.check };
}
