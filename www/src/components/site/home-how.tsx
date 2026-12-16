'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import { CURSOR_INSTALL_URL, MCP_URL } from '@/lib/site-links';

/**
 * How it works: one URL, every client. The stage slides through where each
 * client takes an MCP server URL, drawn as that client's own window. Every
 * window is laid out on one 640×400 canvas with its URL slot at the same
 * spot (x 150, y 218), and the URL itself is a single element over all of
 * them, so it holds still while the window behind it changes. The canvas
 * scales to fit its column.
 */

const URL = 'https://ada.lug.dev/work';
const EVERY_MS = 3400;
const W = 640;

const SCENES: readonly {
	id: string;
	client: string;
	tone: 'light' | 'dark';
	Art: () => ReactNode;
}[] = [
	{ id: 'claude', tone: 'light', client: 'Claude', Art: ClaudeWeb },
	{ id: 'claude-code', tone: 'dark', client: 'Claude Code', Art: ClaudeCode },
	{ id: 'chatgpt', tone: 'light', client: 'ChatGPT', Art: ChatGPTWeb },
	{ id: 'cursor', tone: 'dark', client: 'Cursor', Art: CursorApp },
	{ id: 'opencode', tone: 'dark', client: 'OpenCode', Art: OpenCode },
];

export function HomeHow() {
	const [at, setAt] = useState(0);
	const [prev, setPrev] = useState(-1);
	const [paused, setPaused] = useState(false);
	const [scale, setScale] = useState(1);
	const box = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;
		const t = setInterval(() => {
			if (document.hidden) return;
			setAt((a) => {
				setPrev(a);
				return (a + 1) % SCENES.length;
			});
		}, EVERY_MS);
		return () => clearInterval(t);
	}, [paused]);

	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / W));
		ro.observe(el);
		return () => ro.disconnect();
	}, []);

	return (
		<div className="ow">
			<div className="ow-copy">
				<p className="hs-sign">SET UP</p>
				<h2>One URL, any agent</h2>
				<p className="ow-lede">
					Paste it into Claude, ChatGPT, Cursor, Codex or any agent that takes
					MCP. It already knows how to use it.
				</p>
				<Install />
			</div>

			<div
				className="ow-side"
				onMouseEnter={() => setPaused(true)}
				onMouseLeave={() => setPaused(false)}
				onFocus={() => setPaused(true)}
				onBlur={() => setPaused(false)}
			>
				<div className="mk-box" ref={box}>
					<div
						className="mk-canvas"
						data-tone={SCENES[at].tone}
						style={{ transform: `scale(${scale})` }}
						aria-hidden="true"
					>
						{SCENES.map(({ id, Art }, i) => (
							<div
								key={id}
								className={`mk-slide${i === at ? ' on' : i === prev ? ' off' : ''}`}
							>
								<Art />
							</div>
						))}
						{/* the one constant: the same URL, in the same place, over every window */}
						<div className="mk-url">
							{URL}
							<i className="mk-caret" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

/**
 * The hosted address and the quickest ways in. Claude has no install link, so
 * its button copies the address and opens Claude's connector settings, where
 * it is pasted into "Add custom connector".
 */
function Install() {
	const [copied, setCopied] = useState<'url' | 'claude' | null>(null);
	useEffect(() => {
		if (!copied) return;
		const t = setTimeout(() => setCopied(null), 2400);
		return () => clearTimeout(t);
	}, [copied]);
	const copy = async (what: 'url' | 'claude') => {
		try {
			await navigator.clipboard.writeText(MCP_URL);
			setCopied(what);
		} catch {
			setCopied(null);
		}
	};
	return (
		<div className="ow-install">
			<div className="ow-url">
				<code translate="no">{MCP_URL}</code>
				<button
					type="button"
					className="btn outline ow-copy-btn"
					onClick={() => copy('url')}
				>
					{copied === 'url' ? 'Copied' : 'Copy URL'}
				</button>
			</div>
			<div className="ow-adds">
				<a
					className="btn outline"
					href="https://claude.ai/settings/connectors"
					target="_blank"
					rel="noopener noreferrer"
					onClick={() => void copy('claude')}
				>
					<img src="/clients/claude.svg" alt="" width={16} height={16} />
					Add to Claude
				</a>
				<a
					className="btn outline"
					href={CURSOR_INSTALL_URL}
					target="_blank"
					rel="noopener noreferrer"
				>
					<img
						src="https://hub.corsair.dev/icon/cursor.com"
						alt=""
						width={16}
						height={16}
					/>
					Add to Cursor
				</a>
				<a className="ow-more" href="/connect">
					Every other client →
				</a>
			</div>
			<p className="ow-note" aria-live="polite">
				{copied === 'claude'
					? 'Copied. In Claude, choose Add custom connector and paste it.'
					: 'The first time, it opens Corsair so you can sign in and pick which of your URLs it uses.'}
			</p>
		</div>
	);
}

/* ---- windows ---- */

function Lights() {
	return (
		<span className="mk-lights">
			<i />
			<i />
			<i />
		</span>
	);
}

function Browser({
	icon,
	tab,
	url,
	children,
	kind,
}: {
	icon: string;
	tab: string;
	url: string;
	children: ReactNode;
	kind: string;
}) {
	return (
		<div className={`mk-win mk-browser ${kind}`}>
			<div className="mk-tabs">
				<Lights />
				<span className="mk-tab">
					<img src={icon} alt="" />
					{tab}
					<em>×</em>
				</span>
				<span className="mk-plus">+</span>
			</div>
			<div className="mk-bar">
				<span className="mk-nav">‹ ›</span>
				<span className="mk-addr">{url}</span>
			</div>
			<div className="mk-page">{children}</div>
		</div>
	);
}

function ClaudeWeb() {
	return (
		<Browser
			kind="cl"
			icon="/clients/claude.svg"
			tab="Settings - Claude"
			url="claude.ai/settings/connectors"
		>
			<div className="cl-rail">
				<img src="/clients/claude.svg" alt="" />
				<i />
				<i />
				<i />
				<span className="cl-avatar">A</span>
			</div>
			<div className="cl-main">
				<h4>Settings</h4>
				<ul>
					<li>General</li>
					<li>Account</li>
					<li>Privacy</li>
					<li>Billing</li>
					<li>Capabilities</li>
					<li className="on">Connectors</li>
				</ul>
			</div>
			<div className="mk-scrim" />
			<div className="cl-modal">
				<h5>
					Add custom connector <span>BETA</span>
				</h5>
				<p>Connect Claude to your data and tools.</p>
			</div>
			<span className="cl-in name">Corsair</span>
			<span className="cl-in url" />
			<span className="cl-adv">Advanced settings ›</span>
			<p className="cl-fine">
				Only use connectors from developers you trust. Review what a connector
				can access before you add it.
			</p>
			<span className="cl-btn">Cancel</span>
			<span className="cl-btn go">Add</span>
		</Browser>
	);
}

function ChatGPTWeb() {
	return (
		<Browser
			kind="gp"
			icon="/clients/chatgpt.svg"
			tab="ChatGPT"
			url="chatgpt.com/#settings/Connectors"
		>
			<div className="gp-side">
				<span>New chat</span>
				<span>Search chats</span>
				<span>Library</span>
				<small>Chats</small>
				<span>Q3 board update</span>
				<span>Launch checklist</span>
				<span>Reply to Bob</span>
			</div>
			<span className="gp-model">ChatGPT ⌄</span>
			<span className="gp-ask">Ask anything</span>
			<div className="mk-scrim dark" />
			<div className="gp-modal">
				<h5>
					New App <span>BETA</span>
					<em>×</em>
				</h5>
			</div>
			<span className="gp-l l1">Name</span>
			<span className="gp-in name">Corsair</span>
			<span className="gp-l l2">MCP Server URL</span>
			<span className="gp-in url" />
			<span className="gp-l l3">Authentication</span>
			<span className="gp-in auth">
				OAuth <em>⌄</em>
			</span>
			<span className="gp-check">
				<i>✓</i> I understand and want to continue
			</span>
			<span className="gp-go">Create</span>
		</Browser>
	);
}

function Term({ title, children }: { title: string; children: ReactNode }) {
	return (
		<div className="mk-win mk-term">
			<div className="mk-ttl">
				<Lights />
				<span>{title}</span>
			</div>
			{children}
		</div>
	);
}

/** One terminal line at canvas y (its 18px line box), from x. */
function L({
	y,
	x,
	c,
	children,
}: {
	y: number;
	x?: number;
	c?: string;
	children: ReactNode;
}) {
	return (
		<span className={`mk-ln${c ? ` ${c}` : ''}`} style={{ top: y, left: x }}>
			{children}
		</span>
	);
}

function ClaudeCode() {
	return (
		<Term title="ada — claude — 88×24">
			<div className="cc-box">
				<span>
					<b>✻</b> Welcome to <strong>Claude Code</strong>!
				</span>
				<span className="d">
					/help for help, /status for your current setup
				</span>
				<span className="d">cwd: /Users/ada/payments</span>
			</div>
			<L y={128}>
				<i className="cc-bang">!</i> claude mcp add --transport http corsair
				$CORSAIR_URL
			</L>
			<L y={146} c="d">
				⎿ Added HTTP MCP server corsair to local config
			</L>
			<L y={172}>
				<i className="cc-bang">!</i> claude mcp get corsair
			</L>
			<L y={194} x={40} c="d">
				Status:
			</L>
			<L y={194} x={150} c="ok">
				✓ Connected
			</L>
			<L y={218} x={40} c="d">
				URL:
			</L>
			<L y={242} x={40} c="d">
				Type:
			</L>
			<L y={242} x={150}>
				http
			</L>
			<div className="cc-input">
				<span>&gt;</span>
				<span className="d">Try "what did bob send me this week?"</span>
			</div>
			<L y={374} c="d sm">
				? for shortcuts
			</L>
		</Term>
	);
}

function OpenCode() {
	return (
		<Term title="ada — opencode — 88×24">
			<L y={52}>
				<span className="oc-p">~/payments</span> opencode mcp add
			</L>
			<L y={80} c="d">
				┌ Add MCP server
			</L>
			<L y={98} c="d">
				│
			</L>
			<L y={116}>
				<span className="oc-g">◇</span> Enter MCP server name
			</L>
			<L y={134} c="d">
				│ corsair
			</L>
			<L y={152} c="d">
				│
			</L>
			<L y={170}>
				<span className="oc-g">◇</span> Select MCP server type
			</L>
			<L y={188} c="d">
				│ Remote
			</L>
			<L y={218}>
				<span className="oc-a">◆</span> Server URL
			</L>
			<L y={242} c="d">
				│
			</L>
			<L y={260} c="d">
				└ <span className="ok">MCP server corsair added</span>
			</L>
		</Term>
	);
}

/** mcp.json, with the URL's value left out: line 7 is the slot row. */
const CURSOR_LINES: readonly ReactNode[] = [
	'{',
	<>
		{'  '}
		<em>"mcpServers"</em>: {'{'}
	</>,
	<>
		{'    '}
		<em>"github"</em>: {'{'}
	</>,
	<>
		{'      '}
		<em>"url"</em>: <q>"https://api.githubcopilot.com/mcp/"</q>
	</>,
	'    },',
	<>
		{'    '}
		<em>"corsair"</em>: {'{'}
	</>,
	<>
		{'      '}
		<em>"url"</em>: <q>"</q>
	</>,
	'    }',
	'  }',
	'}',
];

function CursorApp() {
	return (
		<div className="mk-win cu">
			<div className="cu-title">
				<Lights />
				<span>payments — mcp.json</span>
			</div>
			<div className="cu-tabs">
				<span className="on">
					<i>{'{}'}</i> mcp.json
				</span>
				<span>payments.ts</span>
			</div>
			<div className="cu-crumb">.cursor › mcp.json</div>
			{CURSOR_LINES.map((text, i) => (
				<span key={i} className="cu-line" style={{ top: 218 + (i - 6) * 20 }}>
					<b>{i + 1}</b>
					{text}
				</span>
			))}
			<span className="cu-close">",</span>
			<div className="cu-chat">
				<div className="cu-chat-h">
					<span className="on">Agent</span>
					<span>+</span>
				</div>
				<div className="cu-msg me">add corsair to my mcp servers</div>
				<div className="cu-msg">
					<span>Added</span> <code translate="no">corsair</code> <span>to</span>{' '}
					<code translate="no">.cursor/mcp.json</code>. It shows under MCP in
					settings with 11 tools.
				</div>
				<div className="cu-in">
					<span>Plan, search, build anything</span>
					<small>∞ Agent ⌄ · Auto</small>
				</div>
			</div>
		</div>
	);
}
