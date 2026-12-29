type FollowUp = [heading: string, test: string, label: string, url: string];

const actions = new Map<string, FollowUp>([
	[
		'gmail-mcp',
		[
			'Check a real mailbox',
			'Choose the mailbox you expect, then ask for the subject of one known message. Compare it in Gmail before allowing any changes.',
			'Try a read-only Gmail task',
			'/integrations/gmail',
		],
	],
	[
		'gmail-mcp-server-ai-agents',
		[
			'Test consent end to end',
			'Connect a test mailbox, read one known thread and revoke the connection. Repeat in a new chat. If a fresh read still succeeds, check the account and server you authorized.',
			'Connect Gmail to Claude',
			'/integrations/gmail/claude',
		],
	],
	[
		'capacity-planning-ai-agent-google-calendar-sheets',
		[
			'How many hours are actually free?',
			'In a 40-hour week, two meetings of three hours each overlap by one hour. Together they occupy five hours. Subtract eight hours of leave and 20 hours of planned work outside those meetings. Seven hours remain.',
			'Check the calendar totals',
			'/integrations/googlecalendar',
		],
	],
	[
		'google-calendar-sheets-api-capacity-planning-ai-agent',
		[
			'Rehearse with two rows',
			'In a test sheet, put a teammate ID and planned hours in A2:B3. Include two rows for the same person. Sum their workload once, merge overlapping calendar events in one time zone and compare the remaining hours with a manual count.',
			'Set up Google Sheets',
			'/integrations/googlesheets',
		],
	],
	[
		'microsoft-teams-ticketing-system',
		[
			'Run the same test in each tool',
			'Start with a fictional request, assign it to a second person and check whether the original conversation shows the owner and resolution. Compare results using the plan your team would buy.',
			'Explore Teams operations',
			'/integrations/teams',
		],
	],
	[
		'microsoft-teams-help-desk-software',
		[
			'Test a confidential handoff',
			'Use a fictional HR question. Route it to a private queue. Check as a regular channel member that the body, attachments and notification previews stay private.',
			'Review account access',
			'/security',
		],
	],
	[
		'building-ai-agent-integrations-typescript',
		[
			'Test two different failures',
			'First omit a required field and run the type checker. Then send a valid read from a test account without repository access. Keep input errors separate from permission failures.',
			'Run the TypeScript support example',
			'/use-cases/agents',
		],
	],
	[
		'mcp-authentication-token-expiring',
		[
			'Check the endpoint before reconnecting',
			'If no tools appear, confirm the server address in the client. If a working session stops, sign in again. If only one app fails, check its account and whether consent was revoked. A direct browser visit to an MCP endpoint is not a sign-in test.',
			'Check your client setup',
			'/connect',
		],
	],
	[
		'best-claude-connectors',
		[
			'Reproduce the count',
			'Record your Claude plan, connected account, permissions and date. List the available actions in a fresh chat and compare the read and write tools separately. A directory count can differ from your account.',
			'Inspect Slack in Claude',
			'/integrations/slack/claude',
		],
	],
]);
export function articleAction(slug: string): FollowUp {
	const selected = actions.get(slug);
	if (selected) return selected;
	if (/webhook|workflow|automation/.test(slug))
		return [
			'Check a retry',
			'Send the same test event twice. Compare delivery IDs and count the resulting messages before enabling the workflow.',
			'Test a GitHub workflow',
			'/use-cases/workflows',
		];
	if (/oauth|token|auth|security|permission/.test(slug))
		return [
			'Check the boundary',
			'Use two test accounts with different permissions. Verify that the second account cannot retrieve a private record from the first.',
			'Review access controls',
			'/security',
		];
	if (/\bvs\b|best-|alternatives|compar/.test(slug))
		return [
			'Compare the same task',
			'Use the same sample record, approval rule and monthly volume on both sides. Confirm which plan includes each feature.',
			'Compare services',
			'/compare',
		];
	if (/typescript|developer|sdk|build-|building-|implement/.test(slug))
		return [
			'Run a small test',
			'Start in a test repository. Verify a read, then decline a proposed write and confirm the record stayed unchanged.',
			'Build a support agent',
			'/use-cases/agents',
		];
	return [
		'Try a first read',
		'Choose an account and ask for one record you can verify in the original app. Check which account answered before allowing a change.',
		'Choose an integration',
		'/integrations',
	];
}
