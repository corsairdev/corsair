import { USE_CASES } from '@/lib/use-cases';

// Describe the work on demand. Some source prompts also set a schedule.
const tasks: Record<string, string> = {
	'draft-gmail-replies-with-claude':
		'Save a Gmail reply for review without sending it.',
	'slack-thread-to-linear-issue':
		'Turn a bug report into a Linear issue and link it back to the original Slack thread.',
	'sales-call-prep-hubspot':
		'Save deal history and recent email in a Gmail draft before a call.',
	'github-pull-request-digest-slack':
		'Post to Slack with what merged last week and which pull requests have been open for more than three days.',
	'executive-assistant-morning-briefing':
		'Save urgent mail and today’s meetings in a Gmail draft.',
	'weekly-update-notion-from-linear':
		'Group finished work and blockers by project in Notion.',
	'summarize-slack-channels':
		'Find open questions and decisions across the channels you pick.',
	'github-issues-to-linear':
		'Create a Linear ticket and comment on GitHub with its link.',
	'slack-reminders':
		'Get meeting times, titles and attendees in Slack, with external guests flagged.',
};
export const cases = Object.entries(tasks).flatMap(([slug, summary]) => {
	const entry = USE_CASES.find((item) => item.slug === slug);
	return entry ? [{ slug, summary, name: entry.name, apps: entry.apps }] : [];
});
export type Job = (typeof cases)[number];
