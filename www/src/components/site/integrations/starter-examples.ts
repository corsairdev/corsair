type Example = {
	title: string;
	uses: string[];
	question: string;
	rows: [string, string][];
	check: string;
	next?: { call: string; question: string; example?: string };
};

export const starterExamples: Record<string, Example> = {
	brevo: {
		title: 'Which campaign went out last?',
		uses: ['emailCampaigns.list'],
		question:
			'Compare the latest sent Brevo campaign by send date with the most recently edited draft. Show each status and any actual send date.',
		rows: [
			['Winter preview', 'Sent · Dec 18'],
			['Holiday hours', 'Draft · edited Dec 20 · no send date'],
		],
		check:
			'Check sentDate against the campaign in Brevo. A scheduled time is a plan. A draft has no delivery result.',
	},
	calendly: {
		title: 'Which intro link should I share?',
		uses: ['eventTypes.list'],
		question:
			'Ask for my Calendly user URI. Find the active Customer Intro event type that lasts 30 minutes and show its booking URL.',
		rows: [
			['Customer Intro', 'Active · 30 minutes'],
			['Booking page', 'https://example.com/intro-30'],
		],
		check:
			'Check the host and duration on the booking page. Open the calendar there to see available slots.',
	},
	clickup: {
		title: 'What’s still open in this sprint?',
		uses: ['tasks.list'],
		question:
			'Ask which ClickUp list holds this sprint and get its list ID. Show three incomplete tasks with due dates. Count overdue tasks among those three as of today. Exclude undated tasks from that count.',
		rows: [
			['Sprint 8 · Dec 22', 'Fix checkout · due Dec 19'],
			['Still open', 'Test refunds · due Dec 23. Review copy · no deadline.'],
			['Overdue', '1 of 3'],
		],
		check:
			'Compare with the list in ClickUp. Check the task status and timezone before counting a missed deadline. Flag missing fields.',
	},
	datadog: {
		title: 'Which checkout monitors need attention?',
		uses: ['monitors.list'],
		question:
			'Confirm my Datadog site is US1. List monitors tagged service:checkout whose current overall state is Alert or No Data. Show the state for each.',
		rows: [
			['US1 · Checkout latency', 'Alert · check slow requests'],
			[
				'Checkout workers',
				'No Data · check whether workers still send metrics',
			],
		],
		check:
			'Verify the site and service tag first. Missing telemetry alone cannot establish a service outage.',
	},
	dropbox: {
		title: 'Which proposal changed last?',
		uses: ['folders.list'],
		question:
			'In Dropbox, list files in /Sales/Proposals. Compare the server modification times of the two newest Cedar proposals. Ask before opening either file.',
		rows: [
			['Cedar proposal.pdf', 'Dec 20 · 16:10 UTC'],
			['Cedar proposal v2.pdf', 'Dec 19 · 09:30 UTC'],
		],
		check:
			'Check the folder path and server timestamps. The higher version number here belongs to the older file.',
	},
	facebook: {
		title: 'Which Page post announced the launch?',
		uses: ['posts.list'],
		question:
			'Ask for my Facebook Page ID. Show the latest three entries in its feed by creation time with IDs, dates and permalinks. Quote the line promoting the launch.',
		rows: [
			[
				'42_93 · Dec 20',
				'example.com/posts/93 · “Our winter collection is live.”',
			],
			['42_92 · Dec 19', 'example.com/posts/92 · holiday hours'],
			['42_91 · Dec 18', 'example.com/posts/91 · store update'],
		],
		check:
			'Confirm Page access separately from personal profile access. A Page feed can include visitor posts. Check the author at the permalink.',
	},
	googleanalytics: {
		title: 'Which GA4 property tracks the store?',
		uses: ['properties.listFiltered'],
		question:
			'Ask for my Analytics account ID. List its GA4 properties using the parent filter. Show the display names and property IDs so I can confirm the production store.',
		rows: [
			['Store', 'properties/184'],
			['Store staging', 'properties/219'],
		],
		check:
			'Compare the ID with Admin in Google Analytics. A property list alone cannot explain a traffic drop.',
		next: {
			call: 'reports.run',
			question:
				'Ask me to confirm the GA4 property ID. Compare sessions by sessionDefaultChannelGroup for the last seven complete days and the seven days before them. Flag the largest decline.',
		},
	},
	instagram: {
		title: 'Which product questions still need a reply?',
		uses: ['comments.list', 'comments.getReplies'],
		question:
			'Ask for one Instagram media ID and our account name. Group product questions by topic. Check replies under each comment for answers from our account. Quote one question and state which replies you inspected.',
		rows: [
			['Sizing · comment 73', '“Does the jacket come in tall?”'],
			[
				'Replies checked',
				'Two visible replies from shoppers. No answer from the store in this thread.',
			],
		],
		check:
			'Check the thread in Instagram. If more replies remain or authors are hidden, mark the answer unknown.',
	},
	intercom: {
		title: 'Which contact belongs to the test account?',
		uses: ['contacts.list'],
		question:
			'Look for an exact match for robin@example.com in the first 100 Intercom contacts. Show only matching contact IDs and external IDs. Ask me to confirm the record before reading conversations.',
		rows: [
			['Contact c81', 'External ID test-24'],
			['Contact c96', 'External ID trial-19'],
		],
		check:
			'Match the external ID against your own customer record. If no match appears, check the next page before ruling it out.',
	},
	mailchimp: {
		title: 'What went out to this audience?',
		uses: ['campaigns.list'],
		question:
			'Ask for my Mailchimp audience ID. Filter sent campaigns by recipients.list_id and sort by send_time. Show the two newest campaign IDs and send dates. Flag missing fields or unread pages.',
		rows: [
			['Audience a17 · campaign c82', 'Dec 19 · 15:00 UTC'],
			['Campaign c64', 'Dec 12 · 15:00 UTC'],
		],
		check:
			'Verify the audience in Mailchimp. Open each campaign report separately for opens and clicks.',
	},
	monday: {
		title: 'Which Launch board do you mean?',
		uses: ['boards.list'],
		question:
			'Find Monday boards named Launch. Show board and workspace IDs. Ask me which board to use before reading any items.',
		rows: [
			['Launch · board 184', 'Workspace 31'],
			['Launch · board 237', 'Workspace 58'],
		],
		check:
			'Match the board ID in the URL and confirm the workspace. If the workspace is missing, ask the board owner.',
	},
	openai: {
		title: 'Did both evaluation runs finish?',
		uses: ['evalRuns.list'],
		question:
			'Ask for an existing OpenAI evaluation ID. Compare the two newest runs for that evaluation by ID and status. Do not start a run.',
		rows: [
			['run_42', 'In progress'],
			['run_41', 'Completed'],
		],
		check:
			'A completed run can still have failed cases. If you have no evaluation yet, try the model list below.',
		next: {
			call: 'models.list',
			question:
				'List three model IDs visible to my OpenAI project. Do not generate any content.',
		},
	},
	pipedrive: {
		title: 'Which open deals are in this pipeline?',
		uses: ['deals.list'],
		question:
			'Ask for my Pipedrive pipeline ID. Show up to three open deals with their deal ID, title and stage ID.',
		rows: [
			['Deal 81 · Cedar renewal', 'Stage 7'],
			['Deal 96 · Harbor expansion', 'Stage 4'],
		],
		check:
			'Compare stage IDs with the pipeline view. A product ID identifies a different record.',
		next: {
			call: 'products.followers.list',
			question:
				'Ask me to open a Pipedrive product and copy its ID. List its followers by returned user ID only. Leave the followers unchanged.',
			example:
				'Product 184 has two followers, user IDs 37 and 52. Compare with the product’s follower list. If empty, check the account and product ID first.',
		},
	},
	quickbooks: {
		title: 'Which invoices still have a balance?',
		uses: ['invoice.list'],
		question:
			'Ask for the QuickBooks company ID (realmId). Find invoices due before today with a positive Balance. Show invoice number, due date, remaining balance and currency. Keep currencies separate.',
		rows: [
			['As of Dec 22 · INV-42', 'Due Dec 10 · USD 300 remaining'],
			['INV-61', 'Due Dec 16 · CAD 180 left'],
		],
		check:
			'Compare Balance with the open amount in QuickBooks. Using the original total after a partial payment would overstate what is owed.',
	},
	resend: {
		title: 'Where can this team receive mail?',
		uses: ['inboxes.list'],
		question:
			'Show one configured receiving address from my Resend team’s inboxes. Do not read any messages.',
		rows: [['Support inbox', 'support@example.com']],
		check:
			'Compare the address with your inbound settings. Check outbound delivery and bounces separately in the sending logs.',
	},
	sendgrid: {
		title: 'Does this address match one contact?',
		uses: ['contacts.search'],
		question:
			'Search SendGrid marketing contacts for the exact email robin@example.com. Count exact matches and show their IDs if present. Do not add contacts or send mail.',
		rows: [
			['If no records match', '0 matches · check the account and spelling'],
			['If two records match', 'IDs c17 and c29 · confirm the intended record'],
		],
		check:
			'A contact record alone cannot establish consent. Verify opt-in and suppression status before sending.',
	},
	shopify: {
		title: 'Which paid orders still need shipping?',
		uses: ['orders.list'],
		question:
			'List up to five Shopify orders with payment status PAID and fulfillment status UNFULFILLED. Show only order number and both states. Omit customer details and addresses.',
		rows: [
			['#1082', 'PAID · UNFULFILLED'],
			['#1085', 'PAID · UNFULFILLED'],
		],
		check:
			'Compare both states in Orders. Exclude partially fulfilled orders and those still awaiting payment.',
	},
	spotify: {
		title: 'Which Road Trip playlist is yours?',
		uses: ['playlists.search'],
		question:
			'Search Spotify for playlists titled Road Trip. Show two exact title matches with owner and playlist URL. Ask which copy I meant.',
		rows: [
			['Road Trip · Ari Vale', 'example.com/playlist/81'],
			['Road Trip · Jo Lane', 'example.com/playlist/93'],
		],
		check:
			'Check the owner in Spotify. A private playlist can be absent from search even when you can open its direct link.',
	},
	teams: {
		title: 'When did the team agree to launch?',
		uses: ['messages.list', 'messages.listReplies'],
		question:
			'Ask for the Product team ID and Launch channel ID in Teams. Check recent messages and their replies for the agreed launch date. Give the decision, message time and source link if available.',
		rows: [
			['Product / Launch', '“Confirmed for Thursday at 10 AM Pacific.”'],
			['Dec 18 · 16:35 UTC', 'example.com/messages/37'],
		],
		check:
			'Confirm channel membership and reply access before treating a missing thread as silence.',
	},
	telegram: {
		title: 'Is the bot connected to the right chat?',
		uses: ['chat.getChat'],
		question:
			'Ask for a Telegram chat_id. Show the chat type and a redacted title if present. Do not retrieve messages.',
		rows: [
			['Title', 'Launch •••'],
			['Type', 'supergroup'],
		],
		check:
			'Use chat.id from an update your bot received, or the @username of a public channel. Chat details do not include message history.',
	},
	trello: {
		title: 'Which open cards missed their deadline?',
		uses: ['cards.list'],
		question:
			'Ask for the Trello list ID. Find open cards with a due date before now and dueComplete set to false. Show one overdue card and one completed deadline you excluded.',
		rows: [
			['Overdue on Dec 22', 'Prepare demo · due Dec 20'],
			['Excluded', 'Check links · due Dec 19 · dueComplete is true'],
		],
		check:
			'Check the due-date checkbox separately from the card’s archive state.',
	},
	twilio: {
		title: 'Which recent calls failed?',
		uses: ['calls.list'],
		question:
			'Show up to three recent Twilio calls with status failed. Give the creation time, status and Call SID with its record URI. Mask all but the last two digits of phone numbers.',
		rows: [
			['Dec 21 · 14:08 UTC', 'failed · ••••42'],
			['Call SID CA…81', '/2010-04-01/Accounts/AC…24/Calls/CA…81.json'],
		],
		check:
			'Use the full Call SID to find the record in Twilio call logs. A busy signal has its own status and falls outside this filter.',
	},
	vercel: {
		title: 'Is the domain registered with this team?',
		uses: ['domains.getDomain'],
		question:
			'Ask for my Vercel team ID and domain name. Check verification and return purchase and expiry dates if present.',
		rows: [
			['team_42 · example.com', 'Verified'],
			['Registration', 'Purchased Mar 2, 2025 · expires Mar 2, 2027'],
		],
		check:
			'For domains bought elsewhere, check dates with the registrar. Domain verification alone cannot diagnose a failed build.',
		next: {
			call: 'deployments.getDeployments',
			question:
				'Ask for the Vercel team and project IDs. List the latest three deployments and flag any in the ERROR state.',
		},
	},
	youtube: {
		title: 'What would you say to this viewer?',
		uses: ['comments.threadsList2', 'comments.list'],
		question:
			'Ask for a YouTube video ID. Find a recent question, check replies using its top-level comment ID as parentId and draft a reply here. Do not publish.',
		rows: [
			['Viewer', '“Can you show the setup more slowly?”'],
			[
				'Unpublished draft',
				'“Which step should we slow down in the next walkthrough?”',
			],
		],
		check:
			'Review the thread first. Publishing is a separate action. Read blocks posting. If you later use Strict, review and approve the separate comments.createReply call.',
	},
	zendesk: {
		title: 'Which unassigned ticket is oldest?',
		uses: ['tickets.list'],
		question:
			'Check a page of up to 100 Zendesk tickets. Keep status open and assignee_id null. Sort by creation time, oldest first. Show ticket ID, age and group ID. State how many tickets you checked.',
		rows: [
			['#82 · 6 days old', 'Group 14 · open · unassigned'],
			['#97 · 2 days old', 'Group 21 · open · unassigned'],
		],
		check:
			'These are the oldest matches among 100 tickets checked. Review remaining pages before ranking the whole queue.',
	},
	zoom: {
		title: 'What’s next on the host’s schedule?',
		uses: ['meetings.list'],
		question:
			'Confirm the connected Zoom host and ask for my timezone. List that host’s next two upcoming meetings with local start times. Omit join links.',
		rows: [
			['Maya · America/Los_Angeles', 'Dec 22 · 10:00 AM · Customer intro'],
			['Dec 22 · 2:00 PM', 'Launch review'],
		],
		check:
			'Compare the times with the host’s calendar. This call lists the signed-in user’s meetings. Another host may need to connect their own account.',
	},
};

export const paidPlans: Record<
	string,
	{ call: string; title: string; question: string; check: string }
> = {
	exa: {
		call: 'search.search',
		title: 'Price one web search.',
		question:
			'Plan one Exa search for “city library holiday hours” with three results. Show the billing unit and minimum from the rate I provide. Stop if either is unknown. Do not call Exa or run code.',
		check:
			'Match search.search to its rate. The minimum is the least a billable search costs, even if measured usage costs less. More usage can cost more. Other SDK methods may have no hosted rate.',
	},
	firecrawl: {
		call: 'scrape.run',
		title: 'Plan a one-page scrape.',
		question:
			'Plan a Firecrawl scrape of https://example.com/ with Markdown output only. Stop after that page or the first error. Do not follow links, crawl, retry or run any call.',
		check:
			'A scrape targets one URL. A crawl can visit many pages. Check the billing unit for your output format before approving a call. Several prices can apply to one SDK method.',
	},
};
