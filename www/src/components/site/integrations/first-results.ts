export const firstResults: Record<
	string,
	{ lead: string; rows: [string, string][]; source: string }
> = {
	airtable: {
		lead: 'See what’s holding up each blocked project.',
		rows: [
			['Store launch', 'Waiting for the warehouse to confirm pickup times.'],
			['Partner portal', 'Design needs the final logo files.'],
		],
		source:
			'Project Tracker → Projects. Status is Blocked on both records. The explanations come from Notes.',
	},
	asana: {
		lead: 'Find out who to follow up with on the website relaunch.',
		rows: [
			['Redirect old URLs', 'Maya Chen · due Dec 17 · 5 days overdue'],
			['Check mobile menus', 'Eli Park · Dec 20 occurrence · 2 days overdue'],
		],
		source:
			'As of Dec 22, both Website relaunch tasks were incomplete. Each recurring task counts only for the occurrence shown.',
	},
	betterstack: {
		lead: 'Spot the monitors with the most downtime this week.',
		rows: [
			['Checkout API', '98.72% uptime · 840 ms average response'],
			['Storefront', '99.41% uptime · 320 ms average response'],
		],
		source:
			'I ranked monitors by weekly availability and added their mean response times.',
	},
	bitbucket: {
		lead: 'Find the pull requests that have waited longest for review.',
		rows: [
			['#84 Retry refunds', '6 days without a review · longest wait'],
			['#87 Fix tax rounding', '2 days without a review'],
		],
		source:
			'I sorted open checkout-service pull requests without reviews by creation date.',
	},
	bugsnag: {
		lead: 'Rank recurring errors by how often they affected your users.',
		rows: [
			['Cart is undefined', '182 events · first seen Dec 3 · last seen Dec 22'],
			['Image load failed', '64 events · first seen Dec 11 · last seen Dec 21'],
		],
		source: 'I ranked Storefront errors by this week’s event counts.',
	},
	d2lbrightspace: {
		lead: 'Compare assignment scores to see where a class needs more practice.',
		rows: [
			['1. Cell division quiz', '62% class average'],
			['2. Genetics lab', '69% class average'],
		],
		source:
			'I sorted Intro Biology grade items by class average, lowest first.',
	},
	deepseek: {
		lead: 'Check your available credit before your next run.',
		rows: [
			['Available balance', '$18.40'],
			['Currency', 'USD'],
		],
		source: 'I read the total balance and currency from your DeepSeek account.',
	},
	discord: {
		lead: 'Catch up on the last day of support questions.',
		rows: [
			[
				'Sign-in',
				'Four questions, including “How do I reset 2FA?” · message 184 at 14:02 UTC.',
			],
			['Exports', 'Two asked why their CSV files were missing dates.'],
		],
		source:
			'#support only, Dec 21 noon to Dec 22 noon UTC. Thread replies excluded.',
	},
	dopplermarketingautomation: {
		lead: 'See which of your last five subject lines drew the most opens.',
		rows: [
			[
				'Top subject',
				'“Back in stock” led with 820 opens, 95 clicks and 2 unsubscribes.',
			],
			[
				'Opens / clicks / unsubscribes',
				'“Early access” 740 / 81 / 3 · “New colors” 690 / 60 / 4',
			],
			[
				'Other campaigns',
				'“Last call” 612 / 54 / 6 · “Fall picks” 580 / 40 / 3',
			],
		],
		source:
			'I compared the five latest campaign reports using total opens to pick the winner.',
	},
	excel: {
		lead: 'Compare a sales forecast with monthly targets in your spreadsheet.',
		rows: [
			['July', '$84,000 forecast · $6,000 below target'],
			['September', '$88,500 forecast · $1,500 below target'],
		],
		source:
			'I compared each monthly forecast with the Aurora Foods target on the Revenue sheet.',
	},
	figma: {
		lead: 'Find open design comments and see who needs to respond.',
		rows: [
			[
				'Payment errors',
				'Unresolved #42 · “Jo, approve the copy on the Card declined frame?”',
			],
			[
				'Shipping',
				'Nia suggests a cutoff label. Sam still needs to confirm the time.',
			],
		],
		source:
			'Both comments are open. The frame name comes from the comment. Neither thread records a final decision.',
	},
	github: {
		lead: 'Find open pull requests older than three days.',
		rows: [
			['#218 Fix cart totals', 'Mina Shah · 4 files · open 6 days'],
			['#225 Update receipts', 'Leo Ortiz · 2 files · open 4 days'],
		],
		source:
			'Age runs from creation in acme/storefront. Review requests may have arrived later. I counted files across all returned pages.',
	},
	gmail: {
		lead: 'Find long email threads and see what each person agreed to.',
		rows: [
			['Delivery · 18 messages', 'Brightwell confirmed a Friday pickup.'],
			[
				'Invoice · 12 messages',
				'You owe the correction. Their last message says “Could you send us the corrected invoice today?”',
			],
			['Samples · 9 messages', 'They approved both flavors.'],
		],
		source:
			'I ranked this month’s Brightwell Foods threads by message count and read the last exchange in each.',
	},
	googlecalendar: {
		lead: 'Find next week’s busiest day and see where your time goes.',
		rows: [
			['Wednesday · 4 hours', 'Planning 9–11 a.m. and interviews 1–3 p.m.'],
			['Friday · 1 hour', 'Planning 10–11 a.m.'],
			['Weekly totals', '3 hours of planning and 2 hours of interviews.'],
		],
		source:
			'Pacific time. I counted each meeting in full, so two simultaneous one-hour meetings contribute two hours.',
	},
	googledrive: {
		lead: 'Check who owns each board file and when it last changed.',
		rows: [
			['Board deck', 'Rae Kim · edited Dec 20 · example.com/deck'],
			['Budget', 'Owen Bell · edited Dec 18 · example.com/budget'],
		],
		source:
			'I used the confirmed Q4 Board link example.com/folders/184. Shared drive files belong to the organization and may omit individual owners.',
	},
	googlemaps: {
		lead: 'Find nearby cafés that are open when you plan to visit.',
		rows: [
			[
				'Fern Cup · 4.8 stars',
				'Opens Sunday at 8 a.m. · quiet upstairs seating',
			],
			['Birch Roast · 4.7 stars', 'Opens Sunday at noon · tucked away patio'],
			['Elm & Rye · 4.6 stars', 'Closed Sundays · quiet reading room'],
		],
		source:
			'I checked ratings and Sunday hours for three nearby cafés that reviewers described as quiet.',
	},
	googlesheets: {
		lead: 'Compare Q4 win rates and flag small samples.',
		rows: [
			['Ana Reed', '70% · 7 wins in 10 deals'],
			['Max Cole', '75% · 3 wins in 4 deals · small sample'],
		],
		source:
			'Win rate is wins divided by wins plus losses. I excluded open deals and flagged fewer than five closed deals.',
	},
	helpscout: {
		lead: 'See what drove refund requests this week.',
		rows: [
			[
				'Late delivery',
				'8 conversations about orders that arrived after the event.',
			],
			[
				'Duplicate charges',
				'3 conversations about paying twice for one order.',
			],
		],
		source:
			'I read this week’s threads mentioning refunds and counted each conversation once by cause.',
	},
	hubspot: {
		lead: 'Find deals closing this month that need a follow-up.',
		rows: [
			[
				'June Park',
				'Cedar Mill renewal · last contacted 18 days ago · follow up',
			],
			['Alex Ray', 'Harbor Foods expansion · last contacted yesterday'],
		],
		source:
			'I used Last contacted (notes_last_contacted) with a 14-day threshold. A close date edit does not count as customer contact.',
	},
	jira: {
		lead: 'Find the highest-priority issues that still need an owner.',
		rows: [
			['High', 'PAY-83 Duplicate charge after retry'],
			[
				'Medium',
				'PAY-91 Missing receipt date · PAY-96 Incorrect currency label',
			],
		],
		source:
			'project = PAY AND statusCategory != Done AND assignee IS EMPTY ORDER BY priority DESC. Issues assigned outside your team still have an owner.',
	},
	kalshi: {
		lead: 'Check which position closes next and what’s at stake.',
		rows: [
			[
				'Rain in Juneau',
				'Closes today at 4 p.m. ET · 10 Yes contracts at 40¢ each',
			],
			['If Yes wins', '$6 profit before fees'],
			['If No wins', '$4 loss before fees'],
		],
		source:
			'I sorted open positions by market close and compared the $4 cost with each possible payout.',
	},
	kibana: {
		lead: 'Find the three alert rules that fire most often.',
		rows: [
			['High CPU', '124 alerts this week'],
			['Slow queries', '86 alerts this week'],
			['Disk space low', '47 alerts this week'],
		],
		source:
			'I ranked rules by weekly alert count to identify candidates for review.',
	},
	linear: {
		lead: 'See which of your open issues are waiting on someone else.',
		rows: [
			[
				'Checkout',
				'PAY-42 explicitly says “Blocked until the API team adds a refund status.”',
			],
			[
				'Search',
				'WEB-18 mentions no blocker. WEB-21 “needs the new index” suggests a dependency.',
			],
		],
		source:
			'I checked issue text. Neither the explicit statement nor the inference verifies a formal blocking relation in Linear.',
	},
	linkedin: {
		lead: 'Try three ways to describe your payroll work on LinkedIn.',
		rows: [
			['Role first', 'Founder building payroll tools for small teams'],
			['Problem first', 'Helping founders run payroll without spreadsheets'],
			[
				'Product first',
				'Payroll software for growing teams, built by Robin Vale',
			],
		],
		source:
			'I read Robin Vale from your profile. You supplied the founder role and payroll focus. All three drafts remain unpublished.',
	},
	linkup: {
		lead: 'Look up a regulatory deadline and check it against the original text.',
		rows: [
			[
				'This year',
				'I couldn’t verify a new EU decision in the sources returned.',
			],
			[
				'Existing deadline',
				'Check the dates in Article 77 against your battery category before setting a deadline.',
			],
		],
		source:
			'The older source is Regulation (EU) 2023/1542, Article 77. It does not establish that a new decision was made this year.',
	},
	ngrok: {
		lead: 'Trace public endpoints to development domains and check their traffic policies.',
		rows: [
			[
				'preview.example.com',
				'Routes to web.dev.example.com after Google sign-in.',
			],
			[
				'hooks.example.com',
				'Routes to api.dev.example.com with an IP allowlist.',
			],
		],
		source:
			'I checked each cloud endpoint’s traffic policy for routes to development hosts.',
	},
	notion: {
		lead: 'Separate Q1 planning decisions from questions still up for debate.',
		rows: [
			['Decided · Pilot scope', 'Launch the pilot in March with five stores.'],
			[
				'Still open · Rollout',
				'Who will train store managers, and how much can we spend?',
			],
		],
		source:
			'I cited the Q1 planning sections. The nested Budget page was inaccessible, so it may contain a later decision.',
	},
	onedrive: {
		lead: 'Find a contract and check its billing schedule and payment terms.',
		rows: [
			[
				'Payment deadline',
				'Draft v3, ¶4 · Pay within 30 days of receiving the invoice.',
			],
			[
				'Billing schedule',
				'Draft v3, ¶5 says month-end. Draft v2, ¶5 says the 15th.',
			],
		],
		source:
			'The Brightwater drafts disagree. Confirm the signed version before scheduling payment.',
	},
	oura: {
		lead: 'See which low sleep scores came before dips in readiness.',
		rows: [
			['Dec 12 night', 'Sleep 58 · next morning’s readiness 61'],
			['Dec 17 night', 'Sleep 63 · next morning’s readiness 65'],
			['14-day average', 'Sleep 78 · readiness 80'],
		],
		source:
			'I paired each night with the following morning and picked the two lowest readiness scores.',
	},
	outlook: {
		lead: 'Check which customer emails still need a reply.',
		rows: [
			[
				'Pickup schedule',
				'They offered Thursday at 10 a.m. and need your confirmation.',
			],
			['Delivery address', 'They need the dock number for the new warehouse.'],
		],
		source:
			'Sales mailbox · Dec 1–22. I found no sent answer to these Brightwater requests. I excluded an automated delivery receipt.',
	},
	rollbar: {
		lead: 'See which production errors account for the most events.',
		rows: [
			['Payment timeout', '312 occurrences · first seen Dec 16'],
			['Invalid cart ID', '87 occurrences · first seen Dec 19'],
		],
		source:
			'I sorted production errors by occurrence count and checked when each first appeared.',
	},
	salesforce: {
		lead: 'Find large opportunities that went quiet before quarter-end.',
		rows: [
			[
				'Linden Supply · $68,000',
				'Tara Lane · closes Dec 28 · LastActivityDate Dec 6 · NextStep blank',
			],
			[
				'Cove Paper · $45,000',
				'Evan Tan · closes Dec 30 · LastActivityDate Dec 10 · send quote',
			],
		],
		source:
			'On Dec 22 both dates were at least 10 days old. A blank NextStep means no plan is recorded. It does not establish inactivity.',
	},
	sentry: {
		lead: 'Find the checkout issues with the most events.',
		rows: [
			[
				'Payment timeout · 94 events',
				'The payment provider may be responding too slowly.',
			],
			[
				'Missing tax rate · 18 events',
				'The address form may be sending an empty ZIP code.',
			],
		],
		source:
			'I counted events over 24 hours. One user can trigger many events. The proposed causes are hypotheses.',
	},
	sevdesk: {
		lead: 'Find unpaid invoices issued more than 30 days ago.',
		rows: [
			['INV-104 · Willow Print', '$2,400 open · issued 46 days ago'],
			['INV-112 · Maple Works', '$870 open · issued 34 days ago'],
		],
		source:
			'I filtered open invoices by issue date and matched each balance to its customer.',
	},
	splitwise: {
		lead: 'Work out who owes what after a group trip.',
		rows: [
			['Mia pays Leo', '€42'],
			['Jo pays Leo', '€18'],
		],
		source:
			'I matched both travelers’ debts to Leo’s €60 credit, so two transfers settle all three balances.',
	},
	stripe: {
		lead: 'Spot unusual days for failed payments and check today’s balance.',
		rows: [
			['Nov 14', '26 failures · highest day'],
			[
				'Other days',
				'Nov 3 and Nov 22 had 2 failures each. All other days had none.',
			],
			['Available today · USD', '$8,420'],
		],
		source:
			'November · UTC · USD charges with status failed. Today’s available balance comes from a separate balance check.',
	},
	supabase: {
		lead: 'Find unhealthy projects and check the latest errors.',
		rows: [
			[
				'Checkout · unhealthy',
				'Dec 22 · 14:08 UTC · API · database connection timeout · host [redacted]',
			],
			['Catalog · healthy', 'All reported services are up.'],
		],
		source:
			'The timeout is a symptom. The log alone cannot establish its cause.',
	},
	tailscale: {
		lead: 'Find devices IT should review after a month offline.',
		rows: [
			['studio-mac', 'Eva Reed · macOS · last seen 51 days ago'],
			['field-laptop', 'Noah Lin · Windows · last seen 33 days ago'],
		],
		source:
			'I filtered devices by last check-in and included the owner and operating system for each.',
	},
	ticktick: {
		lead: 'Find open tasks that still need a deadline.',
		rows: [
			['Work', 'Review launch copy · book the demo room'],
			['Personal', 'Renew library card'],
		],
		source: 'I grouped incomplete tasks with no due date by list.',
	},
	timely: {
		lead: 'Compare client hours and find last month’s most expensive account.',
		rows: [
			['Ash Grove', '34 hours · $4,080 · highest cost'],
			['North Pier', '38 hours · $3,420'],
		],
		source: 'I compared hours and costs in last month’s client totals.',
	},
	twentyfirst: {
		lead: 'Compare pricing tables with monthly and yearly billing toggles.',
		rows: [
			['Slate', 'Minimal columns · React and Tailwind · 86 lines'],
			['Cedar', 'Card layout · React and Radix Switch · 124 lines'],
			['Folio', 'Feature grid · React and Motion · 162 lines'],
		],
		source:
			'I checked each component for a billing toggle and compared dependencies and source line counts.',
	},
	whatsapp: {
		lead: 'See which message templates are pending and which need revision.',
		rows: [
			['Pending approval', 'order_update and pickup_reminder'],
			['Rejected', 'winter_offer'],
		],
		source:
			'I checked each template’s current status and grouped those still awaiting approval or rejected by Meta.',
	},
	xero: {
		lead: 'Group overdue balances by currency and draft a reminder.',
		rows: [
			['Birch Studio', 'INV-81 · USD 4,000 less USD 800 paid · 48 days late'],
			['Lake Press', 'INV-89 · EUR 950 · 35 days late'],
			[
				'Draft for Birch Studio · USD',
				'Hi Jo, could you confirm when we can expect the $3,200 payment for INV-81? Thank you!',
			],
		],
		source:
			'As of Dec 22, overdue totals were USD 3,200 and EUR 950. I drafted the reminder for the largest USD balance.',
	},
};
