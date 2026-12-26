import type { CSSProperties, ReactNode } from 'react';
import { Swatch } from '@/components/site/brand-kit/copy';
import { PosterBlocks } from '@/components/site/brand-kit/poster';
import { CompanyDrawing } from '@/components/site/drawing/company-drawings';
import { Code } from '@/components/site/kit/code';
import { Copy } from '@/components/site/kit/controls';
import { Facts } from '@/components/site/kit/kit';
import { Chapter, Edition, meta } from '@/components/site/shell/edition';
import { Folio } from '@/components/site/shell/folio';
import { GITHUB_URL } from '@/lib/site/site';
import {
	COBALT,
	colors,
	forms,
	INK,
	made,
	NIGHT,
	NIGHT_INK,
	NIGHT_RUST,
	PAPER,
	png,
	RUST,
	svg,
} from './logo-files';
import { BadgePicker, LogoPicker } from './picker';
import './brand.css';

// The public edition of hub packages/brand/DESIGN.md: the files and the rules a partner,
// the press or our own team need to show Corsair. The artwork in public/brand is made from
// the shipped lockup (docs/images/logo-light.svg); keep the two in step.

const PATH = '/brand';
export const metadata = meta(
	PATH,
	'Brand: logo, colors and type',
	'The Corsair logo, colors and type, with the rules for using them. Download the brand kit: the lockup, the Block mark, the wordmark and badges, in SVG and PNG.',
);

const KIT_URL = '/brand/corsair-brand-kit.zip';
const KIT_SIZE = '384 KB';
const CONTACT = 'team@corsair.dev';
const SITE = 'https://corsair.dev';

function Mail() {
	return (
		<a className="ae-source" href={`mailto:${CONTACT}`}>
			{CONTACT}
		</a>
	);
}
/** A plane with the artwork on a fixed ground. */
function Stage({ ground, children }: { ground: string; children: ReactNode }) {
	return (
		<div className="br-stage" style={{ background: ground }}>
			{children}
		</div>
	);
}

export default function BrandPage() {
	return (
		<Edition
			trail={[['Brand', PATH]]}
			title="Corsair brand kit."
			lead="Our logo, colors and type, and how to use them. Everything is in one download."
			art={<CompanyDrawing kind="brand" />}
			actions={
				<>
					<a className="as-start" href={KIT_URL} download>
						Download brand kit
					</a>
					<a className="as-copy" href="#logo">
						Choose one logo
					</a>
				</>
			}
			facts={<p className="ae-note">A ZIP file, {KIT_SIZE}.</p>}
		>
			<Folio
				id="logo"
				stop="Logo"
				band
				title="Find the right logo file."
				lead="Choose the form and what is behind it. Use SVG on the web, and PNG where you need a flat image."
			>
				<LogoPicker />
				<AllFiles />
			</Folio>
			<Folio
				id="clear-space"
				stop="Rules"
				title="Give the logo room."
				lead="Keep a quarter of the mark’s width empty on every side. No type, lines, image edges or other logos go there."
			>
				<ClearSpace />
			</Folio>
			<Chapter
				id="co-branding"
				stop="Partners"
				band
				title="Next to your logo."
				intro={
					<>
						<p>
							For a launch together, an integration page or a list of partners.
							Both sides approve the artwork before it goes out.
						</p>
						<p>
							Send yours to <Mail />.
						</p>
					</>
				}
			>
				<CoBranding />
			</Chapter>
			<Chapter
				id="name"
				stop="Name"
				title="Write the name."
				intro={
					<p>
						In a sentence we are Corsair. corsair.dev is the wordmark and the
						web address.
					</p>
				}
			>
				<Facts facts={names} />
			</Chapter>
			<Folio
				id="color"
				stop="Color"
				band
				title="Colors."
				lead="Warm stone, ink for type, and rust only where something needs doing. Press a color to copy its value."
			>
				<Color />
			</Folio>
			<Folio
				id="type"
				stop="Type"
				title="Typefaces."
				lead="All three are free on Google Fonts, under the SIL Open Font License."
			>
				<Type />
			</Folio>
			<Chapter
				id="about"
				stop="About us"
				band
				title="About Corsair."
				intro={
					<>
						<p>
							Words for the press, checked on 22 December 2026. Link to
							corsair.dev.
						</p>
						<p>
							Something missing? Write to <Mail />.
						</p>
					</>
				}
			>
				<About />
			</Chapter>
		</Edition>
	);
}

function Files({ name, png: only = false }: { name: string; png?: boolean }) {
	const what = name.replaceAll('-', ' ');
	return (
		<>
			{!only && (
				<a
					className="ae-source"
					href={svg(name)}
					download
					aria-label={`Download ${what}, SVG`}
				>
					SVG
				</a>
			)}
			<a
				className="ae-source"
				href={png(name)}
				download
				aria-label={`Download ${what}, PNG`}
			>
				PNG
			</a>
		</>
	);
}
function AllFiles() {
	return (
		<details className="br-all">
			<summary>All logo files</summary>
			<div className="br-scroll">
				<table className="br-table">
					<thead>
						<tr>
							<th scope="col">File</th>
							{colors.map((color) => (
								<th key={color.id} scope="col">
									{color.name}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{forms.map((form) => (
							<tr key={form.id}>
								<th scope="row">{form.name}</th>
								{colors.map((color) => (
									<td key={color.id}>
										{made(form.id, color.id) ? (
											<Files
												name={form.id + '-' + color.id}
												png={form.id === 'avatar'}
											/>
										) : (
											'Not made'
										)}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<p className="br-note">
				Logo files are transparent and cut to the ink. Lockup and wordmark PNGs
				are 2048 px wide, and the mark is 1024 px square.
			</p>
		</details>
	);
}

// Width ÷ height of the lockup file's ink (public/brand/svg/corsair-lockup-*.svg).
const LOCKUP_RATIO = 181.214 / 35;

/** The artwork with its ink box (solid) and clear-space boundary (dashed), M/4 squares in the band. */
function ClearSpaceDiagram({ src, ratio }: { src: string; ratio: number }) {
	const m = 100; // the mark's width in diagram units
	const q = m / 4;
	const w = m * ratio;
	const band = [
		{ x: -q, y: (m - q) / 2 },
		{ x: w, y: (m - q) / 2 },
		{ x: 0, y: -q },
		{ x: 0, y: m },
	];
	return (
		<svg
			viewBox={`${-q - 1} ${-q - 1} ${w + 2 * q + 2} ${m + 2 * q + 26}`}
			className="w-full"
			style={{ maxWidth: ratio > 1 ? 620 : 180 }}
			role="img"
			aria-label="The clear space: a quarter of the mark's width on every side of the ink"
		>
			{band.map((b) => (
				<rect
					key={`${b.x}-${b.y}`}
					x={b.x}
					y={b.y}
					width={q}
					height={q}
					fill={COBALT}
					fillOpacity={0.14}
				/>
			))}
			<image href={src} x={0} y={0} width={w} height={m} />
			<rect
				x={0}
				y={0}
				width={w}
				height={m}
				fill="none"
				stroke={COBALT}
				strokeOpacity={0.45}
				vectorEffect="non-scaling-stroke"
			/>
			<rect
				x={-q}
				y={-q}
				width={w + 2 * q}
				height={m + 2 * q}
				fill="none"
				stroke={COBALT}
				strokeDasharray="4 4"
				vectorEffect="non-scaling-stroke"
			/>
			<text
				x={-q}
				y={m + q + 20}
				fill={COBALT}
				style={{ fontFamily: 'var(--font-code)', fontSize: 13 }}
			>
				{ratio > 1
					? 'M/4 on every side · M = height of the ink'
					: 'M/4 · M = mark'}
			</text>
		</svg>
	);
}

/** The Block mark with any colors, for drawing the mistakes. */
function Block({
	face = RUST,
	ext = INK,
	style,
	width,
}: {
	face?: string;
	ext?: string;
	style?: CSSProperties;
	width: number;
}) {
	return (
		<svg viewBox="4 4 56 56" width={width} style={style} aria-hidden="true">
			<polygon points="30,4 30,34 60,34 34,60 4,60 4,30" fill={ext} />
			<rect x="30" y="4" width="30" height="30" fill={face} />
		</svg>
	);
}

const MISUSE: { art: ReactNode; ground?: string; text: string }[] = [
	{
		art: <Block width={64} style={{ transform: 'rotate(90deg)' }} />,
		text: 'Don’t rotate or mirror the mark. The extrusion always falls down and to the left.',
	},
	{
		art: <Block width={64} face={COBALT} />,
		text: 'Don’t recolor it. The face is rust and the extrusion is ink.',
	},
	{
		art: <Block width={64} face={INK} ext={RUST} />,
		text: 'Don’t swap the face and the extrusion.',
	},
	{
		art: (
			<img
				src={svg('lockup-light')}
				alt=""
				className="h-12 w-40"
				style={{ objectFit: 'fill' }}
			/>
		),
		text: 'Don’t stretch, squash or skew any part.',
	},
	{
		art: (
			<span className="flex items-center gap-2">
				<Block width={26} />
				<span
					style={{
						fontFamily: 'Georgia, "Times New Roman", serif',
						fontSize: 19,
						whiteSpace: 'nowrap',
						color: INK,
						fontWeight: 700,
					}}
				>
					Corsair.dev
				</span>
			</span>
		),
		text: 'Don’t retype the wordmark, in any font or case. Use the file.',
	},
	{
		art: (
			<img
				src={svg('lockup-light')}
				alt=""
				className="h-8"
				style={{
					filter: `drop-shadow(0 6px 8px rgba(0,0,0,.45)) drop-shadow(0 0 10px ${RUST})`,
				}}
			/>
		),
		text: 'No shadows, glows, outlines or gradients. The extrusion is the only depth.',
	},
	{
		art: <img src={svg('lockup-light')} alt="" className="h-8" />,
		ground: NIGHT,
		text: 'Don’t put a light file on a dark ground. The ink extrusion disappears.',
	},
	{
		art: (
			<span className="flex items-center gap-3">
				<img src={svg('wordmark-light')} alt="" className="h-4" />
				<Block width={36} />
			</span>
		),
		text: 'Don’t move the mark after the wordmark, or set another name beside it.',
	},
];

function ClearSpace() {
	return (
		<div className="br-stack">
			<div className="br-pair">
				<Stage ground={PAPER}>
					<ClearSpaceDiagram src={svg('lockup-light')} ratio={LOCKUP_RATIO} />
				</Stage>
				<Stage ground={PAPER}>
					<ClearSpaceDiagram src={svg('mark-light')} ratio={1} />
				</Stage>
			</div>
			<Facts
				facts={[
					[
						'How small on a screen?',
						'The mark, 24 px. The lockup, 16 px tall and about 85 px wide.',
					],
					[
						'How small in print?',
						'The mark, 6 mm. The lockup, 6 mm tall and about 31 mm wide.',
					],
					['Smaller than that?', 'Use the mark alone. A favicon is 16 px.'],
				]}
			/>
			<div id="misuse">
				<h3>Please don’t do this.</h3>
				<div className="br-grid">
					{MISUSE.map((m) => (
						<figure key={m.text}>
							<Stage ground={m.ground ?? PAPER}>{m.art}</Stage>
							<figcaption>{m.text}</figcaption>
						</figure>
					))}
				</div>
			</div>
		</div>
	);
}

function Partner({ color }: { color: string }) {
	return (
		<span className="br-partner" style={{ color }}>
			<svg viewBox="0 0 32 32" aria-hidden="true">
				<circle
					cx="16"
					cy="16"
					r="14"
					fill="none"
					stroke="currentColor"
					strokeWidth="4"
				/>
				<circle cx="16" cy="16" r="5" fill="currentColor" />
			</svg>
			Partner
		</span>
	);
}
function CoBranding() {
	return (
		<div className="br-stack">
			<div className="k-stack">
				<Stage ground={PAPER}>
					<div className="br-logos">
						<img src={svg('lockup-light')} alt="corsair.dev" />
						<i style={{ background: '#c6c1b5' }} />
						<Partner color={INK} />
					</div>
				</Stage>
				<Stage ground={NIGHT}>
					<div className="br-logos">
						<Partner color={NIGHT_INK} />
						<i style={{ background: '#3b3833' }} />
						<img src={svg('lockup-dark')} alt="corsair.dev" />
					</div>
				</Stage>
			</div>
			<Facts
				facts={[
					[
						'Same height',
						'Your logo is as tall as our block. Neither one is larger.',
					],
					[
						'One thin line',
						'It is 1 px, with half a mark of space on each side. No plus, slash or bar.',
					],
					[
						'Who goes first?',
						'We go first on our pages. You go first on yours.',
					],
					['Same treatment', 'Both in full color, or both in one color.'],
				]}
			/>
			<div id="badges">
				<BadgePicker />
			</div>
		</div>
	);
}

const names: [string, ReactNode][] = [
	['In a sentence', 'Corsair. “Corsair connects your agent to 1,700+ apps.”'],
	[
		'As a wordmark or address',
		'corsair.dev, always in small letters. On a sign in capitals, CORSAIR.DEV.',
	],
	[
		'Please don’t write',
		'CORSAIR in a sentence, Corsair.dev, Corsair AI, CorsairAI or Corsair Labs.',
	],
	[
		'The first time',
		'Other companies have this name too. Write “Corsair (corsair.dev)” or “Corsair, the MCP gateway”.',
	],
	[
		'Our products',
		'Hub is where people connect apps and set rules. Corsair Cloud is the hosted runtime. The Corsair SDK is open source.',
	],
	[
		'With a product name',
		'Name it in the text. Never put a product name next to the wordmark.',
	],
];

const PALETTE = [
	{
		name: 'Terminal White',
		token: '--paper',
		role: 'Page ground',
		light: '#f2f1ec',
		dark: '#1a1917',
	},
	{
		name: 'Concrete',
		token: '--concrete',
		role: 'Raised planes, panels, stages',
		light: '#e3e0d8',
		dark: '#24221f',
	},
	{
		name: 'Joint',
		token: '--line',
		role: 'Rules and borders',
		light: '#c6c1b5',
		dark: '#3b3833',
	},
	{
		name: 'Fieldstone',
		token: '--fieldstone',
		role: 'Secondary text',
		light: '#6f675a',
		dark: '#a6a093',
	},
	{
		name: 'Ink',
		token: '--ink',
		role: 'Type, structure, the mark’s extrusion',
		light: '#16181b',
		dark: '#ece9e2',
	},
	{
		name: 'Fallingwater Rust',
		token: '--red',
		role: 'The mark’s face; one action per screen',
		light: '#a3402a',
		dark: '#d0623f',
	},
	{
		name: 'Bear Run',
		token: '--stream',
		role: 'Links, focus, healthy',
		light: '#2f5f5e',
		dark: '#73a6a2',
	},
	{
		name: 'Board Amber',
		token: '--amber',
		role: 'Live data, warnings',
		light: '#b97f17',
		dark: '#e3ad4a',
	},
	{
		name: 'Bauhaus Blue',
		token: '--cobalt',
		role: 'Inform; illustration blocks',
		light: '#24366b',
		dark: '#6e86d0',
	},
	{
		name: 'Departure Board',
		token: '--board',
		role: 'Boards, code, signs',
		light: '#18191b',
		dark: '#11100f',
	},
	{
		name: 'Flap White',
		token: '--flap-ink',
		role: 'Text on boards and on rust',
		light: '#f2eee3',
		dark: '#f2eee3',
	},
] as const;

function rgb(hex: string) {
	const n = Number.parseInt(hex.slice(1), 16);
	return `${(n >> 16) & 255} / ${(n >> 8) & 255} / ${n & 255}`;
}

function Color() {
	const logoColors = [
		{ name: 'Rust on light', hex: RUST },
		{ name: 'Rust on dark', hex: NIGHT_RUST },
		{ name: 'Ink on light', hex: INK },
		{ name: 'Ink on dark', hex: NIGHT_INK },
		{ name: 'White, one color', hex: PAPER },
	];
	return (
		<div className="br-stack">
			<div className="br-colors">
				{PALETTE.map((p) => (
					<Swatch key={p.token} {...p} />
				))}
			</div>
			<div>
				<div className="br-share" aria-hidden="true">
					<span style={{ flex: 60, background: PAPER }} />
					<span style={{ flex: 22, background: '#e3e0d8' }} />
					<span style={{ flex: 15, background: INK }} />
					<span style={{ flex: 3, background: RUST }} />
				</div>
				<p className="br-note">
					How much of each: paper and concrete about 80%, ink about 15%, rust
					under 3%.
				</p>
			</div>
			<div className="br-scroll">
				<table className="br-table">
					<thead>
						<tr>
							<th scope="col">In the logo</th>
							<th scope="col">HEX</th>
							<th scope="col">RGB</th>
						</tr>
					</thead>
					<tbody>
						{logoColors.map((c) => (
							<tr key={c.name}>
								<th scope="row">
									<i style={{ background: c.hex }} />
									{c.name}
								</th>
								<td>{c.hex.toUpperCase()}</td>
								<td>{rgb(c.hex)}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<Facts
				facts={[
					[
						'One red on a screen',
						'Rust marks the most important action, or the one thing that is broken.',
					],
					['No pure black or white', 'Never use #000 or #fff as a background.'],
					[
						'Flat color only',
						'No gradients, glass or glow. A status color always has a label.',
					],
				]}
			/>
		</div>
	);
}

const FACES = [
	{
		name: 'Michroma',
		weights: 'Regular 400',
		className: 'font-display',
		sample: 'corsair.dev',
		use: 'The wordmark and signs. Three words or fewer.',
		never: 'Body text, buttons or fields.',
		url: 'https://fonts.google.com/specimen/Michroma',
	},
	{
		name: 'Manrope',
		weights: '400, 500 and 600',
		className: 'font-sans',
		sample: 'Connect every app to your agent.',
		use: 'Everything people read, and every control.',
		never: 'The wordmark or signs.',
		url: 'https://fonts.google.com/specimen/Manrope',
	},
	{
		name: 'IBM Plex Mono',
		weights: '400 and 500',
		className: 'font-mono',
		sample: 'messages.post',
		use: 'Code, IDs and web addresses.',
		never: 'Sentences or headings.',
		url: 'https://fonts.google.com/specimen/IBM+Plex+Mono',
	},
] as const;
function Type() {
	return (
		<div className="br-stack">
			<div className="br-faces">
				{FACES.map((face) => (
					<figure key={face.name} className="k-panel k-answer">
						<figcaption>
							<strong>{face.name}</strong>
							<span>{face.weights}</span>
						</figcaption>
						<p className={'br-sample ' + face.className}>{face.sample}</p>
						<dl>
							<div>
								<dt>Use it for</dt>
								<dd>{face.use}</dd>
							</div>
							<div>
								<dt>Never for</dt>
								<dd>{face.never}</dd>
							</div>
						</dl>
						<p className="k-foot">
							<a className="ae-source" href={face.url}>
								{face.name} on Google Fonts
							</a>
						</p>
					</figure>
				))}
			</div>
			<div id="extrusion" className="br-stack">
				<div className="br-pair">
					<Stage ground="var(--background)">
						<div
							className="br-block"
							style={{ boxShadow: 'var(--ext-8)' } as CSSProperties}
						>
							A card that stands on an 8 px block.
						</div>
					</Stage>
					<Stage ground="var(--background)">
						<div className="br-poster">
							<PosterBlocks />
						</div>
					</Stage>
				</div>
				<Code
					file="The block, in CSS"
					line="Our one kind of depth: ink, down and to the left, never blurred. Keep it for launches and big moments, and never use it on buttons, menus or tables."
					code={EXTRUSION_CSS}
					plain
				/>
			</div>
		</div>
	);
}

const EXTRUSION_CSS =
	'box-shadow: -1px 1px 0 #16181b, -2px 2px 0 #16181b, -3px 3px 0 #16181b, -4px 4px 0 #16181b;';

const BOILERPLATE = [
	{
		label: 'One line',
		text: 'Corsair gives every AI agent one MCP URL for all of a person’s apps.',
	},
	{
		label: 'Short',
		text: 'Corsair is an MCP gateway. Connect Gmail, Slack, GitHub, Notion and 1,700+ other apps once, then paste one URL into Claude, ChatGPT, Cursor, Codex or any MCP client. Every change an agent makes follows the rules you set. Corsair is backed by Y Combinator.',
	},
	{
		label: 'Long',
		text: 'Corsair connects AI agents to 1,700+ apps through one MCP gateway. People connect accounts, choose what agents can do and review requests that need approval. Developers can embed integrations with the open-source TypeScript SDK or Corsair Cloud. Corsair is backed by Y Combinator.',
	},
] as const;

const FACTS: { k: string; v: ReactNode }[] = [
	{ k: 'Name', v: 'Corsair' },
	{ k: 'Website', v: <a href={SITE}>corsair.dev</a> },
	{ k: 'Backed by', v: 'Y Combinator (W25)' },
	{
		k: 'Open source',
		v: <a href={GITHUB_URL}>github.com/corsairdev/corsair</a>,
	},
	{ k: 'X', v: <a href="https://x.com/corsairdotdev">@corsairdotdev</a> },
	{
		k: 'LinkedIn',
		v: (
			<a href="https://www.linkedin.com/company/corsairdev">
				linkedin.com/company/corsairdev
			</a>
		),
	},
	{ k: 'Press and partners', v: <a href={`mailto:${CONTACT}`}>{CONTACT}</a> },
];

function About() {
	return (
		<div className="br-stack">
			<div className="k-stack">
				{BOILERPLATE.map((b) => (
					<figure key={b.label} className="k-panel k-prompt">
						<figcaption>
							<strong>{b.label}</strong>
							<Copy label="Copy text" text={b.text} />
						</figcaption>
						<blockquote>{b.text}</blockquote>
					</figure>
				))}
			</div>
			<div className="br-scroll">
				<table className="br-table">
					<tbody>
						{FACTS.map((f) => (
							<tr key={f.k}>
								<th scope="row">{f.k}</th>
								<td>{f.v}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<p className="br-note">
				The block mark, the corsair.dev wordmark and the lockup belong to
				Corsair. Use them as they are. Version 1.0, December 2026.
			</p>
		</div>
	);
}
