import type { IntegrationFaqItem } from '@/lib/integration-page.types';

/** Questions people ask about the app's MCP server, by app id. Slack and GitHub checked 16 Dec 2026; Apollo and LinkedIn 22 Dec 2026; Splitwise 15 Dec 2026. */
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
	apollo: [
		{
			id: 'find-work-emails',
			question: 'Can Claude find work emails with Apollo?',
			answer:
				"Yes. With Apollo connected in Corsair, Claude can search people and companies in Apollo's data and enrich a person by name, email, LinkedIn URL or Apollo id. It runs on Corsair's account, so you need no Apollo account, and each call uses Corsair credits.",
		},
		{
			id: 'corsair-people',
			question: 'What is the difference between Apollo and Corsair People?',
			answer:
				"Both run on Corsair's account and work in Claude, ChatGPT and other MCP clients through the same link. Apollo searches people and companies by filters and also has job postings and company news. Corsair People starts from LinkedIn: from a company page it lists who works there, filtered by job level, job function and country, and from a person's profile URL it finds their work email. It costs 2 credits for each person or email it finds, and a miss is free.",
		},
		{
			id: 'free-alternative',
			question: 'Is there a free Apollo alternative in Claude?',
			answer:
				"Corsair's Free plan has 1,000 credits a month. Corsair People costs 2 credits per person or email found, so that is up to 500 lookups that find someone, or about 250 people with work emails, since listing a person and finding their email are two lookups. It does not find everyone's email, and it has no phone numbers or email sequences.",
		},
	],
	linkedin: [
		{
			id: 'other-profiles',
			question:
				"Can a LinkedIn MCP server look up other people's profiles or emails?",
			answer:
				"Not through LinkedIn's own sign-in. With LinkedIn connected in Corsair, your agent can read your own profile and publish posts as you. To look someone up, add Corsair People to the same link: give it a person's LinkedIn profile URL and it returns their profile or work email, for 2 credits when it finds one. A miss is free.",
		},
		{
			id: 'company-employees',
			question: 'Can Claude list who works at a company on LinkedIn?',
			answer:
				"Yes, with Corsair People. Give it the company's LinkedIn page and it lists the people who work there, filtered by job level, job function and country, for 2 credits per person. Check the page URL if a list comes back empty: a wrong URL returns no people and no error.",
		},
		{
			id: 'post-from-claude',
			question: 'Can I post to LinkedIn from Claude or ChatGPT?',
			answer:
				'Yes. Connect LinkedIn in Corsair, add Corsair to your client and ask in plain words. Your agent can publish text, article and image posts as you. Put LinkedIn on a link in Strict mode and every post waits for your approval.',
		},
	],
	splitwise: [
		{
			id: 'claude-connector',
			question: 'Is there a Splitwise connector for Claude?',
			answer:
				"Corsair works as one. Connect Splitwise in Corsair, then add Corsair's address to Claude as a custom connector. Claude can then read your groups, friends, balances and expenses, and add or change expenses. The same link works in ChatGPT, Cursor and Codex.",
		},
		{
			id: 'add-expenses',
			question: 'Can Claude add an expense to Splitwise without asking me?',
			answer:
				"It depends on your link's mode. In Cautious mode, adding, changing or deleting an expense waits for your approval. In Open mode it runs at once, and a new account's first link starts in Open, so set the mode in Corsair first. The other people in the split see the expense, as they would if you added it in Splitwise.",
		},
		{
			id: 'settle-up',
			question: 'Can Claude settle up or send money through Splitwise?',
			answer:
				'It cannot send money. Claude can show who owes whom and the simplified debts in a group, and you pay each other the way you do now.',
		},
		{
			id: 'official-server',
			question: 'Does Splitwise have an official MCP server?',
			answer:
				'We found none on 15 December 2026, only servers made by other people.',
		},
	],
};
