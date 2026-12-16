import type { IntegrationFaqItem } from '@/lib/integration-page.types';

/** Questions people ask about the app's own MCP server, by app id. Checked 16 Dec 2026. */
export const APP_FAQS: Record<string, IntegrationFaqItem[]> = {
	slack: [
		{
			id: 'official-server',
			question: 'Does Slack have an official MCP server?',
			answer:
				"Yes. Slack runs one at `https://mcp.slack.com/mcp`. It searches Slack, reads and sends messages, and works with canvases, lists, files and to-dos. If Slack is the only app you need and your client supports it, use Slack's server. Corsair is for Slack next to your other apps, behind one link with approval modes.",
		},
		{
			id: 'official-clients',
			question: "Which AI clients can use Slack's MCP server?",
			answer:
				"Slack allows only Marketplace apps and internal apps, and each client needs its own registered Slack app. Claude has a Slack connector in its directory. Corsair's address works in any client that supports remote MCP servers with OAuth sign-in.",
		},
		{
			id: 'admin-approval',
			question: 'Does a Slack admin need to approve the MCP server?',
			answer:
				"For Slack's own server, workspace admins approve and manage the clients that connect. Corsair connects as a Slack app, so a workspace that restricts app installs needs an admin to approve it too.",
		},
		{
			id: 'private-channels',
			question: 'Can a Slack MCP server read private channels and DMs?',
			answer:
				"Yes, the ones your own Slack account can open. Slack's server asks for separate permissions for private channels, group DMs and DMs. In Corsair it needs your own Slack sign-in.",
		},
	],
	github: [
		{
			id: 'official-server',
			question: 'Does GitHub have an official MCP server?',
			answer:
				'Yes. GitHub runs a remote one at `https://api.githubcopilot.com/mcp/` and publishes the open-source github-mcp-server, which you can run with Docker. If GitHub is the only app you need and your client supports it, use that. Corsair is for GitHub next to your other apps, behind one link with approval modes.',
		},
		{
			id: 'access-token',
			question: 'Do I need a personal access token for GitHub MCP?',
			answer:
				"Not always. GitHub's remote server signs you in with OAuth in clients that support it, such as VS Code, and takes a personal access token in others. In Corsair you sign in with GitHub or paste a token once, and your agent never sees it.",
		},
		{
			id: 'read-only',
			question: 'How do I make GitHub MCP read-only?',
			answer:
				"On GitHub's remote server, use `https://api.githubcopilot.com/mcp/readonly` or send the header `X-MCP-Readonly: true`. In Corsair, put GitHub on a link in Read mode and every write is refused.",
		},
		{
			id: 'fewer-tools',
			question: 'How do I load fewer GitHub MCP tools?',
			answer:
				"GitHub's remote server loaded 46 tools by default on 16 December 2026. The header `X-MCP-Toolsets` picks groups of tools, and `X-MCP-Tools` picks single ones. Corsair gives your client at most 11 tools however many apps you connect, and your agent looks up GitHub operations when it needs them.",
		},
	],
};
