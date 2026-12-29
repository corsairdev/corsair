// The details somebody fills in before they copy a task.
export const hints: Record<string, string> = {
	'Slack channels':
		'List channels in the same workspace, for example #launch, #design.',
	'Email subject or Gmail link':
		'Open the conversation in Gmail. Copy its subject or paste the address from your browser.',
	'Calendar meeting name and date':
		'Copy the event title and include the start time, for example Northpine pilot, Dec 16 at 10 am Eastern.',
	'GitHub issue URL':
		'Open the issue and copy its address, for example https://github.com/northpine/desk/issues/214.',
	'Linear team':
		'Use the team name or key from Linear, for example Platform or ENG.',
	'GitHub repository':
		'Enter the owner and repository name, for example northpine/desk.',
	'Slack destination':
		'Use a channel in the connected workspace, for example #engineering. Check who can read it.',
	'Slack thread URL':
		'In Slack, choose Copy link on the first message in the thread, for example https://northpine.slack.com/archives/C0123ABCD/p1766400000000100.',
	'Notion parent page URL':
		'Open the parent page, for example Weekly updates, and choose Share, then Copy link.',
	'Week of (Monday date)': 'For the week of Dec 14–20, 2026, select Dec 14.',
};

export const label = (field: string) =>
	field === 'Week of (Monday date)' ? 'Monday of the week' : field;

// What is wrong with a value someone typed. An empty one is only missing.
export function problem(field: string, value: string) {
	if (field === 'GitHub repository' && !/^[\w.-]+\/[\w.-]+$/.test(value))
		return 'Use owner/repository, for example northpine/desk.';
	if (field.includes('Monday') && new Date(value).getUTCDay() !== 1)
		return 'Choose the Monday that starts the week.';
	if (!field.endsWith('URL')) return;
	try {
		const url = new URL(value);
		if (
			url.protocol === 'https:' &&
			!url.username &&
			!url.password &&
			url.pathname !== '/'
		)
			return;
	} catch {
		/* Incomplete URL */
	}
	return 'Paste the full link. It starts with https://';
}
