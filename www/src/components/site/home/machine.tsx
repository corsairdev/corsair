'use client';

import { useEffect, useRef, useState } from 'react';
import { AGENT_SIGNUP_URL, MCP_URL, SKILL_URL } from '@/lib/site-links';
import { Copy } from '../kit/controls';
import { calm } from '../kit/motion';
import { prompt } from '../shell/products';

export const TEXT = '/index.md';

const places: [label: string, address: string, href?: string][] = [
	['MCP address', MCP_URL],
	['Setup with you', SKILL_URL, '/skill.md'],
	['Setup without you', AGENT_SIGNUP_URL, '/auth.md'],
	['All pages as text', 'https://corsair.dev/llms.txt', '/llms.txt'],
];

/** What an agent needs to connect, in place of the form. */
export function Brief() {
	return (
		<div className="mc-brief">
			<p>
				This side is for your agent. Give it this line, and it does the setup
				with you.
			</p>
			<Copy text={prompt} />
			<dl>
				{places.map(([label, address, href]) => (
					<div key={address}>
						<dt>{label}</dt>
						<dd>
							{href ? (
								<a href={href}>{address.replace('https://', '')}</a>
							) : (
								address
							)}
						</dd>
					</div>
				))}
			</dl>
		</div>
	);
}

const WIDE = 224;
const HIGH = 186;
// The same as in machine.css: a canvas does not follow the stylesheet.
const dark = '#0f1012';
const light = '#ebe7dd';
const glow = '#ff9866';
// Who is in the hall when a machine looks: one pixel for each letter.
const claude = [
	'  ##########  ',
	'  ##########  ',
	'  # ###### #  ',
	'### ###### ###',
	'##############',
	'  ##########  ',
	'   # #  # #   ',
	'   # #  # #   ',
];
const claw = [
	' ##     ## ',
	'# #     # #',
	'###     ###',
	' # ##### # ',
	'  ## # ##  ',
	'  #######  ',
	'   #####   ',
	'  # # # #  ',
];
const digits: Record<string, string[]> = {
	0: ['###', '# #', '# #', '# #', '###'],
	1: [' # ', '## ', ' # ', ' # ', '###'],
	2: ['###', '  #', '###', '#  ', '###'],
};

/** The hall of the station, one pixel at a time. The clock shows your time. */
export function PixelStation() {
	const canvas = useRef<HTMLCanvasElement>(null);
	useEffect(() => {
		const pen = canvas.current?.getContext('2d');
		if (!pen) return;
		const dot = (x: number, y: number) =>
			pen.fillRect(Math.round(x), Math.round(y), 1, 1);
		const stamp = (rows: string[], x: number, y: number) =>
			rows.forEach((row, j) =>
				Array.from(row).forEach((c, i) => c === '#' && dot(x + i, y + j)),
			);
		const hand = (turn: number, length: number, colour: string) => {
			pen.fillStyle = colour;
			const angle = turn * 2 * Math.PI;
			for (let r = 0; r <= length; r++)
				dot(111.5 + r * Math.sin(angle), 96.5 - r * Math.cos(angle));
		};
		let step = 0;
		const draw = () => {
			pen.clearRect(0, 0, WIDE, HIGH);
			for (const [x, name] of [
				[48, '01'],
				[161, '02'],
			] as const) {
				pen.fillStyle = glow;
				pen.fillRect(x, 113, 15, 11);
				pen.fillStyle = dark;
				stamp(digits[name[0]], x + 4, 116);
				stamp(digits[name[1]], x + 8, 116);
			}
			const now = new Date();
			const s = now.getSeconds();
			const m = now.getMinutes() + s / 60;
			hand(((now.getHours() % 12) + m / 60) / 12, 5, light);
			hand(m / 60, 8, light);
			hand(s / 60, 8, glow);
			// They walk up and down the platform, a pixel at a time.
			const walk = (long: number, from: number) => {
				const at = (step + from) % (2 * long);
				return at < long ? at : 2 * long - at;
			};
			pen.fillStyle = glow;
			stamp(claude, 86 + walk(34, 12), 152 - (step % 2));
			pen.fillStyle = light;
			stamp(claw, 104 + walk(26, 0), 166 - ((step + 1) % 2));
		};
		draw();
		const still = calm();
		const timer = setInterval(
			() => {
				if (!still) step++;
				draw();
			},
			still ? 1000 : 260,
		);
		return () => clearInterval(timer);
	}, []);
	return (
		<div
			className="mc-station"
			role="img"
			aria-label="The station in pixels, with a clock that runs. The people are gone and two AI agents walk on the platform."
		>
			<canvas ref={canvas} width={WIDE} height={HIGH} />
		</div>
	);
}

const kind = (line: string, top: boolean) => {
	if (top || line.startsWith('```')) return 'dim';
	if (line.startsWith('#')) return 'head';
	return line.startsWith('>') ? 'said' : undefined;
};
const address = /(https?:\/\/[^\s"),]*[\w/-])/;

/** The whole page as an agent reads it. It loads when somebody asks for it. */
export function PageText() {
	const [text, setText] = useState('');
	const [failed, setFailed] = useState(false);
	useEffect(() => {
		fetch(TEXT)
			.then((page) => (page.ok ? page.text() : Promise.reject()))
			.then(setText, () => setFailed(true));
	}, []);
	const lines = text.trim().split('\n');
	const front = lines.indexOf('---', 1);
	return (
		<section className="mc-text" aria-label="This page as text">
			<div>
				<a href={TEXT}>corsair.dev{TEXT}</a>
				{text && <Copy label="Copy all" text={text} />}
			</div>
			<pre aria-busy={!text && !failed}>
				{failed
					? 'The text did not load. Open the link above.'
					: lines.map((line, i) => (
							// The text never changes, so a line's number is its name.
							<span key={i} data-kind={kind(line, i <= front)}>
								{line.split(address).map((part, j) =>
									j % 2 ? (
										<a key={j} href={part}>
											{part}
										</a>
									) : (
										part
									),
								)}
								{'\n'}
							</span>
						))}
			</pre>
		</section>
	);
}
