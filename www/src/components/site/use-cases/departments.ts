export const departments = [
	{
		name: 'Sales',
		slug: 'sales',
		skills: ['meeting-prep', 'inbox-to-crm', 'lead-list'],
		summary: 'Prepare for a deal review or follow up on a pilot.',
		preview:
			'HubSpot lists Friday as the expected close. The buyer still needs an audit log export before signing.',
		jobs: ['sales-call-prep-hubspot', 'draft-gmail-replies-with-claude'],
		examples: [
			[
				'hubspot',
				'Prepare for a deal review',
				'Compare the deal stage with buyer emails.',
			],
			[
				'gmail',
				'Follow up on a pilot',
				'Draft a note about the next decision.',
			],
		],
	},
	{
		name: 'Go-to-market',
		slug: 'go-to-market',
		skills: [
			'competitor-watch',
			'weekly-traffic-report',
			'daily-signups-report',
		],
		summary: 'Plan a launch and coordinate distribution.',
		preview:
			'Announce saved views to Team admins. Leave out sharing until PRJ-81 ships.',
		jobs: [],
		examples: [
			[
				'notion',
				'Plan a product launch',
				'Check launch copy against shipped work.',
			],
			[
				'slack',
				'Coordinate distribution',
				'Find missing posts and channel owners.',
			],
		],
	},
	{
		name: 'Engineering',
		slug: 'engineering',
		skills: ['release-notes', 'bug-triage', 'team-standup'],
		summary: 'Check release blockers and triage bugs.',
		preview:
			'Mira asked for a test on #322, and nobody has confirmed it. The migration in #318 is merged.',
		jobs: ['github-issues-to-linear', 'github-pull-request-digest-slack'],
		examples: [
			[
				'github',
				'Check release blockers',
				'Find reviews holding up a release.',
			],
			[
				'linear',
				'Triage bug reports',
				'Check for an existing ticket before filing.',
			],
		],
	},
	{
		name: 'Customer success',
		slug: 'customer-success',
		skills: ['churn-watch', 'meeting-follow-ups'],
		summary: 'Handle escalations and flag onboarding risks.',
		preview:
			'Smaller imports now work for Northpine. Check the date support promised before you repeat it.',
		jobs: ['slack-thread-to-linear-issue', 'summarize-slack-channels'],
		examples: [
			[
				'slack',
				'Answer an escalation',
				'Check the fix before promising a date.',
			],
			[
				'linear',
				'Review onboarding risks',
				'Find open issues before a kickoff call.',
			],
		],
	},
] as const;
export type Department = (typeof departments)[number];
export const exampleIds = ['prompt', 'follow-up'];
