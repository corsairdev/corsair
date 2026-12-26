import type { ReactNode } from 'react';
import { Datum, Mark, Trace } from '../drawing/drawing';
import { blue, paper, polar, repeat, ring } from '../drawing/line';
import { agentLogo } from '../kit/agent-mark';
import './suitcase.css';

// The shapes old luggage labels came in, each drawn around its own middle.
const plate = (w: number, h: number, r: number) =>
	`M${-w / 2 + r} ${-h / 2}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const octagon = (r: number) =>
	repeat(8, (i) => (i ? 'L' : 'M') + polar(0, 0, r, 22.5 + i * 45)) + 'Z';
const scallop = (n: number, r: number) => {
	const step = 360 / n;
	const bite = (r * Math.sin((step * Math.PI) / 360)).toFixed(2);
	return (
		'M' +
		polar(0, 0, r, 0) +
		repeat(n, (i) => `A${bite} ${bite} 0 0 1 ${polar(0, 0, r, (i + 1) * step)}`)
	);
};
// A postage stamp: teeth along all four sides.
const teeth = (across: number, down: number, tooth: number) => {
	const run = (n: number, x: number, y: number) =>
		repeat(n, (i) =>
			i % 2
				? `a${tooth / 2} ${tooth / 2} 0 0 0 ${x * tooth} ${y * tooth}`
				: `l${x * tooth} ${y * tooth}`,
		);
	return (
		`M${(-across * tooth) / 2} ${(-down * tooth) / 2}` +
		run(across, 1, 0) +
		run(down, 0, 1) +
		run(across, -1, 0) +
		run(down, 0, -1) +
		'Z'
	);
};

type Sticker = {
	app: string;
	x: number;
	y: number;
	turn: number;
	size: number;
	line: string;
	fine: string;
};
// In the order they were put on: a later one overlaps an earlier one.
const stickers: Sticker[] = [
	{
		app: 'linear',
		x: 118,
		y: 292,
		turn: 9,
		size: 30,
		line: ring(0, 0, 29),
		fine: ring(0, 0, 25),
	},
	{
		app: 'notion',
		x: -148,
		y: 274,
		turn: 8,
		size: 34,
		line: teeth(9, 11, 7),
		fine: plate(51, 65, 0),
	},
	{
		app: 'gmail',
		x: -112,
		y: 197,
		turn: -12,
		size: 42,
		line: ring(0, 0, 42),
		fine: ring(0, 0, 37),
	},
	{
		app: 'stripe',
		x: 145,
		y: 238,
		turn: -13,
		size: 32,
		line: plate(92, 58, 29),
		fine: plate(83, 49, 24.5),
	},
	{
		app: 'slack',
		x: -22,
		y: 192,
		turn: 6,
		size: 40,
		line: plate(98, 68, 9),
		fine: plate(88, 58, 5),
	},
	{
		app: 'googlecalendar',
		x: 47,
		y: 266,
		turn: -7,
		size: 38,
		line: octagon(43),
		fine: octagon(37.5),
	},
	{
		app: 'github',
		x: -54,
		y: 270,
		turn: -5,
		size: 40,
		line: scallop(24, 42),
		fine: ring(0, 0, 36),
	},
];
export const stickerApps = stickers.map(({ app }) => app);

export const agents = [
	['Claude', agentLogo('claude')],
	['ChatGPT', agentLogo('chatgpt')],
	['Cursor', agentLogo('cursor')],
	['Codex', agentLogo('codex')],
	['OpenClaw', agentLogo('openclaw')],
] as const;
const carriers = agents.slice(0, 3);

function Lettering({ y, children }: { y: number; children: ReactNode }) {
	return (
		<text
			y={y}
			fontFamily="var(--font-body)"
			fontSize="17"
			fontWeight="600"
			textAnchor="middle"
			stroke="none"
			fill={blue}
		>
			{children}
		</text>
	);
}

// Each agent carries the case in turn. The last label stays, until someone
// picks an agent.
function Tag({ edge, agent }: { edge: number; agent?: number }) {
	const picked = agent === undefined ? undefined : agents[agent];
	return (
		<g transform="translate(73 124) rotate(7)">
			<g key={agent} className={picked ? 'sc-tag sc-new' : 'sc-tag'}>
				<Trace at={1250} length={420} duration={760}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-13 -13H13L22 8H52Q59 8 59 15V75Q59 82 52 82H-52Q-59 82 -59 75V15Q-59 8 -52 8H-22Z" />
						<path
							d="M-49 15H49Q52 15 52 18V72Q52 75 49 75H-49Q-52 75 -52 72V18Q-52 15 -49 15Z"
							strokeWidth="1.1"
						/>
						<circle r="5.5" strokeWidth="1.4" />
					</g>
				</Trace>
				{picked && (
					<g>
						<g transform="translate(0 35)" fill="#fff">
							<circle r="14" stroke="none" />
							<Mark href={picked[1]} size={picked[0] === 'ChatGPT' ? 28 : 21} />
						</g>
						<Lettering y={67}>{picked[0]}</Lettering>
					</g>
				)}
				{(picked ? [] : carriers).map(([name, logo], i) => (
					<g
						key={name}
						className="sc-who"
						style={{ '--turn': i } as React.CSSProperties}
					>
						<g transform="translate(0 35)" fill="#fff">
							<circle r="14" stroke="none" />
							<Mark href={logo} size={name === 'ChatGPT' ? 28 : 21} />
						</g>
						<Lettering y={67}>{name}</Lettering>
					</g>
				))}
				<g className="sc-any" display={picked ? 'none' : undefined}>
					{carriers.map(([name, logo], i) => (
						<g
							key={name}
							transform={`translate(${(i - 1) * 21} 35)`}
							fill="#fff"
						>
							<circle r="13" strokeWidth="1.1" />
							<Mark href={logo} size={name === 'ChatGPT' ? 25 : 18} />
						</g>
					))}
					<Lettering y={67}>Any agent</Lettering>
				</g>
			</g>
		</g>
	);
}

const seals: Record<string, ReactNode> = {
	Runs: (
		<>
			<circle r="14" fill="#2f7a62" strokeWidth="1.8" />
			<path d="M-6 .5L-1.5 5L6.500 -4.500" stroke="#fff" strokeWidth="2.800" />
		</>
	),
	'Ask first': (
		<>
			<circle r="14" fill="#d49a2c" strokeWidth="1.8" />
			<path
				d="M-4 -4.500a4.200 4.200 0 1 1 6.200 3.700c-1.700 1-2.200 1.700-2.200 3.300M0 6.800v.200"
				stroke="#fff"
				strokeWidth="2.800"
			/>
		</>
	),
	Blocked: (
		<>
			<path d="M-7.500 -5v-6a7.500 7.500 0 0 1 15 0v6" strokeWidth="3.400" />
			<path
				d="M-11 -5H11Q14 -5 14 -2V13Q14 16 11 16H-11Q-14 16 -14 13V-2Q-14 -5 -11 -5Z"
				fill="#b6411c"
				strokeWidth="1.800"
			/>
			<path d="M0 3.500V9" stroke="#fff" strokeWidth="3.200" />
		</>
	),
};
// The left clasp is for changes and the right one is for deletes. Each shows
// what the rule does.
function Seal({ x, is, name }: { x: number; is: string; name?: string }) {
	return (
		<g
			transform={`translate(${x} 130)`}
			fill="none"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<g key={is} className="sc-seal">
				{seals[is]}
			</g>
			{name && (
				<g transform="translate(0 -102)">
					<Lettering y={67}>{name}</Lettering>
				</g>
			)}
		</g>
	);
}

// Apps are the stickers on the case: put on once, and there for good. The
// agent is only whoever carries it.
export function Suitcase({
	agent,
	chosen,
	rule,
	named = false,
	sticker = (_, drawn) => drawn,
}: {
	agent?: number;
	chosen?: string;
	// What happens to a read, a change and a delete.
	rule?: readonly string[];
	// Write above each clasp what it is for.
	named?: boolean;
	// Wrap a sticker, to make it a button or a link.
	sticker?: (app: string, drawn: ReactNode) => ReactNode;
}) {
	const edge = 2.4;
	const fine = 1.1;
	return (
		<>
			<Datum half={205} top={58} />
			<Trace at={90} length={900} duration={900}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-200 142L-178 108Q-173 101 -163 101H163Q173 101 178 108L200 142Z" />
				</g>
				<path d="M-184 114H184M-187 118H187" strokeWidth={fine} />
			</Trace>
			<Trace at={260} length={420} duration={800}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-61 116V90Q-61 58 -29 58H29Q61 58 61 90V116H47V92Q47 73 28 73H-28Q-47 73 -47 92V116Z" />
					{[-1, 1].map((side) => (
						<path
							key={side}
							d={`M${side * 54 - 15} 110h30l2 10h-34Z`}
							strokeWidth="1.7"
						/>
					))}
				</g>
				<path d="M-33 58V73M33 58V73" strokeWidth={fine} />
				<path d="M-28 62.500H28M-28 68.500H28" strokeWidth=".9" />
			</Trace>
			<Trace at={300} length={1240} duration={1150}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-185 128H185Q205 128 205 148V310Q205 330 185 330H-185Q-205 330 -205 310V148Q-205 128 -185 128Z" />
				</g>
				<path
					d="M-183 135H183Q198 135 198 150V308Q198 323 183 323H-183Q-198 323 -198 308V150Q-198 135 -183 135Z"
					strokeWidth={fine}
				/>
			</Trace>
			<Trace at={900} length={300}>
				<path
					d="M-181 141H181Q192 141 192 152V306Q192 317 181 317H-181Q-192 317 -192 306V152Q-192 141 -181 141Z"
					strokeWidth="1"
					strokeDasharray="5 4"
					opacity=".7"
				/>
			</Trace>
			{[
				[1, 1],
				[-1, 1],
				[1, -1],
				[-1, -1],
			].map(([x, y], i) => (
				<g key={x + ',' + y} transform={`translate(0 229) scale(${x} ${y})`}>
					<Trace at={760 + i * 70} length={190} duration={620}>
						<g fill={paper} strokeWidth={edge}>
							<path d="M-205 -50V-81Q-205 -101 -185 -101H-154C-154 -72 -176 -50 -205 -50Z" />
						</g>
						<path d="M-198 -57C-178 -60 -164 -74 -161 -94" strokeWidth={fine} />
						<path
							d={
								ring(-191, -68, 2.4) +
								ring(-181, -77, 2.4) +
								ring(-172, -87, 2.4)
							}
							strokeWidth={fine}
						/>
					</Trace>
				</g>
			))}
			{[-134, 134].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<Trace at={1000} length={130}>
						<g fill={paper} strokeWidth="1.8">
							<path d="M-12 109H12L15 128V148Q15 152 11 152H-11Q-15 152 -15 148V128Z" />
							<path d="M-7 121H7L8 142H-8Z" strokeWidth="1.3" />
						</g>
						<path
							d={'M-15 128H15' + ring(0, 134, 2.6) + 'M0 137V140'}
							strokeWidth={fine}
						/>
					</Trace>
				</g>
			))}
			{stickers.map(({ app, x, y, turn, size, line, fine: inner }, i) => (
				<g key={app} transform={`translate(${x} ${y}) rotate(${turn})`}>
					{sticker(
						app,
						<g
							className="sc-stick"
							data-chosen={app === chosen}
							style={{ '--turn': i } as React.CSSProperties}
						>
							<path d={line} fill="#fff" strokeWidth={1.7} />
							<path
								className="sc-ring"
								d={inner}
								stroke="#26292e"
								strokeWidth={0.9}
								opacity=".6"
							/>
							<Mark href={'/marks/' + app} size={size} />
						</g>,
					)}
				</g>
			))}
			{rule &&
				[-134, 134].map((x, i) => (
					<Seal
						key={x}
						x={x}
						is={rule[i + 1]}
						name={named ? ['Changes', 'Deletes'][i] : undefined}
					/>
				))}
			<Tag edge={edge} agent={agent} />
			{/* The strap goes round the handle, down through the tag and back. */}
			<Trace at={1500} length={130} duration={420}>
				<g fill={paper} strokeWidth={1.4}>
					<path d="M44 88Q42 88 42 90V94Q42 96 44 96H60C68 97 71 106 71 124H76C77 102 74 89 61 88Z" />
				</g>
				<path d="M61 88V96" strokeWidth={fine} />
			</Trace>
		</>
	);
}
