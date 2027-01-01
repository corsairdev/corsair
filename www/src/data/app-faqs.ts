import type { IntegrationFaqItem } from '@/lib/integration-page.types';

/** Questions people ask about the app's MCP server, by app id. Slack and GitHub checked 16 Dec 2026; Apollo and LinkedIn 22 Dec 2026; Splitwise 15 Dec 2026; Linear, Gmail, Outlook, Google Sheets, QuickBooks and Squarespace 28 Dec 2026; Openverse 30 Dec 2026; fal 1 Jan 2027. */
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
	linear: [
		{
			id: 'official-server',
			question: 'Does Linear have an official MCP server?',
			answer:
				'Yes. Linear runs one at `https://mcp.linear.app/mcp`. It finds, creates and updates issues, projects and comments, and you sign in with Linear or send an API key. If Linear is the only app you need, use it. Corsair is for Linear next to your other apps, behind one link with approval modes.',
		},
		{
			id: 'create-issues',
			question: 'Can Claude create Linear issues?',
			answer:
				'Yes. Connect Linear, then ask in plain words, for example: create an issue in the Platform team for the login bug and assign it to Maria. Claude can also change the status, comment and archive. With Slack or GitHub on the same link, it can turn a Slack thread or a GitHub issue into a Linear issue.',
		},
		{
			id: 'read-only',
			question: 'How do I make Linear MCP read-only?',
			answer:
				"On Linear's server, choose read-only access when you sign in, or use the address `https://mcp.linear.app/mcp/readonly`. In Corsair, put Linear on a link in Read mode and every write is refused.",
		},
		{
			id: 'internal-server-error',
			question: 'Why does Linear MCP show an internal server error?',
			answer:
				"For Linear's own server, Linear says to clear the saved sign-in with `rm -rf ~/.mcp-auth` and connect again. This also signs you out of other servers that you added through mcp-remote. Check the address too: the old one that ends in `/sse` is gone, so use `https://mcp.linear.app/mcp`.",
		},
	],
	gmail: [
		{
			id: 'official-server',
			question: 'Does Gmail have an official MCP server?',
			answer:
				"Yes. Google runs one at `https://gmailmcp.googleapis.com/mcp/v1`, and Claude's Gmail connector uses it. In other clients you first make a Google Cloud project and an OAuth client, and Google has a quick setup for personal use. Corsair is for Gmail next to your other apps, in any client, behind one link with approval modes.",
		},
		{
			id: 'send-email',
			question: 'Can a Gmail MCP server send email, or only write drafts?',
			answer:
				"Both. Google's server can draft, send, reply and forward. Through Corsair your agent can draft, send and reply too. To check every email first, ask for a draft and send it yourself from Gmail, or put Gmail on a link in Strict mode.",
		},
		{
			id: 'safe',
			question: 'Is it safe to connect Gmail to an AI agent?',
			answer:
				'The main risk is an email with hidden instructions for your agent. Google advises you to use only tools you trust, to be careful with email from unknown senders and to check what the agent does. In Corsair, Read mode lets your agent read Gmail and refuses every change, and your agent never sees your Google token.',
		},
		{
			id: 'hourly-sign-in',
			question: 'Why does Gmail MCP ask me to sign in again every hour?',
			answer:
				"With Google's own server, this means that your client has no refresh token. Google says to ask for offline access with `access_type=offline`, or to remove the app from your Google Account and sign in again. In Corsair you sign in to Gmail once, and Corsair renews the access.",
		},
	],
	outlook: [
		{
			id: 'official-server',
			question: 'Is there an official Outlook MCP server?',
			answer:
				"Yes, for companies. Microsoft's Work IQ MCP server reads and changes Microsoft 365 data, with Outlook mail and calendar in it. You sign in with Microsoft Entra ID, and your Microsoft 365 admin controls who gets it. Microsoft also has an older preview server only for mail, and says not to use it in new projects. Corsair works with work and personal accounts, next to your other apps.",
		},
		{
			id: 'claude-outlook',
			question: 'Can Claude read my Outlook email?',
			answer:
				"Yes, in two ways. Claude's Microsoft 365 connector searches and reads Outlook, and it can send email if writing is turned on. It takes one Microsoft account at a time and can't send attachments. With Corsair, Claude can use up to five Outlook accounts and send attachments, and ChatGPT and Cursor get the same accounts.",
		},
		{
			id: 'admin-approval',
			question: 'Why does Outlook say "Need admin approval"?',
			answer:
				"Your company lets people connect only apps that an admin has approved. A Microsoft 365 admin can approve Corsair once for everyone in the company. A personal outlook.com account doesn't need it.",
		},
		{
			id: 'calendar',
			question: 'Does the Outlook MCP server include the calendar?',
			answer:
				'Yes. In Corsair, Outlook covers mail, folders, contacts and calendars. Your agent can create, change and move meetings. With a work or school account, it can also see when people are free and suggest a time. Microsoft does not offer that for personal accounts.',
		},
	],
	googlesheets: [
		{
			id: 'official-server',
			question: 'Does Google have an official Google Sheets MCP server?',
			answer:
				'Yes, at `https://sheetsmcp.googleapis.com/mcp/v1`. It reads and writes values and formulas, inserts rows and columns, and copies tabs. You first make a Google Cloud project and an OAuth client. With Corsair you need no project: you sign in with Google.',
		},
		{
			id: 'claude-code',
			question: 'Can I use a Google Sheets MCP server with Claude Code?',
			answer:
				"Yes. Run `claude mcp add --transport http corsair https://mcp.corsair.dev/mcp`, then `/mcp` to sign in, and connect Google Sheets. With Google's own server, you also give Claude Code the client ID and secret from your Google Cloud project.",
		},
		{
			id: 'formulas-and-format',
			question:
				'Can an AI agent write formulas and format cells in Google Sheets?',
			answer:
				"Yes. Through Corsair your agent can write values and formulas, add tabs, and set colors, borders, number formats, dropdowns, filters and frozen rows. It asks you first in Strict mode. Merging cells isn't possible.",
		},
		{
			id: 'google-docs',
			question: 'Is there an MCP server for Google Docs too?',
			answer:
				'Yes. In Corsair, Google Docs, Drive, Calendar and Gmail are separate apps on the same link. Your agent can read a budget in Sheets, write the summary in Docs and send it with Gmail in one chat.',
		},
	],
	quickbooks: [
		{
			id: 'official-server',
			question: 'Does QuickBooks have an official MCP server?',
			answer:
				"Yes. Intuit publishes one on GitHub for developers. It runs on your own computer and needs an app and keys from Intuit's developer site. Intuit also has a connector for Claude and a plugin for ChatGPT, and says that the ChatGPT one is for customers in the US. With Corsair you need no keys: you sign in to QuickBooks, and it works in any client next to your other apps.",
		},
		{
			id: 'invoices',
			question: 'Can Claude or ChatGPT create QuickBooks invoices?',
			answer:
				'Yes. Through Corsair your agent can create and change invoices, estimates, bills and customers, get an invoice as a PDF and email it to the customer. In Cautious mode it asks you before it sends one.',
		},
		{
			id: 'reports',
			question: 'Which QuickBooks reports can an AI agent read?',
			answer:
				'Profit and loss, balance sheet, cash flow, general ledger, trial balance, unpaid invoices and bills by age, sales by customer and product, and tax summary. Ask in plain words, for example: who owes me money, and for how long?',
		},
	],
	squarespace: [
		{
			id: 'official-server',
			question: 'Does Squarespace have an official MCP server?',
			answer:
				'Yes. Squarespace runs one at `https://mcp.squarespace.com/mcp`. Sign in as an Administrator or Store Manager. In Claude and ChatGPT it adds and updates contacts and products, and looks up orders. In other clients it only searches for domains. If you need only Squarespace in Claude or ChatGPT, use it. Corsair is for Squarespace next to your other apps, in any client, behind one link with approval modes.',
		},
		{
			id: 'edit-website',
			question: 'Can Claude edit my Squarespace website?',
			answer:
				"It can change your store: products, prices, stock, discounts and product images. It can't edit the text on your pages, change the layout or publish a blog post, because Squarespace's APIs don't cover them.",
		},
		{
			id: 'read-only',
			question:
				'Can I give an AI agent read-only access to my Squarespace store?',
			answer:
				"Yes, in two places. When you make the API key, choose Read Only for each API. In Corsair, put Squarespace on a link in Read mode, and every change is refused. Squarespace doesn't let you change the permissions of a key later, so make a new key if your agent needs more.",
		},
	],
	googlecalendar: [
		{
			id: 'official-server',
			question: 'Does Google Calendar have an official MCP server?',
			answer:
				'Yes. Google runs one at `https://calendarmcp.googleapis.com/mcp/v1`. It lists your calendars, suggests times, answers invitations, and creates, changes and deletes events. You first make a Google Cloud project and an OAuth client. With Corsair you need no project: you sign in with Google, and your other apps are on the same link.',
		},
		{
			id: 'can-and-cannot',
			question: "What can a Google Calendar MCP server do, and what can't it?",
			answer:
				"Through Corsair your agent can read events, see when you are busy, and create, change and delete events with guests, reminders and repeats. It can't list your calendars, so name the calendar if it isn't your main one. Google's own server can list them.",
		},
		{
			id: 'add-events',
			question: 'Can Claude add events to my Google Calendar?',
			answer:
				'Yes. Connect Google Calendar, then ask in plain words, for example: add a 30-minute call with maria@example.com on Thursday at 3 pm. To check each event first, put Google Calendar on a link in Strict mode.',
		},
	],
	googledrive: [
		{
			id: 'official-server',
			question: 'Does Google Drive have an official MCP server?',
			answer:
				'Yes. Google runs one at `https://drivemcp.googleapis.com/mcp/v1`. It searches, reads, creates, copies and shares files, moves them to the trash, and replies to comments. You first make a Google Cloud project and an OAuth client. With Corsair you need no project: you sign in with Google, and your other apps are on the same link.',
		},
		{
			id: 'edit-files',
			question: 'Can Claude edit files in Google Drive?',
			answer:
				'Yes. Through Corsair your agent can make a Google Doc or Sheet, rename, move, copy and share files, and replace what a file contains. Replacing writes over the whole file. To change one paragraph or one cell, connect Google Docs or Google Sheets on the same link.',
		},
		{
			id: 'delete-files',
			question: 'Can an AI agent delete my Google Drive files?',
			answer:
				"With Google's own server it can only move a file to the trash. Through Corsair it can also delete a file for good. Put Google Drive on a link in Cautious mode and it asks you first, or in Read mode and every change is refused.",
		},
	],
	jira: [
		{
			id: 'official-server',
			question: 'Does Jira have an official MCP server?',
			answer:
				"Yes. Atlassian runs one at `https://mcp.atlassian.com/v2/mcp` for Jira, Confluence, Bitbucket and its other apps. Your organization's admin decides what it may do, and deleting Jira issues is off until an admin turns it on. If you need only Atlassian's apps, use it. Corsair is for Jira next to your other apps, behind one link with approval modes.",
		},
		{
			id: 'create-issues',
			question: 'Can Claude create and update Jira issues?',
			answer:
				'Yes. Connect Jira, then ask in plain words, for example: create a bug in the WEB project for the broken login button and assign it to Maria. Claude can also comment, change the status, link issues, plan a sprint and search with JQL. It fills in the standard fields, not your custom ones.',
		},
		{
			id: 'old-address',
			question: 'What happens to the old Atlassian MCP server address?',
			answer:
				'Addresses with `/v1/` in them switch to the new version on 1 March 2027. Atlassian says to change the address to `https://mcp.atlassian.com/v2/mcp` and sign in again. If your client cannot connect after the change, clear its saved sign-in.',
		},
	],
	stripe: [
		{
			id: 'official-server',
			question: 'Does Stripe have an official MCP server?',
			answer:
				'Yes, at `https://mcp.stripe.com`. It reads and changes data in your Stripe account, searches the Stripe docs, and waits for a person before a refund. You sign in with your Stripe account or use an agent API key. If you need only Stripe, use it. Corsair is for Stripe next to your other apps, behind one link with approval modes.',
		},
		{
			id: 'api-key',
			question: 'Which API key does the Stripe MCP server accept?',
			answer:
				"From 11 January 2027, Stripe's own server accepts a sign-in or an agent API key. Other keys, also ones with limited access, get a `401` error. Corsair calls Stripe's API and not that server, so there you still paste an API key. Give it only the permissions your agent needs; such a key starts with `rk_`.",
		},
		{
			id: 'refunds',
			question: 'Can an AI agent refund a payment or cancel a subscription?',
			answer:
				'Yes. Through Corsair your agent can do both, and it can also send invoices and make payouts. Put Stripe on a link in Cautious mode and it asks you before each of these. In Read mode it can only look.',
		},
	],
	openverse: [
		{
			id: 'commercial-use',
			question: 'Can I use Openverse music and images in commercial work?',
			answer:
				"Often, but check each work. Openverse finds openly licensed images, music and sounds on other sites, and each work has its own license. Your agent can search only for works that allow commercial use and changes, and each result shows the license and a credit line to copy. For a video, look at the license twice: Creative Commons counts music under a video as a new version of the track. A license marked ND doesn't allow that, and one marked SA asks you to share the video under the same license. Openverse doesn't verify licenses, so open the work's own page before you publish.",
		},
	],
	fal: [
		{
			id: 'models',
			question: 'Which fal models can I use without a fal account?',
			answer:
				'For images: Nano Banana 3 and 2, GPT Image 2.6, Flux 3.1, Flux 3 Klein, Muse Image 2, Seedream 5.5, Qwen Image 3.5 and Ideogram 4.6, plus background removal and upscaling. For video: Kling 4 and the 4.5 preview, Muse Video 2, Gemini Omni Flash, Veo 3.1, Seedance 2.6 Flash, Hailuo H3 Max Turbo and HappyWan. For sound: MAI Voice 2.1, Lyria 4, MiniMax Music 3 and Stable Audio 3. Every other fal model works with your own fal API key.',
		},
		{
			id: 'image-video-cost',
			question: 'How much does an image or a video cost?',
			answer:
				"One Corsair credit for every $0.001 fal charges. Most images cost about 10 to 80 credits at standard size. A 5-second video costs about 125 credits with Hailuo at 480p, 410 with Gemini Omni Flash at 720p and 785 with Kling 4 at 720p. Your agent can look up the price before it runs a model. A run that could cost more than 20 cents doesn't start until the agent sets a higher limit, up to $2. A run that fal doesn't charge for, which covers most failures, costs nothing. A video you stop after it has started is still charged if fal charges for it.",
		},
		{
			id: 'own-photo',
			question: 'Can I start from my own photo?',
			answer:
				'Yes. Give your agent the photo or a link to it. It can edit the photo, remove the background, or use it as the first frame of a video.',
		},
		{
			id: 'keep-results',
			question: 'How long does fal keep what I make?',
			answer:
				'At least 7 days. Each result is a link on fal that anyone with the link can open, so download the ones you want to keep.',
		},
	],
};
