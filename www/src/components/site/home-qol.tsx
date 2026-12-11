'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';

/**
 * What else you get: the things a plain MCP server can't do for you. A list
 * on the left, one open at a time, and a wordless animation on the right in
 * the engineering section's vocabulary (same 160 × 96 stage, same fills).
 *
 * The open item's rust line fills over EVERY_MS and its animationend moves
 * to the next, so there is no timer: hover or focus pauses the line, and with
 * reduced motion the line doesn't run, so nothing cycles. Keyframes are in
 * site.css under "what else you get".
 */

const EVERY_MS = 6000;

const ITEMS = [
	{
		id: 'move',
		label: 'One URL',
		title: 'Take your URL anywhere',
		body: 'Move your one MCP URL between agents as you switch what you’re working on. Your connected apps come with it.',
		Art: MoveArt,
	},
	{
		id: 'accounts',
		label: 'Accounts',
		title: 'Sign in more than once',
		body: 'Connect the same app as many times as you need. Several Gmail accounts, several calendars, all behind one URL.',
		Art: AccountsArt,
	},
	{
		id: 'sharing',
		label: 'Sharing',
		title: 'Share one integration',
		body: 'Your team pays for one seat but several people need it? Connect it once and share it, so everyone’s agent can use it.',
		Art: ShareArt,
	},
	{
		id: 'permissions',
		label: 'Permissions',
		title: 'Decide what each app may do',
		body: 'Give each integration its own permission level. Make Docs read-only, or have your calendar ask you before it sends an invite.',
		Art: PermissionsArt,
	},
	{
		id: 'apis',
		label: 'Pay-per-use APIs',
		title: 'Call paid APIs from Corsair',
		body: 'Parse a PDF, watch a webpage for changes or enrich a contact, straight from Corsair. We store the results, so you don’t have to fetch them again.',
		Art: ApisArt,
	},
] as const;

export function HomeQol() {
	const [at, setAt] = useState(0);
	const [paused, setPaused] = useState(false);
	const { Art, title } = ITEMS[at];

	return (
		<div
			className="qol"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
			onFocus={() => setPaused(true)}
			onBlur={() => setPaused(false)}
		>
			<div className="qol-list" role="tablist" aria-orientation="vertical">
				{ITEMS.map((item, i) => {
					const open = i === at;
					return (
						<div key={item.id} className={`qol-item${open ? ' open' : ''}`}>
							<button
								type="button"
								role="tab"
								id={`qol-tab-${item.id}`}
								aria-selected={open}
								aria-controls="qol-stage"
								onClick={() => setAt(i)}
							>
								<span className="qol-label">
									<b>{String(i + 1).padStart(2, '0')}</b> {item.label}
								</span>
								<h3>{item.title}</h3>
							</button>
							<div className="qol-body">
								<p>{item.body}</p>
							</div>
							{open ? (
								<i
									key={at}
									className="qol-line"
									style={
										{
											animationDuration: `${EVERY_MS}ms`,
											animationPlayState: paused ? 'paused' : 'running',
										} as CSSProperties
									}
									onAnimationEnd={() => setAt((a) => (a + 1) % ITEMS.length)}
								/>
							) : null}
						</div>
					);
				})}
			</div>

			<div
				className="qol-stage"
				id="qol-stage"
				role="tabpanel"
				aria-labelledby={`qol-tab-${ITEMS[at].id}`}
			>
				{/* keyed so each scene starts from its first frame */}
				<svg
					key={at}
					viewBox="0 0 160 96"
					className="eng-svg qol-svg"
					role="img"
					aria-label={title}
				>
					<Art />
				</svg>
			</div>
		</div>
	);
}

const delay = (s: number) => ({ animationDelay: `${s}s` }) as CSSProperties;

/**
 * One URL: a rust capsule, the URL, steps along three agents (square,
 * circle, triangle), its guide dropping to whichever one it's in.
 */
function MoveArt() {
	return (
		<>
			<line x1={6} y1={70} x2={154} y2={70} className="guide still" />
			<rect x={21} y={58} width={18} height={18} className="ink" />
			<circle cx={80} cy={67} r={9.5} className="ink" />
			<polygon points="120,77 140,77 130,58" className="ink" />
			<g className="qm-url">
				<line x1={30} y1={30} x2={30} y2={54} className="guide" />
				<rect x={12} y={20} width={36} height={10} rx={5} className="acc" />
			</g>
		</>
	);
}

/**
 * Accounts: one app (the rust square), and three accounts that stretch out
 * from it one after another, each holding its own person (a paper dot).
 */
function AccountsArt() {
	return (
		<>
			<line x1={44} y1={6} x2={44} y2={90} className="guide still" />
			<rect x={14} y={37} width={22} height={22} className="acc" />
			{[22, 43, 64].map((y, i) => (
				<g key={y} className="qa-row" style={delay(0.15 + i * 0.35)}>
					<line x1={36} y1={48} x2={52} y2={y + 5} className="guide" />
					<rect x={52} y={y} width={92} height={10} rx={5} className="ink" />
					<circle cx={60 + i * 14} cy={y + 5} r={2.4} className="pap" />
				</g>
			))}
		</>
	);
}

/**
 * Sharing: one seat (the rust square) and three people. A small copy of the
 * seat slides out to each person in turn and stays, then all three return.
 */
function ShareArt() {
	return (
		<>
			<rect x={22} y={36} width={24} height={24} className="acc" />
			{[22, 48, 74].map((y, i) => (
				<g key={y}>
					<circle cx={128} cy={y} r={9} className="ink" />
					<rect
						x={30}
						y={44}
						width={8}
						height={8}
						className="acc qs-seat"
						style={
							{
								'--y': `${y - 48}px`,
								'--o': `${0.2 + i * 0.45}s`,
							} as CSSProperties
						}
					/>
				</g>
			))}
		</>
	);
}

/**
 * Permissions: three lanes. Read-only stops a write at an ink wall; ask
 * first holds it at an amber gate that blinks, then lifts; the last lane
 * lets it through.
 */
function PermissionsArt() {
	const lanes = [24, 48, 72];
	return (
		<>
			{lanes.map((y) => (
				<line key={y} x1={8} y1={y} x2={152} y2={y} className="guide still" />
			))}
			<rect x={98} y={15} width={4} height={18} className="ink" />
			<rect x={98} y={39} width={4} height={18} className="acc2 qp-gate" />
			<rect x={10} y={20} width={8} height={8} className="acc3 qp-stop" />
			<rect x={10} y={44} width={8} height={8} className="acc3 qp-ask" />
			<rect x={10} y={68} width={8} height={8} className="acc3 qp-free" />
		</>
	);
}

/**
 * Pay-per-use APIs: a call goes out to the API (blue) and comes back, and as
 * it lands the store's halftone ripples, keeping the result.
 */
function ApisArt() {
	const dots = [];
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 5; c++) {
			const cx = 114 + c * 8;
			const cy = 64 + r * 8;
			dots.push(
				<circle
					key={`${r}${c}`}
					cx={cx}
					cy={cy}
					r={1.6}
					className="ink qa-dot"
					style={
						{
							'--o': `${(Math.hypot(cx - 110, cy - 70) * 0.012).toFixed(2)}s`,
						} as CSSProperties
					}
				/>,
			);
		}
	return (
		<>
			<rect x={116} y={14} width={22} height={22} className="acc3" />
			{dots}
			<circle cx={26} cy={48} r={12} className="ink" />
			<rect x={22} y={44} width={8} height={8} className="acc2 qa-call" />
		</>
	);
}
