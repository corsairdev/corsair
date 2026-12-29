// What to know before you trust a task: its limits, what it changes and what
// to do when it goes wrong. The long form is in lib/use-cases.ts.
export const checks: Record<string, [title: string, body: string][]> = {
	'slack-reminders': [
		[
			'Fixed reminders',
			'If the text never changes, Slack’s own /remind is simpler. Use this when it needs your calendar.',
		],
		[
			'Which calendar',
			'It reads the Google account you connected. It can’t see a calendar you were not invited to.',
		],
		['What it changes', 'It sends you one Slack message.'],
		[
			'The message is missing',
			'Look in your Slack direct messages before you run it again. For wrong times, name your calendar and time zone.',
		],
	],
	'summarize-slack-channels': [
		[
			'Private channels',
			'It reads only channels your Slack account can open. Join a private channel first.',
		],
		['Busy channels', 'The summary of a long day can take a minute to arrive.'],
		[
			'What it changes',
			'One run stays in the chat. The weekday run sends you one Slack message.',
		],
		[
			'A channel is missing',
			'Paste the link to one thread and try that first.',
		],
	],
	'executive-assistant-morning-briefing': [
		[
			'Which accounts',
			'It reads the Gmail and the Google Calendar you connected. Connect a second work account separately.',
		],
		[
			'“Needs a reply today”',
			'Your agent decides this from the text of the email. Check the list before you rely on it.',
		],
		['What it changes', 'Each run saves one email in Gmail Drafts.'],
		[
			'A meeting is missing',
			'Name your calendar and time zone. Look in Drafts before you ask for a new brief.',
		],
	],
	'draft-gmail-replies-with-claude': [
		[
			'Your tone',
			'It writes from the thread alone. Tell it your tone or your usual sign-off.',
		],
		[
			'Newsletters and receipts',
			'It skips mail that needs no reply. Check the list it gives you.',
		],
		[
			'What it changes',
			'It saves drafts in Gmail. You read them and send them yourself.',
		],
		[
			'The wrong thread',
			'Use the exact Gmail link. If a draft exists already, ask for edits to that draft.',
		],
	],
	'sales-call-prep-hubspot': [
		[
			'No match in HubSpot',
			'It marks the deal unknown and uses only the invite and your email. If several contacts match, it stops.',
		],
		['Team permissions', 'It reads only the deals your HubSpot user can see.'],
		[
			'What it changes',
			'It saves one Gmail draft for each meeting. HubSpot stays the same.',
		],
		[
			'The wrong deal',
			'Give the attendee’s email and the HubSpot deal ID. Ask for the new note in chat first.',
		],
	],
	'github-issues-to-linear': [
		[
			'Pull requests',
			'Linear’s own GitHub integration links pull requests. Use this for your own rules about issues.',
		],
		[
			'Which repositories',
			'It works in repositories your GitHub account can read.',
		],
		[
			'What it changes',
			'It creates one Linear issue, then comments on GitHub. Check who can see the link.',
		],
		[
			'The comment fails',
			'Search Linear for the GitHub link. Then ask for only the missing comment.',
		],
	],
	'github-pull-request-digest-slack': [
		[
			'One repository at a time',
			'Run it once for each repository your GitHub account can read.',
		],
		[
			'Old is not the same as waiting',
			'The age of a pull request does not tell you if a review is pending.',
		],
		['What it changes', 'It posts one message in the channel you choose.'],
		[
			'The post is missing',
			'Search the channel for the digest first. Check that the app can post there.',
		],
	],
	'slack-thread-to-linear-issue': [
		[
			'Which threads',
			'Your Slack account must be in the channel to read the thread.',
		],
		[
			'Two approvals',
			'On Strict, the new issue and the Slack reply each wait for your approval.',
		],
		[
			'What it changes',
			'It creates one Linear issue and replies in Slack. Check who can see both links.',
		],
		[
			'The reply fails',
			'Search Linear for the thread link. If the issue exists, ask for only the reply.',
		],
	],
	'weekly-update-notion-from-linear': [
		[
			'Share the page first',
			'Notion lets your agent write only to pages you share with the Notion connection.',
		],
		[
			'What counts as blocked',
			'A blocked state or a blocking relation in Linear. It can’t know about a blocker nobody wrote down.',
		],
		[
			'What it changes',
			'It creates one page if that week is missing. Check the parent page and the Monday first.',
		],
		[
			'A section is missing',
			'Run it again with the same parent page and Monday. Approve only the missing parts.',
		],
	],
};
