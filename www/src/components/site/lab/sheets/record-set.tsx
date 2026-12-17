/** An example of what the archive holds: plain files, and the log of how they got there. */
const FILES: { path: string; depth: number; dir?: boolean }[] = [
	{ path: 'memory/', depth: 0, dir: true },
	{ path: 'customers/acme-ltd.md', depth: 1 },
	{ path: 'people/ana-northwind.md', depth: 1 },
	{ path: 'decisions/refund-policy.md', depth: 1 },
	{ path: 'notes/', depth: 0, dir: true },
	{ path: 'finance-weekly.md', depth: 1 },
	{ path: 'todos.md', depth: 0 },
];

const LOG = [
	{
		sha: 'e41c07a',
		date: '12-16',
		msg: 'Remember: Acme Ltd is invoiced in EUR',
	},
	{
		sha: '9b2f5d1',
		date: '12-16',
		msg: 'Chased 3 unpaid invoices, told #finance',
	},
	{
		sha: '3a8e620',
		date: '12-15',
		msg: 'To do: refund Acme Ltd once approved',
	},
];

/**
 * Detail 4 on sheet A-501: the archive. Everything the agent keeps is a plain
 * file in a git repo the person owns, with the history of each change.
 */
export function RecordSet() {
	return (
		<figure className="ssr">
			<div className="ssr-head">
				<span className="ss-callout-dot">4</span>
				<span className="ssr-title">The archive, as filed</span>
				<span className="ssr-example">Example</span>
			</div>
			<div className="ssr-body">
				<ul className="ssr-tree" aria-label="Files in the repo">
					{FILES.map((f) => (
						<li key={f.path} data-depth={f.depth} data-dir={f.dir || undefined}>
							<code>{f.path}</code>
						</li>
					))}
				</ul>
				<ol className="ssr-log" aria-label="History">
					{LOG.map((l) => (
						<li key={l.sha}>
							<code className="ssr-sha">{l.sha}</code>
							<code className="ssr-date">{l.date}</code>
							<span>{l.msg}</span>
						</li>
					))}
				</ol>
			</div>
			<figcaption>git log · a repo you own</figcaption>
		</figure>
	);
}
