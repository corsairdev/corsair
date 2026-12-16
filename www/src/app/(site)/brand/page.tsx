import { DownloadSimple } from '@phosphor-icons/react/dist/ssr';
import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';

import { GatewayLayout } from '@/components/gateway/gateway-ui';
import { CopyButton, Swatch } from '@/components/site/brand-kit/copy';
import { PosterBlocks } from '@/components/site/patterns';
import { GITHUB_URL } from '@/lib/site/site';
import { socialMetadata } from '@/lib/social-metadata';

// The public edition of hub packages/brand/DESIGN.md: the files and the rules a partner,
// the press or our own team need to show Corsair. The artwork in public/brand is made from
// the shipped lockup (docs/images/logo-light.svg); keep the two in step.

const PATH = '/brand';
const TITLE = 'Brand: logo, colors and type';
const DESCRIPTION =
	'The Corsair logo, colors and type, with the rules for using them. Download the brand kit: the lockup, the Block mark, the wordmark and badges, in SVG and PNG.';

export const metadata: Metadata = {
	title: TITLE,
	description: DESCRIPTION,
	alternates: { canonical: PATH },
	...socialMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

const KIT_URL = '/brand/corsair-brand-kit.zip';
const KIT_SIZE = '384 KB';
const CONTACT = 'team@corsair.dev';
const SITE = 'https://corsair.dev';

// Grounds, fixed so the artwork shows the same in either site theme.
const PAPER = '#f2f1ec';
const NIGHT = '#1a1917';
const INK = '#16181b';
const NIGHT_INK = '#ece9e2';
const RUST = '#a3402a';
const NIGHT_RUST = '#d0623f';
const COBALT = '#24366b';

const svg = (name: string) => `/brand/svg/corsair-${name}.svg`;
const png = (name: string) => `/brand/png/corsair-${name}.png`;

const TOC: { group: string; items: { id: string; label: string }[] }[] = [
	{
		group: 'Logo',
		items: [
			{ id: 'logo', label: 'Logo files' },
			{ id: 'clear-space', label: 'Clear space' },
			{ id: 'colorways', label: 'Colorways' },
			{ id: 'misuse', label: 'Misuse' },
			{ id: 'co-branding', label: 'Co-branding' },
			{ id: 'badges', label: 'Badges' },
		],
	},
	{
		group: 'System',
		items: [
			{ id: 'name', label: 'Name' },
			{ id: 'color', label: 'Color' },
			{ id: 'type', label: 'Type' },
			{ id: 'extrusion', label: 'Extrusion' },
		],
	},
	{
		group: 'Company',
		items: [{ id: 'about', label: 'About Corsair' }],
	},
];

export default function BrandPage() {
	return (
		<GatewayLayout>
			<div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10">
				<div className="mx-auto grid max-w-[1120px] lg:grid-cols-[176px_minmax(0,1fr)] lg:gap-14">
					<Toc />
					<div className="min-w-0">
						<Hero />
						<LogoFiles />
						<ClearSpace />
						<Colorways />
						<Misuse />
						<CoBranding />
						<Badges />
						<Name />
						<Color />
						<Type />
						<Extrusion />
						<About />
						<Closing />
					</div>
				</div>
			</div>
		</GatewayLayout>
	);
}

/* ---------- shell ---------- */

function Toc() {
	return (
		<aside className="hidden lg:block">
			<nav
				aria-label="On this page"
				className="sticky top-24 flex max-h-[calc(100vh-6rem)] flex-col gap-7 overflow-y-auto pt-14 pb-10"
			>
				{TOC.map((g) => (
					<div key={g.group}>
						<p className="eyebrow mb-3">{g.group}</p>
						<ul className="flex flex-col gap-2">
							{g.items.map((i) => (
								<li key={i.id}>
									<a
										href={`#${i.id}`}
										className="text-sm text-muted-foreground no-underline transition-colors hover:text-foreground"
									>
										{i.label}
									</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</nav>
		</aside>
	);
}

function Part({
	id,
	eyebrow,
	title,
	lede,
	children,
}: {
	id: string;
	eyebrow: string;
	title: string;
	lede?: ReactNode;
	children: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-20 border-t border-border py-14">
			<p className="eyebrow mb-4">{eyebrow}</p>
			<h2 className="mb-4">{title}</h2>
			{lede ? (
				<p className="max-w-[640px] text-muted-foreground md:text-[17px]">
					{lede}
				</p>
			) : null}
			<div className="mt-8 flex flex-col gap-8">{children}</div>
		</section>
	);
}

function Rules({ items }: { items: readonly ReactNode[] }) {
	return (
		<ul className="flex max-w-[720px] flex-col gap-2.5">
			{items.map((item, i) => (
				<li key={i} className="flex gap-3 text-[15px] text-foreground/90">
					<span
						aria-hidden
						className="mt-[9px] size-1.5 shrink-0 bg-foreground"
					/>
					<span>{item}</span>
				</li>
			))}
		</ul>
	);
}

/** A plane with the artwork on a fixed ground. */
function Stage({
	ground,
	className,
	children,
}: {
	ground: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<div
			className={`grid place-items-center border border-border ${className ?? ''}`}
			style={{ background: ground }}
		>
			{children}
		</div>
	);
}

const fileLink =
	'font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground';

/** "mark-white" -> "white mark", "badge-built-with-dark" -> "dark built-with badge". */
function describe(name: string) {
	const parts = name.split('-');
	const colorway = parts.pop();
	const [form, ...rest] = parts;
	return rest.length
		? `${colorway} ${rest.join('-')} ${form}`
		: `${colorway} ${form}`;
}

function Downloads({ name }: { name: string }) {
	const what = describe(name);
	return (
		<span className="flex gap-3">
			<a
				className={fileLink}
				href={svg(name)}
				download
				aria-label={`Download ${what}, SVG`}
			>
				SVG
			</a>
			<a
				className={fileLink}
				href={png(name)}
				download
				aria-label={`Download ${what}, PNG`}
			>
				PNG
			</a>
		</span>
	);
}

/* ---------- hero ---------- */

function Hero() {
	return (
		<header className="pt-12 pb-14 md:pt-14">
			<p className="eyebrow mb-5">Brand assets and guidelines</p>
			<h1 className="mb-6 text-[clamp(2.5rem,7vw,4.5rem)] leading-none">
				Brand
			</h1>
			<p className="max-w-[640px] text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-[1.65]">
				The logo files, the colors and the type, with the rules for using them.
				For partners, the press, and anyone writing about Corsair. Use the
				artwork as supplied.
			</p>
			<div className="mt-8 flex flex-wrap items-center gap-3">
				<a
					href={KIT_URL}
					download
					className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground no-underline transition-colors hover:bg-primary/85"
				>
					Download brand kit
					<DownloadSimple size={16} weight="bold" aria-hidden />
				</a>
				<a
					href="#logo"
					className="inline-flex items-center rounded-lg border border-foreground/25 px-5 py-3 text-sm font-medium text-foreground no-underline transition-colors hover:border-foreground"
				>
					Logo files
				</a>
				<a
					href="#color"
					className="inline-flex items-center px-3 py-3 text-sm font-medium text-foreground no-underline hover:underline"
				>
					Colors
				</a>
			</div>
			<p className="mt-5 font-mono text-xs text-muted-foreground">
				{KIT_SIZE} · SVG + PNG · lockup, mark, wordmark, badges · light, dark,
				ink, white
			</p>
			<div className="mt-12 grid gap-4 md:grid-cols-3">
				{[
					{
						t: 'Refer to Corsair.',
						d: 'Integrations, docs, listings, talks and press may use the name and the logo as shown here.',
					},
					{
						t: 'Ask before co-branding.',
						d: `Partner lockups and joint announcements need our approval before they go out: ${CONTACT}.`,
					},
					{
						t: 'Don’t alter.',
						d: 'Use the mark, the wordmark and the lockup as supplied: no redrawing, recoloring or effects.',
					},
				].map((c) => (
					<div
						key={c.t}
						className="border-t-2 border-foreground bg-muted px-5 py-4 text-[15px] leading-relaxed text-muted-foreground"
					>
						<strong className="font-semibold text-foreground">{c.t}</strong>{' '}
						{c.d}
					</div>
				))}
			</div>
		</header>
	);
}

/* ---------- logo ---------- */

const FORMS = [
	{
		key: 'lockup',
		name: 'Lockup',
		note: 'The mark and the wordmark. The default anywhere there is room for it.',
		h: 'h-9 md:h-11',
	},
	{
		key: 'mark',
		name: 'Mark',
		note: 'The Block: a rust square standing on its ink extrusion. For avatars, app icons and square spaces.',
		h: 'h-14 md:h-16',
	},
	{
		key: 'wordmark',
		name: 'Wordmark',
		note: 'corsair.dev alone, where the mark would crowd or where Corsair is already clear.',
		h: 'h-6 md:h-7',
	},
] as const;

const COLORWAYS = [
	{ key: 'light', label: 'Light' },
	{ key: 'dark', label: 'Dark' },
	{ key: 'ink', label: 'Ink' },
	{ key: 'white', label: 'White' },
] as const;

function LogoFiles() {
	return (
		<Part
			id="logo"
			eyebrow="Logo"
			title="Three forms"
			lede="The Block mark, the corsair.dev wordmark, and the lockup of the two. Either part can carry the brand on its own."
		>
			<div className="flex flex-col gap-6">
				{FORMS.map((f) => (
					<div key={f.key} className="flex flex-col gap-3">
						<div className="grid sm:grid-cols-2">
							<Stage
								ground={PAPER}
								className="h-44 border-r-0 max-sm:border-b-0"
							>
								<img src={svg(`${f.key}-light`)} alt="" className={f.h} />
							</Stage>
							<Stage ground={NIGHT} className="h-44">
								<img src={svg(`${f.key}-dark`)} alt="" className={f.h} />
							</Stage>
						</div>
						<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
							<p className="text-[15px] text-muted-foreground">
								<strong className="font-semibold text-foreground">
									{f.name}.
								</strong>{' '}
								{f.note}
							</p>
							<span className="flex gap-4 font-mono text-xs text-muted-foreground">
								Light <Downloads name={`${f.key}-light`} />
								<span aria-hidden>·</span>
								Dark <Downloads name={`${f.key}-dark`} />
							</span>
						</div>
					</div>
				))}
			</div>

			<div className="overflow-x-auto border border-border">
				<table className="w-full min-w-[560px] border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-border bg-muted">
							<th className="px-4 py-3 font-medium">File</th>
							{COLORWAYS.map((c) => (
								<th key={c.key} className="px-4 py-3 font-medium">
									{c.label}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{FORMS.map((f) => (
							<tr key={f.key} className="border-b border-border last:border-0">
								<td className="px-4 py-3 text-foreground">{f.name}</td>
								{COLORWAYS.map((c) => (
									<td key={c.key} className="px-4 py-3">
										<Downloads name={`${f.key}-${c.key}`} />
									</td>
								))}
							</tr>
						))}
						<tr>
							<td className="px-4 py-3 text-foreground">Avatar, 1024 px</td>
							<td className="px-4 py-3">
								<a
									className={fileLink}
									href={png('avatar-light')}
									download
									aria-label="Download light avatar, PNG"
								>
									PNG
								</a>
							</td>
							<td className="px-4 py-3">
								<a
									className={fileLink}
									href={png('avatar-dark')}
									download
									aria-label="Download dark avatar, PNG"
								>
									PNG
								</a>
							</td>
							<td className="px-4 py-3 text-muted-foreground">–</td>
							<td className="px-4 py-3 text-muted-foreground">–</td>
						</tr>
					</tbody>
				</table>
			</div>
			<p className="text-sm text-muted-foreground">
				Everything above in one file:{' '}
				<a className={fileLink} href={KIT_URL} download>
					corsair-brand-kit.zip
				</a>{' '}
				· {KIT_SIZE}. Logo files are transparent and cropped to the ink: lockup
				and wordmark PNGs are 2048 px wide, the mark 1024 px square. Avatars are
				1024 px squares on their own solid ground.
			</p>

			<Rules
				items={[
					'The mark leads and the wordmark follows on its right, never the other way round.',
					'Either part may stand alone: the mark for avatars, favicons and app icons; the wordmark where the mark would crowd.',
					'In the full-color files the face is rust and the extrusion ink; in every file the extrusion falls down and to the left. The ink and white files are one color by design.',
					'Use the supplied files. Never retype the wordmark or redraw the mark.',
				]}
			/>
		</Part>
	);
}

function ClearSpace() {
	return (
		<Part
			id="clear-space"
			eyebrow="Clear space"
			title="Room to stand"
			lede="Keep a quarter of the mark’s width clear on every side, measured from the ink. Nothing enters that band: no type, rules, image edges or other logos. More space is always fine."
		>
			<div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
				<Stage ground={PAPER} className="px-6 py-10">
					<ClearSpaceDiagram src={svg('lockup-light')} ratio={LOCKUP_RATIO} />
				</Stage>
				<Stage ground={PAPER} className="px-6 py-10">
					<ClearSpaceDiagram src={svg('mark-light')} ratio={1} />
				</Stage>
			</div>
			<div className="overflow-x-auto border border-border">
				<table className="w-full min-w-[520px] border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-border bg-muted">
							<th className="px-4 py-3 font-medium">Minimum size</th>
							<th className="px-4 py-3 font-medium">Mark</th>
							<th className="px-4 py-3 font-medium">Lockup</th>
						</tr>
					</thead>
					<tbody className="text-muted-foreground">
						<tr className="border-b border-border">
							<td className="px-4 py-3 text-foreground">Favicons</td>
							<td className="px-4 py-3 font-mono text-xs">16 px</td>
							<td className="px-4 py-3">Mark only</td>
						</tr>
						<tr className="border-b border-border">
							<td className="px-4 py-3 text-foreground">Screens</td>
							<td className="px-4 py-3 font-mono text-xs">24 px</td>
							<td className="px-4 py-3 font-mono text-xs">
								16 px tall · about 85 px wide
							</td>
						</tr>
						<tr>
							<td className="px-4 py-3 text-foreground">Print</td>
							<td className="px-4 py-3 font-mono text-xs">6 mm</td>
							<td className="px-4 py-3 font-mono text-xs">
								6 mm tall · about 31 mm wide
							</td>
						</tr>
					</tbody>
				</table>
			</div>
			<Rules
				items={[
					'M is the width of the mark. In the lockup it is also the height of the ink, so the band is a quarter of the lockup’s height.',
					'Below the lockup’s minimum, use the mark alone.',
				]}
			/>
		</Part>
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

const GROUNDS = [
	{
		file: 'lockup-light',
		ground: PAPER,
		title: 'Light, on light grounds',
		note: 'The default. Ink extrusion, rust face.',
	},
	{
		file: 'lockup-dark',
		ground: NIGHT,
		title: 'Dark, on dark grounds',
		note: 'The extrusion turns light and the face brightens.',
	},
	{
		file: 'lockup-ink',
		ground: '#ffffff',
		title: 'Ink, one color',
		note: 'Print, documents, and grayscale rows of logos.',
	},
	{
		file: 'lockup-white',
		ground: RUST,
		title: 'White, one color',
		note: 'Photos, and strong colors such as rust.',
	},
] as const;

function Colorways() {
	return (
		<Part
			id="colorways"
			eyebrow="Colorways"
			title="Chosen by ground"
			lede="Pick the file by what sits behind it. The one-color files cut a thin channel between the face and the extrusion, so the block still reads in a single color."
		>
			<div className="grid gap-4 sm:grid-cols-2">
				{GROUNDS.map((g) => (
					<figure key={g.file} className="m-0 flex flex-col gap-2">
						<Stage ground={g.ground} className="h-40">
							<img src={svg(g.file)} alt="" className="h-8 md:h-9" />
						</Stage>
						<figcaption className="text-[15px] text-muted-foreground">
							<strong className="font-semibold text-foreground">
								{g.title}.
							</strong>{' '}
							{g.note}
						</figcaption>
					</figure>
				))}
			</div>
			<div className="grid gap-4 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:items-center">
				<img
					src={png('avatar-light')}
					alt="The Corsair avatar on Terminal White"
					className="size-24 border border-border"
				/>
				<img
					src={png('avatar-dark')}
					alt="The Corsair avatar on Night concrete"
					className="size-24 border border-border"
				/>
				<p className="text-[15px] text-muted-foreground">
					<strong className="font-semibold text-foreground">
						Avatars and app icons.
					</strong>{' '}
					The mark on its own ground, 1024 px square. Light is the default
					profile picture; dark is for dark app surfaces.
				</p>
			</div>
			<Rules
				items={[
					'Light files on light grounds, dark files on dark grounds.',
					'On a grayscale row of logos, use the ink or white file. Never a desaturated full-color one.',
					'Check the ground first: both the face and the extrusion must stay visible.',
				]}
			/>
		</Part>
	);
}

/* ---------- misuse ---------- */

/** The Block mark with any colors, for drawing the mistakes. */
function Block({
	face = RUST,
	ext = INK,
	style,
	className,
}: {
	face?: string;
	ext?: string;
	style?: CSSProperties;
	className?: string;
}) {
	return (
		<svg
			viewBox="4 4 56 56"
			className={className}
			style={style}
			aria-hidden="true"
		>
			<polygon points="30,4 30,34 60,34 34,60 4,60 4,30" fill={ext} />
			<rect x="30" y="4" width="30" height="30" fill={face} />
		</svg>
	);
}

const MISUSE: { art: ReactNode; ground?: string; text: string }[] = [
	{
		art: <Block className="size-16" style={{ transform: 'rotate(90deg)' }} />,
		text: 'Don’t rotate or mirror the mark. The extrusion always falls down and to the left.',
	},
	{
		art: <Block className="size-16" face={COBALT} />,
		text: 'Don’t recolor it. The face is rust and the extrusion is ink.',
	},
	{
		art: <Block className="size-16" face={INK} ext={RUST} />,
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
				<Block className="size-8" />
				<span
					style={{
						fontFamily: 'Georgia, "Times New Roman", serif',
						fontSize: 24,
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
				<Block className="size-9" />
			</span>
		),
		text: 'Don’t move the mark after the wordmark, or set another name beside it.',
	},
];

function Misuse() {
	return (
		<Part
			id="misuse"
			eyebrow="Misuse"
			title="What breaks it"
			lede="Real renderings of the common mistakes. If your artwork looks like one of these, start again from the files."
		>
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{MISUSE.map((m) => (
					<figure key={m.text} className="m-0 flex flex-col gap-2">
						<Stage ground={m.ground ?? PAPER} className="h-32">
							{m.art}
						</Stage>
						<figcaption className="flex gap-2 text-sm text-muted-foreground">
							<span aria-hidden className="font-mono text-foreground">
								✕
							</span>
							<span>{m.text}</span>
						</figcaption>
					</figure>
				))}
			</div>
		</Part>
	);
}

/* ---------- co-branding ---------- */

function PartnerPlaceholder({ color }: { color: string }) {
	return (
		<span
			className="flex shrink-0 items-center gap-1.5 sm:gap-2"
			style={{ color }}
			aria-label="Partner logo"
		>
			<svg viewBox="0 0 32 32" className="size-6 sm:size-9" aria-hidden="true">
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
			<span className="text-[18px] font-semibold tracking-tight sm:text-[26px]">
				Partner
			</span>
		</span>
	);
}

function CoBranding() {
	return (
		<Part
			id="co-branding"
			eyebrow="Co-branding"
			title="Side by side"
			lede="For joint launches, integration pages and partner listings. Send the artwork to us before it goes out."
		>
			<div className="grid gap-4">
				<Stage ground={PAPER} className="px-4 py-14 sm:px-6">
					<div className="flex items-center justify-center">
						<img
							src={svg('lockup-light')}
							alt="corsair.dev"
							className="h-6 shrink-0 sm:h-9"
						/>
						<span
							aria-hidden
							className="mx-3 h-8 w-px shrink-0 sm:mx-[18px] sm:h-12"
							style={{ background: '#c6c1b5' }}
						/>
						<PartnerPlaceholder color={INK} />
					</div>
				</Stage>
				<Stage ground={NIGHT} className="px-4 py-14 sm:px-6">
					<div className="flex items-center justify-center">
						<PartnerPlaceholder color={NIGHT_INK} />
						<span
							aria-hidden
							className="mx-3 h-8 w-px shrink-0 sm:mx-[18px] sm:h-12"
							style={{ background: '#3b3833' }}
						/>
						<img
							src={svg('lockup-dark')}
							alt="corsair.dev"
							className="h-6 shrink-0 sm:h-9"
						/>
					</div>
				</Stage>
			</div>
			<Rules
				items={[
					'Match heights: the partner’s logo is as tall as the Block mark. Neither one is larger.',
					'A 1 px hairline between them in Joint, with half a mark of space on each side. No plus, ×, slash or bar.',
					'Corsair goes first on Corsair’s material; the partner goes first on theirs.',
					'Treat both logos the same way: both in full color, or both in one color.',
					<>
						Both sides approve co-branded artwork before it ships. Send it to{' '}
						<a
							href={`mailto:${CONTACT}`}
							className="underline underline-offset-4"
						>
							{CONTACT}
						</a>
						.
					</>,
				]}
			/>
		</Part>
	);
}

/* ---------- badges ---------- */

const BADGES: {
	slug: string;
	label: string;
	who: ReactNode;
	href: string;
	w: number;
}[] = [
	{
		slug: 'built-with',
		label: 'Built with corsair.dev',
		who: (
			<>
				For apps, agents and products built on the Corsair SDK or Corsair Cloud.
				Add yours to{' '}
				<a href="/built-with" className="underline underline-offset-4">
					Built with Corsair
				</a>
				.
			</>
		),
		href: `${SITE}/?utm_source=badge&utm_medium=built-with`,
		w: 202,
	},
	{
		slug: 'works-with',
		label: 'Works with corsair.dev',
		who: 'For apps in the Corsair catalog, and for agents and MCP clients that connect through Corsair.',
		href: `${SITE}/?utm_source=badge&utm_medium=works-with`,
		w: 214,
	},
];

function badgeSnippet(b: (typeof BADGES)[number]) {
	return `<a href="${b.href}"><picture><source media="(prefers-color-scheme: dark)" srcset="${SITE}${svg(`badge-${b.slug}-dark`)}"><img alt="${b.label}" src="${SITE}${svg(`badge-${b.slug}-light`)}" height="31"></picture></a>`;
}

function Badges() {
	return (
		<Part
			id="badges"
			eyebrow="Badges"
			title="Show you’re on it"
			lede="Badges for READMEs, docs and partner pages. The snippet switches to the dark badge in dark mode, on GitHub too."
		>
			{BADGES.map((b) => (
				<div key={b.slug} className="flex flex-col gap-3">
					<div className="grid sm:grid-cols-2">
						<Stage
							ground="#ffffff"
							className="h-28 border-r-0 max-sm:border-b-0"
						>
							<img
								src={svg(`badge-${b.slug}-light`)}
								alt={b.label}
								width={b.w}
								height={31}
							/>
						</Stage>
						<Stage ground="#0d1117" className="h-28">
							<img
								src={svg(`badge-${b.slug}-dark`)}
								alt={b.label}
								width={b.w}
								height={31}
							/>
						</Stage>
					</div>
					<div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
						<p className="max-w-[560px] text-[15px] text-muted-foreground">
							<strong className="font-semibold text-foreground">
								{b.label}.
							</strong>{' '}
							{b.who}
						</p>
						<span className="flex gap-4 font-mono text-xs text-muted-foreground">
							Light <Downloads name={`badge-${b.slug}-light`} />
							<span aria-hidden>·</span>
							Dark <Downloads name={`badge-${b.slug}-dark`} />
						</span>
					</div>
					<div className="flex flex-col gap-2 border border-border bg-muted p-3">
						<div className="flex items-center justify-between gap-3">
							<span className="eyebrow">HTML or Markdown</span>
							<CopyButton text={badgeSnippet(b)} label={`${b.label} snippet`} />
						</div>
						<pre
							translate="no"
							className="overflow-x-auto font-mono text-xs leading-relaxed whitespace-pre-wrap break-all text-foreground/85"
						>
							{badgeSnippet(b)}
						</pre>
					</div>
				</div>
			))}
		</Part>
	);
}

/* ---------- system ---------- */

function Name() {
	const ok = 'font-mono text-success';
	const no = 'font-mono text-muted-foreground';
	return (
		<Part
			id="name"
			eyebrow="Name"
			title="How to write it"
			lede="In a sentence the company and the product are Corsair. corsair.dev is the wordmark, and the address."
		>
			<div className="grid gap-4 md:grid-cols-2">
				<div className="flex flex-col gap-3 border-t-2 border-foreground bg-muted p-5">
					<p className="flex gap-3">
						<span className={ok} aria-hidden>
							✓
						</span>
						<span>
							<strong className="font-semibold">Corsair</strong>{' '}
							<span className="text-muted-foreground">
								in running text: “Corsair connects your agent to 1,000+ apps.”
							</span>
						</span>
					</p>
					<p className="flex gap-3">
						<span className={ok} aria-hidden>
							✓
						</span>
						<span>
							<span className="wm">
								corsair<span className="dot">.</span>dev
							</span>{' '}
							<span className="text-muted-foreground">
								for the wordmark and the web address, always lowercase. On signs
								set in capitals: CORSAIR.DEV.
							</span>
						</span>
					</p>
				</div>
				<div className="flex flex-col gap-3 border-t-2 border-border bg-muted p-5">
					<p className="flex gap-3">
						<span className={no} aria-hidden>
							✕
						</span>
						<span className="text-muted-foreground">
							CORSAIR in running text · Corsair.dev · Corsair AI · CorsairAI ·
							Corsair Labs
						</span>
					</p>
					<p className="flex gap-3">
						<span className={no} aria-hidden>
							✕
						</span>
						<span className="text-muted-foreground">
							A product name beside the wordmark. Hub, Corsair Cloud and the
							Corsair SDK are named in text, not in the lockup.
						</span>
					</p>
				</div>
			</div>
			<Rules
				items={[
					'Other companies share the name. On first mention in press or on a partner page, add the address or what we do: “Corsair (corsair.dev)” or “Corsair, the MCP gateway”.',
					'Products: Hub (hub.corsair.dev), where people connect apps and set rules; Corsair Cloud, the hosted runtime; the Corsair SDK, open source on npm as corsair.',
				]}
			/>
		</Part>
	);
}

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
		{ name: 'Rust, light grounds', hex: RUST },
		{ name: 'Rust, dark grounds', hex: NIGHT_RUST },
		{ name: 'Ink, light grounds', hex: INK },
		{ name: 'Ink, dark grounds', hex: NIGHT_INK },
		{ name: 'White, one color', hex: PAPER },
	];
	return (
		<Part
			id="color"
			eyebrow="Color"
			title="Concrete and one red"
			lede="Warm mineral grounds, ink for type, and rust red only where something needs doing. Light is Terminal day; dark is Night concrete. Click a value to copy it."
		>
			<div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{PALETTE.map((p) => (
					<Swatch key={p.token} {...p} />
				))}
			</div>
			<div className="flex flex-col gap-2">
				<span className="eyebrow">Proportion</span>
				<div
					className="flex h-10 border border-border"
					aria-label="Paper about 60%, concrete 22%, ink 15%, rust 3%"
				>
					<span style={{ flex: 60, background: PAPER }} />
					<span style={{ flex: 22, background: '#e3e0d8' }} />
					<span style={{ flex: 15, background: INK }} />
					<span style={{ flex: 3, background: RUST }} />
				</div>
				<p className="font-mono text-xs text-muted-foreground">
					paper and concrete ~80% · ink ~15% · rust under 3%
				</p>
			</div>
			<div className="overflow-x-auto border border-border">
				<table className="w-full min-w-[480px] border-collapse text-left text-sm">
					<thead>
						<tr className="border-b border-border bg-muted">
							<th className="px-4 py-3 font-medium">Logo colors</th>
							<th className="px-4 py-3 font-medium">HEX</th>
							<th className="px-4 py-3 font-medium">RGB</th>
						</tr>
					</thead>
					<tbody className="text-muted-foreground">
						{logoColors.map((c) => (
							<tr key={c.name} className="border-b border-border last:border-0">
								<td className="px-4 py-3 text-foreground">
									<span className="flex items-center gap-2.5">
										<span
											aria-hidden
											className="size-3.5 border border-border"
											style={{ background: c.hex }}
										/>
										{c.name}
									</span>
								</td>
								<td className="px-4 py-3 font-mono text-xs uppercase">
									{c.hex}
								</td>
								<td className="px-4 py-3 font-mono text-xs">{rgb(c.hex)}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<Rules
				items={[
					'One red per screen: rust marks the single most important action, or the single thing that is broken.',
					'Never pure black (#000) or pure white (#fff) as a ground.',
					'Status reuses the palette and always has a label: Healthy in Bear Run, Syncing in amber, Failing in rust, Archived in fieldstone.',
					'No gradients, glass or glows.',
				]}
			/>
		</Part>
	);
}

const FACES = [
	{
		name: 'Michroma',
		job: 'Display and signs',
		weights: 'Regular 400',
		className: 'font-display',
		sample: 'INTEGRATIONS · GATE B4',
		use: 'The wordmark, headings, and signs: uppercase, wide tracking, three words or fewer.',
		never: 'Body copy, buttons, fields or anything set below 11 px.',
		url: 'https://fonts.google.com/specimen/Michroma',
	},
	{
		name: 'Manrope',
		job: 'Body and controls',
		weights: '400 · 500 · 600',
		className: 'font-sans',
		sample: 'Connect every app to your agent.',
		use: 'Everything people read and every control: copy, buttons, fields, tabs, table heads. Sentence case.',
		never: 'The wordmark or signs.',
		url: 'https://fonts.google.com/specimen/Manrope',
	},
	{
		name: 'IBM Plex Mono',
		job: 'Data',
		weights: '400 · 500',
		className: 'font-mono',
		sample: 'ada.lug.dev/work · 14:02:51',
		use: 'IDs, timestamps, code, URLs, and numbers in tables.',
		never: 'Running prose or headings.',
		url: 'https://fonts.google.com/specimen/IBM+Plex+Mono',
	},
] as const;

// The sizes corsair.dev ships ((site)/site.css: .wordmark + .wm, .pg h1, h2, h3, .eyebrow, body).
// Where hub's DESIGN.md gives a fixed size, the site uses a fluid one; the site wins here.
const SCALE = [
	{
		role: 'Wordmark / hero',
		spec: '30–80 fluid · +5% · Michroma, lowercase',
		cls: 'font-display text-[clamp(30px,6.4vw,80px)] tracking-[0.05em] leading-none',
		text: (
			<>
				corsair<span className="text-primary">.</span>dev
			</>
		),
	},
	{
		role: 'Page title / H1',
		spec: '24–38 fluid · +6% · Michroma, caps',
		cls: 'font-display text-[clamp(24px,3.4vw,38px)] uppercase tracking-[0.06em] leading-[1.2]',
		text: 'Pricing',
	},
	{
		role: 'Section / H2',
		spec: '20–26 fluid · +12% · Michroma, caps',
		cls: 'font-display text-[clamp(20px,2.4vw,26px)] uppercase tracking-[0.12em]',
		text: 'How it works',
	},
	{
		role: 'Card title / H3',
		spec: '13 · +16% · Michroma, caps',
		cls: 'font-display text-[13px] uppercase tracking-[0.16em]',
		text: 'Webhooks',
	},
	{
		role: 'Sign / label',
		spec: '11 · +22% · Michroma, caps',
		cls: 'font-display text-[11px] uppercase tracking-[0.22em]',
		text: 'Gate B4',
	},
	{
		role: 'Body',
		spec: '16 / 1.55 · Manrope 400',
		cls: 'font-sans text-base leading-[1.55]',
		text: 'The size everything else is judged against.',
	},
	{
		role: 'Small',
		spec: '14 / 1.5 · Manrope 400',
		cls: 'font-sans text-sm leading-normal',
		text: 'Captions, helper text, dense tables.',
	},
	{
		role: 'Mono / data',
		spec: '12–13.5 · IBM Plex Mono 400',
		cls: 'font-mono text-[13px]',
		text: 'run_01HZX4 · 2026-12-11',
	},
] as const;

function Type() {
	return (
		<Part
			id="type"
			eyebrow="Type"
			title="Three faces"
			lede="All three are free on Google Fonts under the SIL Open Font License."
		>
			<div className="grid gap-4 lg:grid-cols-3">
				{FACES.map((f) => (
					<div
						key={f.name}
						className="flex flex-col gap-4 border-t-2 border-foreground bg-muted p-5"
					>
						<span className="eyebrow">{f.job}</span>
						<p className={`${f.className} text-2xl text-foreground`}>
							{f.name}
						</p>
						<p className="-mt-3 font-mono text-xs text-muted-foreground">
							{f.weights}
						</p>
						<p className={`${f.className} text-[15px] text-foreground/85`}>
							{f.sample}
						</p>
						<p className="text-sm text-muted-foreground">
							<strong className="font-semibold text-foreground">Use for</strong>{' '}
							{f.use}
						</p>
						<p className="text-sm text-muted-foreground">
							<strong className="font-semibold text-foreground">
								Never for
							</strong>{' '}
							{f.never}
						</p>
						<a
							href={f.url}
							className={`${fileLink} mt-auto self-start`}
							target="_blank"
							rel="noopener noreferrer"
						>
							{f.name} on Google Fonts
						</a>
					</div>
				))}
			</div>
			<div className="border border-border">
				{SCALE.map((s) => (
					<div
						key={s.role}
						className="grid gap-1 border-b border-border px-4 py-4 last:border-0 md:grid-cols-[180px_minmax(0,1fr)] md:items-baseline md:gap-6"
					>
						<div className="flex flex-col">
							<span className="text-sm text-foreground">{s.role}</span>
							<span className="font-mono text-[11px] text-muted-foreground">
								{s.spec}
							</span>
						</div>
						<span className={`${s.cls} min-w-0 truncate text-foreground`}>
							{s.text}
						</span>
					</div>
				))}
			</div>
			<p className="text-sm text-muted-foreground">
				Fallbacks: Michroma to Eurostile or Arial Black; Manrope to Helvetica
				Neue or Arial; IBM Plex Mono to ui-monospace or Menlo.
			</p>
		</Part>
	);
}

function Extrusion() {
	return (
		<Part
			id="extrusion"
			eyebrow="Extrusion"
			title="Depth and blocks"
			lede="The brand has one kind of depth: a hard 45° extrusion, down and to the left, in ink. Flat red, amber and blue blocks standing on it are the loud voice, kept for launches and big moments."
		>
			<div className="grid gap-4 md:grid-cols-2">
				<Stage ground="var(--background)" className="h-64 px-8">
					<div
						className="w-full max-w-[260px] border border-foreground bg-background p-5"
						style={{ boxShadow: 'var(--ext-8)' }}
					>
						<p className="eyebrow mb-2">Launch</p>
						<p className="text-[15px] text-foreground">
							A feature card on an 8 px extrusion.
						</p>
					</div>
				</Stage>
				<Stage ground="var(--background)" className="h-64 overflow-hidden px-8">
					<div className="w-full max-w-[340px] pl-6 [&_.poster-blocks]:w-full!">
						<PosterBlocks />
					</div>
				</Stage>
			</div>
			<div className="flex flex-col gap-2 border border-border bg-muted p-3">
				<div className="flex items-center justify-between gap-3">
					<span className="eyebrow">CSS · 4 px</span>
					<CopyButton text={EXTRUSION_CSS} label="extrusion CSS" />
				</div>
				<pre
					translate="no"
					className="overflow-x-auto font-mono text-xs leading-relaxed text-foreground/85"
				>
					{EXTRUSION_CSS}
				</pre>
			</div>
			<Rules
				items={[
					'Always down and to the left, always ink, never blurred. Build it from stacked 1 px shadows.',
					'Depth by use: 3 px for a hover on the logo, 4 px for badges and stickers, 8 px for feature cards, 16 px for illustrations.',
					'At most one group of blocks per surface, all extruded the same way.',
					'Never on product UI: controls, menus, dialogs, tables or settings.',
				]}
			/>
		</Part>
	);
}

const EXTRUSION_CSS =
	'box-shadow: -1px 1px 0 #16181b, -2px 2px 0 #16181b, -3px 3px 0 #16181b, -4px 4px 0 #16181b;';

/* ---------- company ---------- */

const BOILERPLATE = [
	{
		label: 'One line',
		text: 'Corsair gives every AI agent one MCP URL for all of a person’s apps.',
	},
	{
		label: 'Short',
		text: 'Corsair is an MCP gateway. Connect Gmail, Slack, GitHub, Notion and 1,000+ other apps once, then paste one URL into Claude, ChatGPT, Cursor, Codex or any MCP client. Every change an agent makes follows the rules you set. Corsair is backed by Y Combinator.',
	},
	{
		label: 'Long',
		text: 'Corsair is an MCP gateway: one URL, such as yourname.lug.dev/work, that connects any AI agent to Gmail, Slack, GitHub, Notion and 1,000+ other apps. People connect their apps once and add the URL to Claude, ChatGPT, Cursor, Codex or any MCP client; each URL has a mode that decides what an agent may do without asking. Every connected account is encrypted with its own key, and agents never see a token. Developers can build the same integrations into their own products with the open-source Corsair SDK (Apache 2.0) or Corsair Cloud. Corsair is backed by Y Combinator.',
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
		<Part
			id="about"
			eyebrow="About Corsair"
			title="In a few words"
			lede="Copy for listings, partner pages and articles. Use it as written, or shorten it; keep the facts as they are."
		>
			<div className="flex flex-col gap-4">
				{BOILERPLATE.map((b) => (
					<div
						key={b.label}
						className="flex flex-col gap-3 border border-border p-5"
					>
						<div className="flex items-center justify-between gap-3">
							<span className="eyebrow">{b.label}</span>
							<CopyButton
								text={b.text}
								label={`${b.label.toLowerCase()} description`}
							/>
						</div>
						<p className="text-[15px] leading-relaxed text-foreground/90">
							{b.text}
						</p>
					</div>
				))}
			</div>
			<div className="overflow-x-auto border border-border">
				<table className="w-full border-collapse text-left text-sm">
					<tbody>
						{FACTS.map((f) => (
							<tr key={f.k} className="border-b border-border last:border-0">
								<th
									scope="row"
									className="w-[38%] bg-muted px-4 py-3 font-normal text-muted-foreground sm:w-[200px]"
								>
									{f.k}
								</th>
								<td className="px-4 py-3 text-foreground [&_a]:underline [&_a]:underline-offset-4">
									{f.v}
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Part>
	);
}

function Closing() {
	return (
		<footer className="mb-16 border-t-2 border-foreground pt-6">
			<div className="flex flex-col gap-2 text-sm text-muted-foreground md:flex-row md:items-baseline md:justify-between">
				<p>
					The Block mark, the corsair.dev wordmark and the lockup belong to
					Corsair. Use them as supplied.
				</p>
				<p className="font-mono text-xs">Version 1.0 · December 2026</p>
			</div>
			<p className="mt-3 text-sm text-muted-foreground">
				Co-branding, press or anything not covered here:{' '}
				<a
					href={`mailto:${CONTACT}`}
					className="text-foreground underline underline-offset-4"
				>
					{CONTACT}
				</a>
			</p>
		</footer>
	);
}
