'use client';

import { ArrowRight, Copy } from '@phosphor-icons/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Mark } from '@/components/site/brand';

import './type-specimen.css';

export const TYPE_SETS = [
	{
		id: 'michroma',
		name: 'Michroma',
		note: 'Today: Michroma display, Manrope copy, Plex Mono data. One weight for every headline.',
	},
	{
		id: 'archivo',
		name: 'Archivo Expanded',
		note: 'Archivo at 125% width keeps Michroma’s wide, airport-sign stance but has real weights; normal width for copy; Martian Mono for data. Michroma stays in the logo only.',
	},
	{
		id: 'overpass',
		name: 'Overpass',
		note: 'Overpass is drawn from Highway Gothic, the US road-sign face: wayfinding type that reads plain and civic, not sci-fi. Overpass Mono for data.',
	},
	{
		id: 'shoulders',
		name: 'Big Shoulders',
		note: 'Big Shoulders comes from Chicago’s civic signage: tall, condensed capitals like a terminal’s gate signs. Public Sans (the US government’s face) for copy.',
	},
] as const;

export const COLOR_SETS = [
	{
		id: 'paper',
		name: 'Paper',
		note: 'Today’s proportions: terminal white and concrete, ink type, red under 3%.',
	},
	{
		id: 'blue',
		name: 'Bauhaus blue',
		note: 'Committed: one palette color floods the section, the way boat.dev uses its blue. Flap white type, amber data, one rust action.',
	},
	{
		id: 'board',
		name: 'Board',
		note: 'Committed on the departure-board black: flap white type, amber data, one rust action.',
	},
] as const;

type TypeId = (typeof TYPE_SETS)[number]['id'];
type ColorId = (typeof COLOR_SETS)[number]['id'];

const CALLS = [
	['09:41', 'CLAUDE', 'GMAIL', 'messages.list', 'DEPARTED'],
	['09:41', 'CLAUDE', 'SLACK', 'messages.post', 'DEPARTED'],
	['09:42', 'CURSOR', 'STRIPE', 'refunds.create', 'HOLDING'],
] as const;

/**
 * A review page, not a design: one hero and one section rendered in each type
 * set and color strategy so they can be compared side by side. The choice
 * lives in the URL (?type=&color=) so a combination can be sent as a link.
 */
export function TypeSpecimen() {
	const params = useSearchParams();
	const router = useRouter();
	const pathname = usePathname();
	const type = (TYPE_SETS.find((t) => t.id === params.get('type'))?.id ??
		'michroma') as TypeId;
	const color = (COLOR_SETS.find((c) => c.id === params.get('color'))?.id ??
		'paper') as ColorId;
	const set = (key: 'type' | 'color', value: string) => {
		const next = new URLSearchParams(params.toString());
		next.set(key, value);
		router.replace(`${pathname}?${next.toString()}`, { scroll: false });
	};
	const typeSet = TYPE_SETS.find((t) => t.id === type)!;
	const colorSet = COLOR_SETS.find((c) => c.id === color)!;

	return (
		<div className="ts" data-type={type} data-color={color}>
			<div className="ts-controls" role="group" aria-label="Type and color">
				<div className="ts-control">
					<span className="ts-control-label">Type</span>
					<div className="ts-seg">
						{TYPE_SETS.map((t) => (
							<button
								key={t.id}
								type="button"
								aria-pressed={t.id === type}
								onClick={() => set('type', t.id)}
							>
								{t.name}
							</button>
						))}
					</div>
				</div>
				<div className="ts-control">
					<span className="ts-control-label">Color</span>
					<div className="ts-seg">
						{COLOR_SETS.map((c) => (
							<button
								key={c.id}
								type="button"
								aria-pressed={c.id === color}
								onClick={() => set('color', c.id)}
							>
								{c.name}
							</button>
						))}
					</div>
				</div>
				<p className="ts-why">
					{typeSet.note} {colorSet.note}
				</p>
			</div>

			<header className="ts-top">
				<span className="ts-brand">
					<Mark className="ts-mark" />
					<span className="ts-wordmark">
						corsair<span>.</span>dev
					</span>
				</span>
				<nav className="ts-nav">
					<span>Integrations</span>
					<span>Skills</span>
					<span>Pricing</span>
					<span>Docs</span>
				</nav>
			</header>

			<section className="ts-hero">
				<div className="ts-copy">
					<p className="ts-sign">Departures · 1,000+ apps</p>
					<h1 className="ts-h1">One MCP URL for every app and agent</h1>
					<p className="ts-lede">
						Your agent reads, writes and files across every app you use. Paste
						one URL into Claude, ChatGPT, Cursor or Codex. It asks before
						anything it can’t undo.
					</p>
					<div className="ts-actions">
						<span className="ts-cta">
							Get started free
							<ArrowRight size={16} weight="bold" aria-hidden />
						</span>
						<span className="ts-prompt">
							<code>Set me up with Corsair: corsair.dev/skill.md</code>
							<span className="ts-copybtn">
								<Copy size={14} aria-hidden />
								Copy
							</span>
						</span>
					</div>
				</div>
				<div className="ts-art" aria-hidden>
					<svg viewBox="0 0 300 220" className="ts-blocks">
						{[
							[90, 20, 'a'],
							[170, 20, 'b'],
							[130, 100, 'c'],
						].map(([x, y, k]) => {
							const s = 70;
							const X = Number(x);
							const Y = Number(y);
							const ext = [
								[X, Y],
								[X, Y + s],
								[X + s, Y + s],
								[X + s - 34, Y + s + 34],
								[X - 34, Y + s + 34],
								[X - 34, Y + 34],
							]
								.map((p) => p.join(','))
								.join(' ');
							return (
								<g key={String(k)}>
									<polygon points={ext} className="ts-ext" />
									<rect
										x={X}
										y={Y}
										width={s}
										height={s}
										className={`ts-b${k}`}
									/>
								</g>
							);
						})}
					</svg>
					<div className="ts-board">
						<div className="ts-board-head">
							<span>Time</span>
							<span>Agent</span>
							<span>To</span>
							<span>Call</span>
							<span>Status</span>
						</div>
						{CALLS.map((row) => (
							<div key={row.join()} className="ts-board-row">
								{row.map((cell, i) => (
									<span
										key={`${i}-${cell}`}
										data-hold={i === 4 && cell === 'HOLDING' ? true : undefined}
									>
										{cell}
									</span>
								))}
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="ts-section">
				<div className="ts-num">
					<span className="ts-big">1,000+</span>
					<span className="ts-sign">Apps on one URL</span>
				</div>
				<div className="ts-body">
					<h2 className="ts-h2">You decide what runs on its own</h2>
					<p>
						Reads and writes run. Anything your agent can’t undo, like a refund
						or a merge, waits for your OK. Corsair holds every key; the agent
						never sees a token.
					</p>
					<ul className="ts-modes">
						<li>
							<b>Read</b> Only looks
						</li>
						<li>
							<b>Strict</b> Every change asks
						</li>
						<li data-on>
							<b>Cautious</b> Default
						</li>
						<li>
							<b>Open</b> Everything runs
						</li>
					</ul>
				</div>
			</section>
		</div>
	);
}
