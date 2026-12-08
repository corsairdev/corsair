/**
 * The engineering behind it: webhooks, the index, and tools wrapped from how
 * agents actually call them. People link only on a shared email or the same
 * login/provider id (hub packages/search/src/people.mjs); plugin webhook
 * handlers upsert the cached records search reads. The Slack chain in
 * WrapArt names real catalog operations.
 */

const ROWS = [
	{
		id: 'webhooks',
		label: 'Webhooks',
		title: 'Always up to date',
		body: 'Every connected app sends Corsair a webhook the moment something changes, and the record updates with it. Your agent reads what is true now, not what was true at the last sync.',
		Art: LiveArt,
	},
	{
		id: 'index',
		label: 'Index',
		title: 'A full index over every app',
		body: 'Corsair indexes everything you connect and links the people in it. Bob in Slack, bob@acme.com in Gmail and Bob on Linear are one person, matched on the email they share, so “what did Bob send?” searches all three at once.',
		Art: IdentityArt,
	},
	{
		id: 'wrapped',
		label: 'Wrapped tools',
		title: 'Shaped by how agents call',
		body: 'Millions of tool calls go through Corsair every day, and we watch which ones agents chain together. When agents keep making the same four Slack calls to read a channel’s recent threads, we wrap them into one tool and hand that to every agent.',
		Art: WrapArt,
	},
] as const;

export function HomeEngineering() {
	return (
		<ol className="eng">
			{ROWS.map(({ id, label, title, body, Art }, i) => (
				<li key={id}>
					<div className="eng-text">
						<span className="eng-label">
							<b>{String(i + 1).padStart(2, '0')}</b> {label}
						</span>
						<h3>{title}</h3>
						<p>{body}</p>
					</div>
					<div className="eng-art" aria-hidden="true">
						<Art />
					</div>
				</li>
			))}
		</ol>
	);
}

function WrapArt() {
	const calls = [
		['slack.channels.list', 'find #launch'],
		['slack.channels.getHistory', 'recent messages'],
		['slack.channels.getReplies', 'each thread'],
		['search the threads', 'in the agent’s context'],
	];
	return (
		<div className="art-wrap">
			<div className="art-wrap-col">
				<span className="art-wrap-h">What agents kept doing</span>
				<ol>
					{calls.map(([c, why]) => (
						<li key={c}>
							<code>{c}</code>
							<span>{why}</span>
						</li>
					))}
				</ol>
			</div>
			<div className="art-wrap-arrow">→</div>
			<div className="art-wrap-col on">
				<span className="art-wrap-h">What they call now</span>
				<div className="art-wrap-one">
					<code>get recent threads in channel</code>
					<span>one call, one answer</span>
				</div>
			</div>
		</div>
	);
}

function IdentityArt() {
	const apps = [
		['Gmail', 'bob@acme.com', 'Re: launch checklist'],
		['Slack', '@bob · U04B7…', '“moving it to Thursday”'],
		['Linear', 'bob@acme.com', 'ENG-212 assigned'],
		['GitHub', '@bobkim', 'public email bob@acme.com'],
	];
	return (
		<div className="art-id">
			<div className="art-q">
				<span>›</span> what did bob send?
			</div>
			<svg
				className="art-id-lines"
				viewBox="0 0 100 100"
				preserveAspectRatio="none"
			>
				{[
					[25, 22],
					[75, 22],
					[25, 78],
					[75, 78],
				].map(([x, y]) => (
					<line key={`${x}${y}`} x1="50" y1="50" x2={x} y2={y} />
				))}
			</svg>
			<div className="art-id-grid">
				{apps.map(([app, handle, rec], i) => (
					<div key={app} className={`art-card c${i}`}>
						<b>{app}</b>
						<code>{handle}</code>
						<span>{rec}</span>
					</div>
				))}
				<div className="art-person">
					<span className="art-dot" />
					<b>Bob Kim</b>
					<code>bob@acme.com</code>
					<small>one person · 4 apps</small>
				</div>
			</div>
		</div>
	);
}

function LiveArt() {
	const ev = [
		['12:04:31', 'slack', 'message.posted', '#launch'],
		['12:04:29', 'github', 'pull_request.closed', '#412 merged'],
		['12:04:22', 'linear', 'issue.updated', 'ENG-212 → In Review'],
		['12:04:10', 'gmail', 'message.received', 'Re: launch checklist'],
		['12:03:58', 'calendar', 'event.updated', 'Launch review → Thu'],
	];
	return (
		<div className="art-live">
			<div className="art-live-head">
				<span className="art-pulse" /> webhooks → index
			</div>
			<ol>
				{ev.map(([t, app, kind, what], i) => (
					<li key={t} style={{ animationDelay: `${i * 0.12}s` }}>
						<span className="t">{t}</span>
						<span className="a">{app}</span>
						<span className="e">{kind}</span>
						<span className="w">{what}</span>
						<span className="s">indexed</span>
					</li>
				))}
			</ol>
		</div>
	);
}
