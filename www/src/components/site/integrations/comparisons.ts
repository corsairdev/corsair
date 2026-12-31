const google =
	'https://developers.google.com/workspace/guides/mcp-server-tools';

// Count named tools across available groups. Stripe documents the underlying
// methods reachable by its general tools, which is a closer comparison.
export const comparisons = [
	[
		'github',
		'97 tools',
		'All local toolsets',
		'https://github.com/github/github-mcp-server/blob/f93e28a5369e3519df8a5edbad0cb7e1df10a76b/README.md',
	],
	[
		'stripe',
		'152 API methods',
		'Supported methods',
		'https://docs.stripe.com/mcp#apis',
	],
	[
		'sentry',
		'86 tools',
		'All skills',
		'https://github.com/getsentry/sentry-mcp/tree/a302b4b25ae36789bd127dcd035a53851ad2cf2f/packages/mcp-core/src',
	],
	[
		'supabase',
		'41 tools',
		'All documented groups',
		'https://supabase.com/docs/guides/ai-tools/mcp#available-tools',
	],
	['googlechat', '14 tools', 'Chat v1', google],
	['googledocs', '2 tools', 'Docs v1', google],
	['googleslides', '4 tools', 'Slides v1', google],
	['googlesheets', '9 tools', 'Sheets v1', google],
];
