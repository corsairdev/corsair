import { USE_CASES } from '@/lib/use-cases';

// Describe the work on demand. Some source prompts also set a schedule.
const tasks: Record<string, string> = {
	'draft-gmail-replies-with-claude':
		'Leave a draft in each thread that needs an answer.',
	'slack-thread-to-linear-issue':
		'Turn a discussion into an issue with a link back to Slack.',
	'sales-call-prep-hubspot':
		'Bring deal history and recent emails to your next call.',
	'github-pull-request-digest-slack':
		'Separate merged work from pull requests still waiting for review.',
	'executive-assistant-morning-briefing':
		'Read urgent mail alongside the meetings on your calendar.',
	'weekly-update-notion-from-linear':
		'Group finished work and blockers by project in Notion.',
	'summarize-slack-channels':
		'Find open questions and decisions across the channels you pick.',
	'github-issues-to-linear':
		'Create a linked Linear issue from a GitHub report.',
	'slack-reminders': 'Post the day’s meetings and what to prepare in Slack.',
};
export const cases = Object.entries(tasks).flatMap(([slug, summary]) => {
	const entry = USE_CASES.find((item) => item.slug === slug);
	return entry ? [{ slug, summary, name: entry.name, apps: entry.apps }] : [];
});
export type Job = (typeof cases)[number];
