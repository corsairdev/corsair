'use client';
import { useState } from 'react';
import { CopyButton } from './ticket';

// Call shape from hub cloud-runtime; names checked against list_operations on 2026-12-18.
const agent = `// list_operations
["list pull requests", "post message"]

github.api.pullRequests.list   [read]
slack.api.messages.post        [write]

// run_script
const prs = await corsair.github.api.pullRequests
  .list({ owner: 'acme', repo: 'web' });

return corsair.slack.api.messages.post({
  channel: 'C123',
  text: prs.map((pr) => pr.title).join('\\n'),
});`;
// docs/introduction.mdx
const sdk = `import { createCorsair } from 'corsair';
import { github } from '@corsair-dev/github';

export const corsair = createCorsair({
  plugins: [github()],
  database: db,
  kek: process.env.CORSAIR_KEK!,
  hub: {
    projectApiKey: process.env.CORSAIR_API_KEY!,
    signingSecret: process.env.CORSAIR_SIGNING_SECRET!,
  },
});

await corsair.github.api.issues
  .create({ owner: 'acme', repo: 'app', title: 'Bug' });`;
const views = [
	{ name: 'What your agent runs', code: agent },
	{ name: 'SDK quick start', code: sdk },
];

// Comments, strings and risk tags. Enough for two fixed snippets, not a highlighter.
const parts = /(\/\/.*|'[^']*'|"[^"]*"|\[(?:read|write)\])/g;
function Line({ text }: { text: string }) {
	return text.split(parts).map((part, i) =>
		i % 2 ? (
			<span key={i} data-kind={part[0] === '/' ? 'note' : 'value'}>
				{part}
			</span>
		) : (
			part
		),
	);
}

export function Code() {
	const [view, setView] = useState(views[0]);
	return (
		<div className="ho-code">
			<div className="ho-code-bar">
				<div role="group" aria-label="Code example">
					{views.map((v) => (
						<button
							key={v.name}
							type="button"
							aria-pressed={v === view}
							onClick={() => setView(v)}
						>
							{v.name}
						</button>
					))}
				</div>
				<CopyButton
					key={view.name}
					text={view.code}
					label="Copy"
					className="ho-code-copy"
				/>
			</div>
			<pre tabIndex={0} role="region" aria-label={view.name}>
				<code>
					<Line text={view.code} />
				</code>
			</pre>
		</div>
	);
}
