// The names, titles and leads of the four guides. They feed the pages, their
// metadata and the cards. The rest of each guide is in its own file.
export const guides = {
	agents: {
		name: 'Agent',
		title: 'Match Slack bug reports to GitHub issues.',
		lead: 'Build a support agent with the Corsair SDK. Test the match in read-only mode, then require approval for each GitHub change and Slack reply.',
		card: 'It matches Slack bug reports to GitHub issues and asks before each change.',
		apps: ['slack', 'github'],
	},
	'knowledge-base': {
		name: 'Knowledge base',
		title: 'Build a searchable knowledge base.',
		lead: 'Search synced Slack messages and GitHub issues together. Give your model the relevant passages so it can answer a question and show where the answer came from.',
		card: 'It searches Slack messages and GitHub issues together and shows its sources.',
		apps: ['slack', 'github'],
	},
	dashboards: {
		name: 'Dashboard',
		title: 'Build a GitHub issue dashboard.',
		lead: 'Render the open issue queue from your database. When a teammate closes an issue, send the change to GitHub and read the queue again.',
		card: 'It shows open issues from your database and closes them in GitHub.',
		apps: ['github'],
	},
	workflows: {
		name: 'Workflow',
		title: 'Build a workflow that announces merges.',
		lead: 'Turn a GitHub webhook into a Slack release note. A TypeScript hook checks how the pull request closed and posts a link only when someone merged it.',
		card: 'It posts in Slack when someone merges a pull request.',
		apps: ['github', 'slack'],
	},
} as const;

export type Guide = keyof typeof guides;
