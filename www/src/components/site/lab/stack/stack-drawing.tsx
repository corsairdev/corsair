import type { CSSProperties, ReactNode } from 'react';

import { integrationIconUrl } from '@/lib/integrations-catalog';

/*
 * Three slabs in an oblique drawing at the mark's 45°.
 *
 * A point on slab s at (u, v) — u along the front edge, 0..W; v into the
 * depth, 0 at the front edge and 1 at the back — sits at
 *   x = x0 + u - v·a,  y = y0 + s·G - v·a
 * so every receding edge runs at exactly 45°. Each slab's thickness H shows
 * on its front and left sides, in ink: the Block mark's extrusion, down and
 * to the left. Calls drop straight down (screen-vertical) and are hidden
 * where a slab is in front of them.
 */

export type StackLayout = {
	name: 'desk' | 'phone';
	width: number;
	height: number;
	x0: number; // front-left corner of every slab's top face
	y0: number; // that corner's y on the top slab
	W: number; // front edge
	a: number; // depth, drawn as a 45° offset
	H: number; // thickness
	G: number; // vertical distance between slabs
	cols: number; // app grid on the bottom slab
	rows: number;
	icon: number;
	/** grid column of each agent; the call lines drop from the first two */
	agentCols: [number, number, number, number];
	agentRow: number;
	agentChip: 'row' | 'stack';
	bands: { agents: string; corsair: string; apps: string };
	text: { band: number; label: number; chip: number; mono: number };
	/** depth of the row on Corsair's face that carries its name and URL */
	corsairRow: number;
	tagDrop: number;
};

type Agent = { name: string; id: string; dark?: 'variant' | 'invert' };
const AGENTS: Agent[] = [
	{ name: 'Claude', id: 'anthropic', dark: 'variant' },
	{ name: 'ChatGPT', id: 'openai', dark: 'invert' },
	{ name: 'Cursor', id: 'cursor', dark: 'variant' },
	{ name: 'Codex', id: 'openai', dark: 'invert' },
];

/** The app grid, row by row from the back. Slack and Stripe are placed by code. */
const APPS = [
	'gmail',
	'github',
	'linear',
	'notion',
	'hubspot',
	'googlecalendar',
	'figma',
	'jira',
	'salesforce',
	'shopify',
	'googledrive',
	'zoom',
	'asana',
	'airtable',
	'dropbox',
	'googlesheets',
	'intercom',
	'zendesk',
	'discord',
	'trello',
	'clickup',
	'monday',
	'calendly',
	'mailchimp',
	'twilio',
	'sentry',
	'vercel',
	'cloudflare',
	'quickbooks',
	'xero',
	'docusign',
	'typeform',
	'miro',
	'webflow',
	'box',
	'pipedrive',
	'attio',
	'todoist',
	'googledocs',
	'outlook',
	'supabase',
	'resend',
	'posthog',
	'confluence',
	'gitlab',
	'youtube',
	'linkedin',
	'whatsapp',
	'paypal',
	'square',
	'gusto',
	'canva',
];

const HAS_DARK = new Set([
	'square',
	'github',
	'intercom',
	'zendesk',
	'sentry',
	'vercel',
	'resend',
]);

function Img({
	id,
	x,
	y,
	size,
	dark,
}: {
	id: string;
	x: number;
	y: number;
	size: number;
	dark?: 'variant' | 'invert';
}) {
	const at = { x: x - size / 2, y: y - size / 2, width: size, height: size };
	const mode = dark ?? (HAS_DARK.has(id) ? 'variant' : undefined);
	if (mode === 'invert') {
		return (
			<image className="stk-invert" href={integrationIconUrl(id)} {...at} />
		);
	}
	if (mode === 'variant') {
		return (
			<>
				<image
					className="stk-light-only"
					href={integrationIconUrl(id)}
					{...at}
				/>
				<image
					className="stk-dark-only"
					href={`${integrationIconUrl(id)}&theme=dark`}
					{...at}
				/>
			</>
		);
	}
	return <image href={integrationIconUrl(id)} {...at} />;
}

const pts = (list: Array<[number, number]>) =>
	list.map(([x, y]) => `${round(x)},${round(y)}`).join(' ');
const round = (n: number) => Math.round(n * 100) / 100;

/** delay for the one motion, in ms */
const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export function StackDrawing({ L }: { L: StackLayout }) {
	const P = (s: number, u: number, v: number): [number, number] => [
		L.x0 + u - v * L.a,
		L.y0 + s * L.G - v * L.a,
	];
	const down = ([x, y]: [number, number]): [number, number] => [x, y + L.H];
	/** lowest visible y of slab s at screen x: its front band, or its left side */
	const underside = (s: number, x: number) =>
		L.y0 + s * L.G + L.H - Math.max(0, L.x0 - x);

	const colU = (c: number) => ((c + 0.5) * L.W) / L.cols;
	const rowV = (r: number) => 1 - (r + 0.5) / L.rows; // row 0 at the back
	const agentV = rowV(L.agentRow);

	const slab = (
		s: number,
		face: string,
		band: string,
		children?: ReactNode,
	) => {
		const A = P(s, 0, 0);
		const B = P(s, L.W, 0);
		const C = P(s, L.W, 1);
		const D = P(s, 0, 1);
		return (
			<g className={`stk-slab stk-slab-${s}`}>
				<polygon
					className="stk-side"
					points={pts([D, A, B, down(B), down(A), down(D)])}
				/>
				<polygon className={`stk-face ${face}`} points={pts([A, B, C, D])} />
				<text
					className="stk-band"
					x={round(A[0] + 10)}
					y={round(A[1] + L.H / 2)}
					dominantBaseline="central"
					style={{ fontSize: L.text.band }}
				>
					{band}
				</text>
				{children}
			</g>
		);
	};

	// the two calls drop from the first two agents
	const calls = [0, 1].map((n) => {
		const u = colU(L.agentCols[n]);
		const [x] = P(0, u, agentV);
		return {
			x: round(x),
			fromTop: underside(0, x),
			onCorsair: P(1, u, agentV)[1],
			fromCorsair: underside(1, x),
			onApp: P(2, u, agentV)[1],
		};
	});
	const box = L.icon + 10; // outline around a called app or a calling agent
	const node = 7;

	// app grid: Slack and Stripe sit under the two calls
	const callCols = new Map([
		[`${L.agentCols[0]},${L.agentRow}`, 'slack'],
		[`${L.agentCols[1]},${L.agentRow}`, 'stripe'],
	]);
	const apps: Array<{ id: string; c: number; r: number }> = [];
	let next = 0;
	for (let r = 0; r < L.rows; r++) {
		for (let c = 0; c < L.cols; c++) {
			const placed = callCols.get(`${c},${r}`);
			apps.push({ id: placed ?? APPS[next++ % APPS.length], c, r });
		}
	}

	const [slack, stripe] = calls;
	// labels sit in the clear air between one slab's underside and the next slab's back edge
	const clear = (s: number, x: number) =>
		(underside(s, x) + (L.y0 + (s + 1) * L.G - L.a)) / 2;
	const monoY1 = Math.max(clear(0, slack.x), clear(0, stripe.x));
	const monoY2 = monoY1;
	const ranY = clear(1, slack.x);
	const tagX = stripe.x + 14;
	const tagY = stripe.onCorsair + L.tagDrop;
	const tagW = L.text.label * 8.2 + 20; // 17 characters of Manrope 600
	const tagH = L.text.label + 14;
	const ext = 4;
	const nameAt = P(1, 10 + L.corsairRow * L.a, L.corsairRow); // lines up with the band label
	const urlAt = P(1, L.W - 14, L.corsairRow);

	return (
		<svg
			className={`stk-svg stk-svg-${L.name}`}
			viewBox={`0 0 ${L.width} ${L.height}`}
			role="img"
			aria-label="Three slabs. On top, your agents: Claude, ChatGPT, Cursor, Codex. In the middle, Corsair, one MCP URL that holds every key. Underneath, a grid of apps. A Slack call from Claude goes through Corsair to Slack; a Stripe refund from ChatGPT stops at Corsair and waits for your OK."
		>
			{/* bottom slab first, so upper slabs hide what passes under them */}
			{slab(
				2,
				'stk-face-apps',
				L.bands.apps,
				<g>
					{apps.map(({ id, c, r }) => {
						const [x, y] = P(2, colU(c), rowV(r));
						return <Img key={`${c}-${r}`} id={id} x={x} y={y} size={L.icon} />;
					})}
					{/* the called app, and the one still waiting */}
					<rect
						className="stk-hit stk-on"
						style={at(2180)}
						x={round(slack.x - box / 2)}
						y={round(slack.onApp - box / 2)}
						width={box}
						height={box}
					/>
					<rect
						className="stk-hit stk-hit-wait stk-on"
						style={at(3900)}
						x={round(stripe.x - box / 2)}
						y={round(stripe.onApp - box / 2)}
						width={box}
						height={box}
					/>
				</g>,
			)}

			{/* Corsair → apps */}
			<line
				className="stk-call stk-draw"
				style={at(1650)}
				pathLength={1}
				x1={slack.x}
				y1={round(slack.fromCorsair)}
				x2={slack.x}
				y2={round(slack.onApp - box / 2)}
			/>
			<line
				className="stk-call stk-call-wait stk-on"
				style={at(3900)}
				x1={stripe.x}
				y1={round(stripe.fromCorsair)}
				x2={stripe.x}
				y2={round(stripe.onApp - box / 2)}
			/>
			<text
				className="stk-ran stk-on"
				style={{ ...at(2180), fontSize: L.text.label }}
				x={slack.x + 10}
				y={round(ranY)}
				dominantBaseline="central"
			>
				ran
			</text>

			{slab(
				1,
				'stk-face-corsair',
				L.bands.corsair,
				<g>
					<text
						className="stk-corsair-name"
						x={round(nameAt[0])}
						y={round(nameAt[1])}
						dominantBaseline="central"
						style={{ fontSize: L.text.chip + 1 }}
					>
						Corsair
					</text>
					<text
						className="stk-corsair-url"
						x={round(urlAt[0])}
						y={round(urlAt[1])}
						textAnchor="end"
						dominantBaseline="central"
						style={{ fontSize: L.text.mono }}
					>
						mcp.corsair.dev/mcp
					</text>
					{calls.map((c, n) => (
						<rect
							key={c.x}
							className="stk-node stk-on"
							style={at(n === 0 ? 1350 : 3500)}
							x={round(c.x - node / 2)}
							y={round(c.onCorsair - node / 2)}
							width={node}
							height={node}
						/>
					))}
				</g>,
			)}

			{/* agents → Corsair */}
			<line
				className="stk-call stk-draw"
				style={at(800)}
				pathLength={1}
				x1={slack.x}
				y1={round(slack.fromTop)}
				x2={slack.x}
				y2={round(slack.onCorsair - node / 2)}
			/>
			<line
				className="stk-call stk-draw"
				style={at(2900)}
				pathLength={1}
				x1={stripe.x}
				y1={round(stripe.fromTop)}
				x2={stripe.x}
				y2={round(stripe.onCorsair - node / 2)}
			/>
			<text
				className="stk-op stk-on"
				style={{ ...at(800), fontSize: L.text.mono }}
				x={slack.x - 10}
				y={round(monoY1)}
				textAnchor="end"
				dominantBaseline="central"
			>
				<tspan className="stk-op-app">slack</tspan> messages.post
			</text>
			<text
				className="stk-op stk-on"
				style={{ ...at(2900), fontSize: L.text.mono }}
				x={stripe.x + 10}
				y={round(monoY2)}
				dominantBaseline="central"
			>
				<tspan className="stk-op-app">stripe</tspan> refunds.create
			</text>

			{/* the refund waits at Corsair: a tag that lifts onto its extrusion */}
			<g className="stk-tag stk-on" style={at(3500)}>
				<polygon
					className="stk-tag-ext"
					points={pts([
						[tagX, tagY - tagH / 2],
						[tagX, tagY + tagH / 2],
						[tagX + tagW, tagY + tagH / 2],
						[tagX + tagW - ext, tagY + tagH / 2 + ext],
						[tagX - ext, tagY + tagH / 2 + ext],
						[tagX - ext, tagY - tagH / 2 + ext],
					])}
				/>
				<g className="stk-tag-lift" style={at(3500)}>
					<rect
						className="stk-tag-face"
						x={round(tagX)}
						y={round(tagY - tagH / 2)}
						width={round(tagW)}
						height={tagH}
					/>
					<text
						className="stk-tag-text"
						x={round(tagX + 10)}
						y={round(tagY)}
						dominantBaseline="central"
						style={{ fontSize: L.text.label }}
					>
						waits for your OK
					</text>
				</g>
			</g>

			{slab(
				0,
				'stk-face-agents',
				L.bands.agents,
				<g>
					{AGENTS.map((agent, n) => {
						const [x, y] = P(0, colU(L.agentCols[n]), agentV);
						const calling = n < 2;
						return (
							<g key={agent.name}>
								{calling && (
									<rect
										className="stk-hit stk-on"
										style={at(n === 0 ? 800 : 2900)}
										x={round(x - box / 2)}
										y={round(y - box / 2)}
										width={box}
										height={box}
									/>
								)}
								<Img
									id={agent.id}
									x={x}
									y={y}
									size={L.icon}
									dark={agent.dark}
								/>
								<text
									className="stk-chip"
									x={round(L.agentChip === 'row' ? x + box / 2 + 4 : x)}
									y={round(
										L.agentChip === 'row'
											? y
											: y + box / 2 + L.text.chip * 0.75,
									)}
									textAnchor={L.agentChip === 'row' ? 'start' : 'middle'}
									dominantBaseline="central"
									style={{ fontSize: L.text.chip }}
								>
									{agent.name}
								</text>
							</g>
						);
					})}
				</g>,
			)}
		</svg>
	);
}
