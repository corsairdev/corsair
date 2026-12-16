'use client';

import { useState } from 'react';

// The agent's memory as it really lives: markdown files in the person's repo
// (hub packages/gitfs layout: a space per link, with memory/, people/, log/ …),
// and the commit the hero conversation left behind.

type Line = { t: string; add?: boolean };

const FILES: Record<string, { lines: Line[] }> = {
	'work/memory/acme-billing.md': {
		lines: [
			{ t: '---' },
			{ t: 'about: people/companies/acme.md' },
			{ t: 'updated: 2026-12-16' },
			{ t: '---' },
			{ t: '' },
			{ t: 'Acme pays by wire, about ten days after the due date.' },
			{
				t: 'Send reminders to billing@acme.example, not to the CEO.',
				add: true,
			},
			{ t: 'Paid INV-0042 twice on 12-16. Refund of $1,200.00', add: true },
			{ t: 'approved by you in chat.', add: true },
		],
	},
	'work/log/2026-12-16.md': {
		lines: [
			{ t: '# 16 December', add: true },
			{ t: '', add: true },
			{ t: '14:02  stripe invoices.list       ran', add: true },
			{ t: '14:02  gmail messages.send        ran ×3', add: true },
			{ t: '14:03  stripe charges.list        ran', add: true },
			{ t: '14:03  slack messages.post        ran', add: true },
			{ t: '14:05  stripe refunds.create      approved, ran', add: true },
		],
	},
};

type Node = {
	name: string;
	depth: number;
	dir?: boolean;
	path?: string;
	mark?: 'A' | 'M';
};

const TREE: Node[] = [
	{ name: 'permissions.yaml', depth: 0 },
	{ name: 'skills/', depth: 0, dir: true },
	{ name: 'work/', depth: 0, dir: true },
	{ name: 'automations/', depth: 1, dir: true },
	{ name: 'log/', depth: 1, dir: true },
	{
		name: '2026-12-16.md',
		depth: 2,
		path: 'work/log/2026-12-16.md',
		mark: 'A',
	},
	{ name: 'memory/', depth: 1, dir: true },
	{
		name: 'acme-billing.md',
		depth: 2,
		path: 'work/memory/acme-billing.md',
		mark: 'M',
	},
	{ name: 'notes/', depth: 1, dir: true },
	{ name: 'people/', depth: 1, dir: true },
	{ name: 'personal/', depth: 0, dir: true },
];

export function Memory() {
	const [open, setOpen] = useState('work/memory/acme-billing.md');
	const file = FILES[open] ?? { lines: [] };

	return (
		<div className="cc-repo">
			<div className="cc-commit">
				<span className="cc-tab">Repo</span>
				<code className="cc-commit-sha">a41f9c2</code>
				<span className="cc-commit-msg">
					Remember how Acme pays; log today’s calls
				</span>
				<span className="cc-commit-meta">
					<span>Claude</span>
					<span>2 files</span>
					<span>14:05</span>
				</span>
			</div>
			<div className="cc-repo-body">
				<ul className="cc-tree" aria-label="Files in your repo">
					<li className="cc-tree-root">you/</li>
					{TREE.map((n) => (
						<li
							key={`${n.depth}-${n.name}`}
							style={{ paddingLeft: 16 + n.depth * 16 }}
							data-dir={n.dir}
						>
							{n.path ? (
								<button
									type="button"
									onClick={() => setOpen(n.path as string)}
									aria-current={open === n.path}
								>
									<span>{n.name}</span>
									<b data-mark={n.mark}>{n.mark}</b>
								</button>
							) : (
								<span>{n.name}</span>
							)}
						</li>
					))}
				</ul>
				<div className="cc-file">
					<div className="cc-file-path">
						<code>{open}</code>
						<span>{open.includes('memory') ? 'Changed' : 'New file'}</span>
					</div>
					<ol className="cc-file-lines">
						{file.lines.map((l, i) => (
							<li key={i} data-add={l.add}>
								<code>{l.t || ' '}</code>
							</li>
						))}
					</ol>
				</div>
			</div>
		</div>
	);
}
