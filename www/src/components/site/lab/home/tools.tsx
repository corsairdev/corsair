'use client';
import { useEffect, useState } from 'react';
import { DOCS_URL, MCP_DOCS_URL } from '@/lib/site-links';
import { Copy } from './controls';
import './tools.css';

// Examples of structuredContent, with optional fields omitted. The operations
// value is the first line of the GitHub response from 17 Dec 2026.
const tools = [
	{
		name: 'search',
		label: 'Search connected apps',
		note: 'Look for a request across messages, mail and issues.',
		args: { query: 'Has anyone reported a duplicate charge?' },
		reply: { query: 'Has anyone reported a duplicate charge?', hits: [] },
	},
	{
		name: 'list_operations',
		label: 'Look up an action',
		note: 'Check the risk and arguments before creating a GitHub issue.',
		args: { integrations: 'github', search: 'github.api.issues.create' },
		reply: {
			operations: {
				github: 'github.api.issues.create  [write]  Create a new issue',
			},
		},
	},
	{
		name: 'run_script',
		label: 'Create an issue',
		note: 'With write access, a script can open a GitHub issue and return its title.',
		args: {
			script:
				"const issue = await corsair.github.api.issues.create({ owner: 'your-org', repo: 'support', title: 'Review duplicate charge' }); return issue.title;",
		},
		reply: { result: 'Review duplicate charge' },
	},
	{
		name: 'get_connect_link',
		label: 'Connect an account',
		note: 'Ask for a sign-in link or check if the account is already connected.',
		args: { integration: 'github' },
		reply: {
			plugin: 'github',
			connected: true,
			connect_url: null,
			expires_at: null,
		},
	},
	{
		name: 'Open-source SDK',
		label: 'Build with TypeScript',
		note: 'Use the Apache 2.0 SDK in your own app. This example uses a configured database, Hub credentials and a connected GitHub account.',
		install: 'npm install corsair @corsair-dev/github better-sqlite3',
		snippet: `import Database from 'better-sqlite3';
import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';

const corsair = createCorsair({
  plugins: [github({ authType: 'managed' })],
  database: new Database('corsair.db'),
  kek: process.env.CORSAIR_KEK!,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});

const repos = await corsair.github.api.repositories.list({});`,
	},
];
function Example({ title, code }: { title: string; code: string }) {
	return (
		<div className="as-snippet">
			<div>
				<span>{title}</span>
				<Copy label="Copy" text={code} />
			</div>
			<pre>
				<code>
					{code
						.split(
							/("[^"]*"(?=\s*:)|\b(?:import|from|const|await|return|new|true|null)\b)/g,
						)
						.map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
				</code>
			</pre>
		</div>
	);
}
export function Tools() {
	const [tool, setTool] = useState(tools[1]);
	useEffect(() => {
		function showSearch() {
			if (location.hash === '#search') setTool(tools[0]);
		}
		showSearch();
		window.addEventListener('hashchange', showSearch);
		return () => window.removeEventListener('hashchange', showSearch);
	}, []);
	return (
		<div id="search" className="as-tools">
			<div>
				<h2>Your agent looks up tools as it works.</h2>
				<div
					className="as-pick"
					role="group"
					aria-label="Explore MCP tools and SDK"
				>
					{tools.map((t) => (
						<button
							key={t.name}
							type="button"
							onClick={() => setTool(t)}
							aria-pressed={tool.name === t.name}
						>
							{t.install ? <span>{t.name}</span> : <code>{t.name}</code>}
							<span>{t.label}</span>
						</button>
					))}
				</div>
			</div>
			{tools.map((example) => (
				<div className="as-window" hidden={tool !== example} key={example.name}>
					<h3>{example.label}</h3>
					<p>{example.note}</p>
					{example.install ? (
						<>
							<Example title="Install" code={example.install} />
							<Example title="TypeScript" code={example.snippet} />
						</>
					) : (
						<>
							<Example
								title={example.name + ' · arguments'}
								code={JSON.stringify(example.args, null, 2)}
							/>
							<Example
								title="Example reply"
								code={JSON.stringify(example.reply, null, 2)}
							/>
						</>
					)}
					<a
						className="as-link"
						href={example.install ? DOCS_URL + '/quick-start' : MCP_DOCS_URL}
					>
						{example.install ? 'SDK quick start' : 'Read the MCP docs'}
					</a>
				</div>
			))}
		</div>
	);
}
