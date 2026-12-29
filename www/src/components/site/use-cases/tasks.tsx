import type { ReactNode } from 'react';

// The prompt of each finished task, to run once or as a routine, and what a good
// answer looks like.
export type Task = {
	fields?: string[];
	repeatFields?: string[];
	once: string;
	repeat?: string;
	answer: {
		app: string;
		title: string;
		rows: [label: string, value: string][];
		// What the answer was made from, to open under it.
		source?: { id: string; label: string; body: ReactNode };
	};
	readOnly?: boolean;
};

const report =
	'Search Linear for the canonical GitHub issue URL and check the GitHub comments for a backlink.\n\nIf both exist, report them and stop. If only the ticket exists, offer just the missing comment and wait for approval. If only a backlink exists, links conflict or multiple tickets match, stop.\n\nOnly if neither exists, create one issue in the specified Linear team with the original title, a one-line summary and the GitHub URL. Then comment on that GitHub issue with the Linear link.';
const update =
	'Group completed, started and blocked Linear issues by project for that week.\n\nList the direct children of the exact Notion parent. Look for “Week of ” followed by the Monday date in YYYY-MM-DD format. If several match or the listing is incomplete, stop. If absent, create one child with that title and append the sections.\n\nIf exactly one matches, read its full body, compare sections and show differences and missing blocks in chat. Even if blank, leave it unchanged and ask before appending missing blocks only. Never overwrite or duplicate content.';
const prep =
	'Match external attendees in HubSpot by exact email. Stop on multiple matches.\n\nIf no contact matches, mark the deal unknown and use only the invite and verified Gmail thread. For a unique match, check the company, open deals and latest Gmail thread.\n\nSave a prep note to myself in Gmail Drafts with the people, deal status and last discussion. Do not send.';
const digest =
	'List last week’s merged pull requests and those still open after three days.\n\nCheck reviews separately and flag unknown status. Post one Slack digest grouped by “Merged” and “Open over three days” with authors, review status and links.';
const channels =
	'List decisions, open questions with authors and anything waiting on me. Link each item to its thread.';
const reminders =
	'Read today’s Google Calendar events. Send me a private Slack message with times, titles and attendees. Mark meetings with outside guests as external.';
const brief =
	'Summarize today’s Google Calendar meetings and attendees, unread Gmail needing a reply today and messages from today’s attendees. Save the brief under 200 words as a Gmail draft to myself. Do not send.';

export const tasks: Record<string, Task> = {
	'slack-reminders': {
		once: reminders,
		repeat: reminders,
		answer: {
			app: 'slack',
			title: 'Message to you · 9 am Eastern',
			rows: [
				['10 am · Northpine pilot', 'Ren and Jules. External.'],
				['2 pm · Design review', 'Mira.'],
			],
		},
	},
	'summarize-slack-channels': {
		fields: ['Slack channels'],
		once:
			'Read yesterday’s Slack messages and replies in the selected channels. ' +
			channels +
			' Answer here only. Do not post.',
		repeat:
			'Read Slack messages and replies in the selected channels since the last successful summary. If there is no previous summary, ask for a start time. ' +
			channels +
			' Send me one private Slack message.',
		readOnly: true,
		answer: {
			app: 'slack',
			title: '#launch',
			rows: [
				['Decided', 'Friday is confirmed for the pilot. From Ren.'],
				['Open question', 'Who will join the pilot? From Jules.'],
			],
			source: {
				id: 'example-thread',
				label: 'Read the messages behind this answer',
				body: (
					<>
						<p>Ren · The team confirmed Friday for the pilot.</p>
						<p>Jules · Who will join the pilot?</p>
					</>
				),
			},
		},
	},
	'executive-assistant-morning-briefing': {
		once: brief,
		repeat: brief,
		answer: {
			app: 'gmail',
			title: 'Draft to yourself · Dec 16',
			rows: [
				['10 am', 'Northpine pilot with Ren.'],
				[
					'Reply before 10 am',
					'Ren asked on Dec 15: “Can you confirm the export deadline before the pilot?”',
				],
			],
		},
	},
	'draft-gmail-replies-with-claude': {
		fields: ['Email subject or Gmail link'],
		repeatFields: [],
		once: 'Find that Gmail conversation. If several match, ask which one I mean. If a draft already exists, show it here and stop. Never confirm a time without evidence in the thread. If it needs my reply, save one short reply in that thread in Gmail Drafts. Do not send.',
		repeat:
			'Check unread Gmail from the last two days. Never confirm a time without evidence in the thread. Save a short reply in each thread that needs one. Skip threads with drafts. List the drafts here. Do not send.',
		answer: {
			app: 'gmail',
			title: 'Pilot start date',
			rows: [
				['They asked', '“Can we start on Tuesday?”'],
				[
					'In Gmail Drafts',
					'“What time on Tuesday works for you? I’ll check availability.”',
				],
			],
		},
	},
	'sales-call-prep-hubspot': {
		fields: ['Calendar meeting name and date'],
		repeatFields: [],
		once: 'Prepare only for this Google Calendar meeting. ' + prep,
		repeat:
			'For each of today’s Google Calendar meetings with external guests, prepare a separate draft. ' +
			prep,
		answer: {
			app: 'googlecalendar',
			title: 'Northpine pilot · Dec 16, 10 am Eastern',
			rows: [
				['Who', 'Jules. Role unknown.'],
				['Deal', 'Contract sent.'],
				['Last discussed', 'Jules needs an audit log export.'],
			],
		},
	},
	'github-issues-to-linear': {
		fields: ['GitHub issue URL', 'Linear team'],
		repeatFields: ['GitHub repository', 'Linear team'],
		once: 'Read this GitHub issue. ' + report,
		repeat:
			'For each newly opened issue in this repository, follow these steps. ' +
			report,
		answer: {
			app: 'linear',
			title: 'ENG-78 · Export fails',
			rows: [
				['New in Linear', '“Export fails”, with a link to GitHub #214.'],
				['Comment on GitHub', '“Tracked in ENG-78”, with a link to Linear.'],
			],
		},
	},
	'github-pull-request-digest-slack': {
		fields: ['GitHub repository', 'Slack destination'],
		once: digest,
		repeat: digest,
		answer: {
			app: 'slack',
			title: '#engineering',
			rows: [
				['Merged last week · 7', '#318 by Jules, approved. And six more.'],
				[
					'Open over three days · 2',
					'#322 by Teo, Mira requested changes. And one more.',
				],
			],
		},
	},
	'slack-thread-to-linear-issue': {
		fields: ['Slack thread URL', 'Linear team'],
		once: 'Read this Slack thread and inspect its replies. Search Linear for the parent message permalink.\n\nIf a ticket and its linked reply exist, report both in chat and stop. If only the ticket exists, request approval for the reply alone. If only a linked reply exists, links conflict or multiple tickets match, stop.\n\nIf neither exists, create one Linear issue in the selected team with a short title, two sentences on the problem, suggested fixes and the thread link. Then reply in the original thread with the Linear link.',
		answer: {
			app: 'linear',
			title: 'PRJ-81 · Fix sharing for admins',
			rows: [
				['New in Linear', 'Sharing fails for admins. Team: Product.'],
				['Reply in Slack', '“Filed as PRJ-81”, with a link to Linear.'],
			],
		},
	},
	'weekly-update-notion-from-linear': {
		fields: ['Linear team', 'Notion parent page URL', 'Week of (Monday date)'],
		repeatFields: ['Linear team', 'Notion parent page URL'],
		once: update,
		repeat: 'Use the Monday of the current week in New York. ' + update,
		answer: {
			app: 'notion',
			title: 'Week of 2026-12-14',
			rows: [
				['Imports · Completed', 'Batch validation shipped.'],
				['Imports · Blocked', 'Retry test.'],
			],
		},
	},
};
