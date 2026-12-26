import type { Example, TryApp } from '../skills/try-apps';
import type { Department } from './departments';

type Guide = {
	title: string;
	lead: string;
	// The first task, its apps on switches.
	stop: string;
	setup: string;
	apps: TryApp[];
	example: Example;
	checks: [title: string, body: string][];
	// The second task.
	nextStop: string;
	when: string;
	next: Example;
	// Two finished tasks to open from here.
	related: [string, string];
};

export const guides: Record<Department['slug'], Guide> = {
	sales: {
		title: 'Will this deal close Friday?',
		lead: 'Ask your agent to compare HubSpot with the buyer’s last email. Bring the discrepancy to your pipeline review and leave with a specific question for the buyer.',
		stop: 'Deal review',
		setup:
			'Pick one open deal. Connect HubSpot and Gmail, and set both to Read. Your agent can look, but it can’t change anything.',
		apps: [
			{
				id: 'hubspot',
				name: 'HubSpot',
				on: true,
				moved: 'Without HubSpot, the stage and the close date are unknown.',
				missing: {
					label: 'HubSpot is off',
					value: 'The stage and the expected close date are unknown.',
				},
			},
			{
				id: 'gmail',
				name: 'Gmail',
				on: true,
				moved: 'Without Gmail, your agent can’t see what the buyer agreed to.',
				missing: {
					label: 'Gmail is off',
					value: 'There is no reply from the buyer to compare with the deal.',
				},
			},
		],
		example: {
			app: 'hubspot',
			title: 'Northpine pilot',
			reads: [
				{
					text: 'Find the Northpine pilot in HubSpot. Tell me its stage and expected close, and leave HubSpot unchanged.',
					needs: ['hubspot'],
				},
				{
					text: 'Read the last two Gmail threads with Jules at Northpine (jules@northpine.example). Tell me what the buyer has agreed to, and quote them.',
					needs: ['gmail'],
				},
				{
					text: 'Flag any mismatch between the two.',
					needs: ['hubspot', 'gmail'],
				},
			],
			prompt: 'What should I ask on Friday about the Northpine pilot?',
			note: 'Change the names and the company before you send it.',
			calls: [
				{
					app: 'hubspot',
					call: 'deals.search',
					did: 'Found the pilot and its stage',
				},
				{
					app: 'gmail',
					call: 'threads.list',
					did: 'Found the last threads with Jules',
				},
				{ app: 'gmail', call: 'threads.get', did: 'Read both threads in full' },
			],
			rows: [
				{
					label: 'HubSpot',
					value: 'The deal is in Contract sent. The expected close is Friday.',
					needs: ['hubspot'],
				},
				{
					label: 'Buyer’s email · Tuesday',
					value:
						'“We need the audit log export before I can sign off on the pilot.”',
					needs: ['gmail'],
				},
				{
					label: 'Ask on Friday',
					value:
						'Who needs to review the export, and when can we walk them through it?',
					needs: ['hubspot', 'gmail'],
				},
			],
		},
		nextStop: 'Pilot',
		when: 'Stay in the same chat, so your agent still has the buyer’s quote.',
		next: {
			app: 'gmail',
			title: 'Email to Jules',
			prompt:
				'Using the pilot thread, draft a two-sentence email to Jules here. Offer a walkthrough and ask who should attend. Leave pricing and close dates out.',
			note: 'Change Jules to your buyer’s name. In a new chat, paste the quote first.',
			calls: [
				{
					app: 'gmail',
					call: 'threads.get',
					did: 'Read the pilot thread again',
				},
			],
			rows: [
				{
					label: 'Draft, in chat only',
					value:
						'Hi Jules, would a walkthrough of the audit log export help? Who should join us?',
				},
			],
		},
		checks: [
			[
				'Several deals match',
				'Paste the HubSpot link of the deal and the buyer’s email address.',
			],
			[
				'The buyer’s words',
				'Ask for the date and the sender of a quote before you rely on it.',
			],
			[
				'Promises and dates',
				'Keep what the buyer agreed to apart from the dates your rep proposed.',
			],
			[
				'Before you send',
				'Check the recipient. To save the email in Gmail Drafts, set Gmail to Strict and approve the call.',
			],
		],
		related: ['sales-call-prep-hubspot', 'draft-gmail-replies-with-claude'],
	},
	'go-to-market': {
		title: 'What can we announce?',
		lead: 'Match each claim to what shipped, choose where to reach buyers and give each channel an owner.',
		stop: 'Launch',
		setup:
			'Pick a launch brief that links to its issues. Connect Notion and Linear, and set both to Read. Your agent can look, but it can’t change anything.',
		apps: [
			{
				id: 'notion',
				name: 'Notion',
				on: true,
				moved:
					'Without Notion, there is no audience, rollout note or approved link.',
				missing: {
					label: 'Notion is off',
					value: 'There is no brief to write from. Nothing is drafted.',
				},
			},
			{
				id: 'linear',
				name: 'Linear',
				on: true,
				moved: 'Without Linear, your agent can’t confirm what shipped.',
				missing: {
					label: 'Linear is off',
					value: 'No feature is confirmed as completed. Nothing is drafted.',
				},
			},
		],
		example: {
			app: 'notion',
			title: 'Saved views launch',
			reads: [
				{
					text: 'Read the saved views launch brief in Notion.',
					needs: ['notion'],
				},
				{
					text: 'Check the saved views issues in Linear.',
					needs: ['linear'],
				},
				{
					text: 'Use only features marked released in the brief and completed in Linear.',
					needs: ['notion', 'linear'],
				},
			],
			prompt:
				'Draft a newsletter subject and a short community post for the eligible audience. Include the approved Projects link or tell me it is missing. List anything you left out or can’t confirm. Keep the copy here.',
			note: 'Change “saved views” to the name of your launch.',
			calls: [
				{
					app: 'notion',
					call: 'pages.getMarkdown',
					did: 'Read the launch brief',
				},
				{ app: 'linear', call: 'issues.get', did: 'Checked each linked issue' },
			],
			rows: [
				{
					label: 'Newsletter subject',
					value: 'Team admins can now save a filtered view for Monday reviews',
					needs: ['notion', 'linear'],
				},
				{
					label: 'Community post',
					value:
						'Running the same search every Monday? Team admins can now filter the project list once, choose Save view and reopen it next week. Try it in Projects at https://northpine.example/projects.',
					needs: ['notion', 'linear'],
				},
				{
					label: 'Left out',
					value:
						'Sharing views is still in review on PRJ-81. The rollout note only covers Team admins.',
					needs: ['notion', 'linear'],
				},
			],
		},
		nextStop: 'Distribution',
		when: 'In launch week, connect Slack too. Then see which channels have posted.',
		next: {
			app: 'slack',
			title: '#saved-views-launch',
			prompt:
				'Compare the distribution checklist in the saved views launch brief in Notion with this week’s posts in #saved-views-launch. For each channel, name the owner and report a live link or mark it unconfirmed. Draft one question for each missing link. Do not post.',
			note: 'Change #saved-views-launch to your Slack channel and name the launch week.',
			calls: [
				{
					app: 'notion',
					call: 'pages.getMarkdown',
					did: 'Read the checklist in the brief',
				},
				{
					app: 'slack',
					call: 'channels.getHistory',
					did: 'Read this week’s posts',
				},
			],
			rows: [
				{
					label: 'Newsletter · Nia',
					value: 'Live · news.northpine.example/views',
				},
				{
					label: 'Community · Teo',
					value: 'Unconfirmed. “Teo, can you share the live post?”',
				},
			],
		},
		checks: [
			[
				'Completed or released',
				'Linear can say completed before customers have the feature. The brief has the rollout date.',
			],
			[
				'No rollout date',
				'Leave the claim out. Ask the release owner for the current brief.',
			],
			[
				'Live or preview',
				'Open every link. Ask the owner to check it from outside the team.',
			],
			[
				'A post is missing',
				'Look in the replies to the announcement before you ask the owner.',
			],
		],
		related: ['weekly-update-notion-from-linear', 'summarize-slack-channels'],
	},
	engineering: {
		title: 'What’s blocking the release?',
		lead: 'Trace a release ticket from Linear to its GitHub pull requests. See which changes landed and where a reviewer still needs to act.',
		stop: 'Blockers',
		setup:
			'Pick a release issue that links to its pull requests. Connect Linear and GitHub, and set both to Read. Your agent can look, but it can’t change anything.',
		apps: [
			{
				id: 'linear',
				name: 'Linear',
				on: true,
				moved: 'Without Linear, your agent can’t see what REL-42 covers.',
				missing: {
					label: 'Linear is off',
					value:
						'The scope of REL-42 is unknown. Paste the pull request numbers.',
				},
			},
			{
				id: 'github',
				name: 'GitHub',
				on: true,
				moved: 'Without GitHub, your agent can’t see what merged.',
				missing: {
					label: 'GitHub is off',
					value: 'REL-42 links #309, #318 and #322. Their status is unknown.',
				},
			},
		],
		example: {
			app: 'linear',
			title: 'REL-42',
			reads: [
				{
					text: 'Read REL-42 in Linear and list its linked pull requests.',
					needs: ['linear'],
				},
				{
					text: 'Check the pull requests targeting release/2.4 in northpine/desk on GitHub. Group them by merged, open and closed without merge. For open work, quote the latest review and compare its commit with the current head. Verify thread resolution and current branch requirements before calling anything blocking.',
					needs: ['github'],
				},
				{
					text: 'Leave out the ones that are not linked from the issue.',
					needs: ['linear', 'github'],
				},
			],
			prompt:
				'Tell me what is left before we ship REL-42. Mark missing evidence unknown.',
			note: 'Change REL-42, release/2.4 and northpine/desk to yours.',
			calls: [
				{
					app: 'linear',
					call: 'issues.get',
					did: 'Read the scope of the release',
				},
				{
					app: 'github',
					call: 'pullRequests.get',
					did: 'Checked which ones merged',
				},
				{
					app: 'github',
					call: 'pullRequests.listReviews',
					did: 'Read the latest reviews',
				},
				{
					app: 'github',
					call: 'pullRequests.listReviewComments',
					did: 'Read the comments on the code',
				},
				{
					app: 'github',
					call: 'repositories.getBranchProtection',
					did: 'Read the rules of the branch',
				},
			],
			rows: [
				{
					label: 'Open · #322 · Two-worker test',
					value:
						'Mira requested changes on an older commit: “Can we test two workers picking up the same row?” It is unknown if the thread is resolved.',
					needs: ['linear', 'github'],
				},
				{
					label: 'Merged · #318',
					value: 'The migration now skips rows that already have an owner.',
					needs: ['linear', 'github'],
				},
				{
					label: 'Closed, not merged · #309',
					value: 'The first retry patch. Leave it out of the release notes.',
					needs: ['linear', 'github'],
				},
			],
		},
		nextStop: 'Bug reports',
		when: 'A new report comes in. Check for an existing ticket before you file one.',
		next: {
			app: 'github',
			title: 'Issue #331',
			prompt:
				'Read GitHub issue #331 in northpine/desk. Search Linear for the same retry failure. Compare reproduction steps and affected versions. If you find a likely match, give me the ticket and the new evidence. Do not file anything.',
			note: 'Change northpine/desk and #331 to yours. If nothing matches, search again with the exact error text.',
			calls: [
				{ app: 'github', call: 'issues.get', did: 'Read the new report' },
				{
					app: 'linear',
					call: 'issues.search',
					did: 'Searched for the same failure',
				},
			],
			rows: [
				{
					label: 'Likely match · ENG-76',
					value: 'Both reports reproduce on 2.4 with two workers.',
				},
				{
					label: 'New evidence',
					value:
						'#331 adds a trace. It shows a retry after the first worker times out.',
				},
			],
		},
		checks: [
			[
				'A pull request is missing',
				'Paste its GitHub URL and check its base branch.',
			],
			[
				'Closed or merged',
				'A closed pull request can still be unmerged. Look for the merge time.',
			],
			[
				'Old reviews',
				'Compare the commit of the review with the latest one before you call it a blocker.',
			],
			[
				'Bugs that look the same',
				'Check that the same code path fails before you link two reports.',
			],
		],
		related: ['github-issues-to-linear', 'github-pull-request-digest-slack'],
	},
	'customer-success': {
		title: 'What can we tell the customer?',
		lead: 'Compare a customer’s Slack thread with the latest engineering update in Linear. Draft a reply that explains what works today and when you’ll check back.',
		stop: 'Escalation',
		setup:
			'Pick one customer thread and its Linear ticket. Connect Slack and Linear, and set both to Read. Your agent can look, but it can’t change anything.',
		apps: [
			{
				id: 'slack',
				name: 'Slack',
				on: true,
				moved: 'Without Slack, your agent can’t see what your team promised.',
				missing: {
					label: 'Slack is off',
					value: 'The customer’s report and your last promise are unknown.',
				},
			},
			{
				id: 'linear',
				name: 'Linear',
				on: true,
				moved: 'Without Linear, no workaround is confirmed.',
				missing: {
					label: 'Linear is off',
					value: 'No workaround is confirmed, so there is no reply to send.',
				},
			},
		],
		example: {
			app: 'slack',
			title: '#northpine-support',
			reads: [
				{
					text: 'Read the Northpine import thread in #northpine-support on Slack at [paste the link to the first message].',
					needs: ['slack'],
				},
				{
					text: 'Check IMP-62 in Linear.',
					needs: ['linear'],
				},
			],
			prompt:
				'In a private note, summarize how the import problem affects Northpine and cite dated evidence for any workaround and check-in promise. Separately draft a customer reply. Omit any detail without current evidence. Keep internal notes private. Do not post.',
			note: 'Add the link where the brackets are. Change IMP-62 to your ticket.',
			calls: [
				{
					app: 'slack',
					call: 'channels.getReplies',
					did: 'Read the customer’s thread',
				},
				{ app: 'linear', call: 'issues.get', did: 'Read the ticket' },
				{
					app: 'linear',
					call: 'comments.list',
					did: 'Read the latest test results',
				},
			],
			rows: [
				{
					label: 'For you · What is broken',
					value: 'Northpine can’t import the full roster before training.',
					needs: ['slack'],
				},
				{
					label: 'For you · What you promised',
					value: 'Jules promised an update by 3 pm Eastern on Dec 16.',
					needs: ['slack'],
				},
				{
					label: 'For you · What works today',
					value:
						'Mira verified batches of 100 rows for Northpine on Dec 16. There is no confirmed fix date.',
					needs: ['linear'],
				},
				{
					label: 'Reply to review',
					value:
						'Hi Ren, we reproduced the timeout with the full roster. While we investigate, you can import up to 100 rows at a time.',
					needs: ['slack', 'linear'],
				},
			],
		},
		nextStop: 'Onboarding',
		when: 'Before an onboarding call, find the steps that can still go wrong.',
		next: {
			app: 'linear',
			title: 'Northpine onboarding',
			prompt:
				'Before Northpine’s onboarding call, search Linear for open Northpine issues and compare them to the training checklist in #northpine-support. List the affected steps, an owner and a fallback. Mark any missing owner as unassigned.',
			note: 'Change Northpine and #northpine-support to your account and channel.',
			calls: [
				{
					app: 'linear',
					call: 'issues.search',
					did: 'Found the open Northpine issues',
				},
				{
					app: 'slack',
					call: 'channels.getHistory',
					did: 'Read the training checklist',
				},
			],
			rows: [
				{
					label: 'Roster import',
					value: 'Ren can use smaller batches.',
				},
				{
					label: 'Seat invitations · Unassigned',
					value:
						'Confirm that an admin can invite the first training group before the call.',
				},
			],
		},
		checks: [
			[
				'The ticket and the thread disagree',
				'Ask for each update with its time. Leave the workaround out until engineering confirms it.',
			],
			[
				'Numbers and deadlines',
				'Check the batch size, the promised time and who owns the update before you send.',
			],
			[
				'Private and public',
				'Keep internal causes and tentative dates out of the reply.',
			],
			[
				'No checklist',
				'Paste the link to the original Slack message and run the prompt again.',
			],
		],
		related: ['slack-thread-to-linear-issue', 'summarize-slack-channels'],
	},
};
