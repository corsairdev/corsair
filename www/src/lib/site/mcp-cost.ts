/**
 * What an app's own MCP server costs an agent's context, against Corsair's
 * gateway. Every number here was measured, none estimated: add an app only
 * after measuring it the same way.
 *
 * Method (2026-12-04, Claude Code, Opus 5.5): a headless `claude -p` with
 * `--strict-mcp-config --tools ""` and only that one server connected; the
 * server's cost is the first request's input tokens minus an empty session's
 * (3,077). Tool lists are what each server serves out of the box. Corsair's
 * figure is its 11-tool gateway with GitHub, Linear and Slack connected
 * (hub bench/lug-vs-mcp, preflight 2026-12-04). Harness: hub
 * bench/lug-vs-mcp/NOTES.md.
 *
 * Corsair operation counts come from the catalog (`_integration_operations`).
 */

export const MEASURED_ON = '4 December 2026';

/** A context window to show the cost against: Claude's standard 200K. */
export const CONTEXT_WINDOW = 200_000;

/** Corsair's tool list costs about the same however many apps are connected. */
export const CORSAIR = { tools: 11, tokens: 7_500 } as const;

export type MissingTool = {
	/** What you'd expect the app's MCP server to do. */
	task: string;
	/** Why it can't, in terms of the tools it does have. */
	why: string;
	/** The Corsair operation(s) that do it. */
	corsair: string;
};

export type McpServer = {
	id: string;
	name: string;
	/** The server measured. */
	server: string;
	tools: number;
	tokens: number;
	/** Operations the same app has through Corsair. */
	corsairOperations: number;
	missing: readonly MissingTool[];
};

export const MCP_SERVERS: readonly McpServer[] = [
	{
		id: 'github',
		name: 'GitHub',
		server: 'api.githubcopilot.com/mcp, default toolsets',
		tools: 46,
		tokens: 20_534,
		corsairOperations: 1_250,
		missing: [
			{
				task: 'Cut a release',
				why: 'It can list releases and read the latest one, but has no tool to create one.',
				corsair: 'github.releases.create',
			},
			{
				task: 'Re-run the CI jobs that failed',
				why: 'Out of the box it ships no GitHub Actions tools at all.',
				corsair: 'github.actions.reRunWorkflowFailedJobs',
			},
			{
				task: 'Add someone to a repo',
				why: 'It can list a repo’s collaborators, not add one.',
				corsair: 'github.repositories.addCollaborator',
			},
		],
	},
	{
		id: 'slack',
		name: 'Slack',
		server: 'mcp.slack.com/mcp',
		tools: 30,
		tokens: 34_667,
		corsairOperations: 47,
		missing: [
			{
				task: 'Fix a typo in a message it sent',
				why: 'It can send, schedule and draft messages, but not edit or delete one.',
				corsair: 'slack.messages.update, slack.messages.delete',
			},
			{
				task: 'Invite a teammate to a channel',
				why: 'It can list a channel’s members, not add one.',
				corsair: 'slack.channels.invite',
			},
			{
				task: 'Set a channel’s topic',
				why: 'No tool changes a channel’s topic or purpose.',
				corsair: 'slack.channels.setTopic',
			},
		],
	},
	{
		id: 'linear',
		name: 'Linear',
		server: 'mcp.linear.app/mcp',
		tools: 89,
		tokens: 51_996,
		corsairOperations: 18,
		missing: [],
	},
];
