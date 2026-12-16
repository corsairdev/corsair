'use client';

import { useEffect, useState } from 'react';

import { REFS } from './data';
import './refs.css';

const KEY = 'corsair-lab-ref-picks';

/** Reference sites with a Pick toggle; picks stay in this browser and copy as a list. */
export function RefBoard() {
	const [picks, setPicks] = useState<string[]>([]);
	const [shot, setShot] = useState<Record<string, number>>({});
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		try {
			setPicks(JSON.parse(localStorage.getItem(KEY) ?? '[]'));
		} catch {
			/* no saved picks */
		}
	}, []);
	const toggle = (id: string) => {
		const next = picks.includes(id)
			? picks.filter((p) => p !== id)
			: [...picks, id];
		setPicks(next);
		localStorage.setItem(KEY, JSON.stringify(next));
	};
	const list = REFS.filter((r) => picks.includes(r.id))
		.map((r) => `${r.name} (${r.url})`)
		.join('\n');

	const section = (group: 'world' | 'idea', title: string, lede: string) => (
		<section className="rf-group">
			<header className="rf-head">
				<h2>{title}</h2>
				<p>{lede}</p>
			</header>
			<ol className="rf-grid" data-group={group}>
				{REFS.filter((r) => r.group === group).map((r) => {
					const i = shot[r.id] ?? 0;
					const picked = picks.includes(r.id);
					return (
						<li
							key={r.id}
							className="rf-card"
							data-picked={picked || undefined}
						>
							<a
								href={r.url}
								target="_blank"
								rel="noreferrer"
								className="rf-shot"
							>
								<img
									src={`/lab-refs/${r.shots[i]}.png`}
									alt={`${r.name}, screenshot ${i + 1}`}
									loading="lazy"
								/>
							</a>
							{r.shots.length > 1 ? (
								<div className="rf-dots">
									{r.shots.map((s, n) => (
										<button
											key={s}
											type="button"
											aria-label={`Screenshot ${n + 1}`}
											aria-pressed={n === i}
											onClick={() => setShot({ ...shot, [r.id]: n })}
										/>
									))}
								</div>
							) : null}
							<div className="rf-meta">
								<a
									href={r.url}
									target="_blank"
									rel="noreferrer"
									className="rf-name"
								>
									{r.name} ↗
								</a>
								<button
									type="button"
									className="rf-pick"
									aria-pressed={picked}
									onClick={() => toggle(r.id)}
								>
									{picked ? 'Picked' : 'Pick'}
								</button>
							</div>
							<p className="rf-note">{r.note}</p>
						</li>
					);
				})}
			</ol>
		</section>
	);

	return (
		<main className="rf">
			<header className="rf-top">
				<h1>Which of these would you be proud of?</h1>
				<p>
					Sites with a look of their own, found for the corsair.dev homepage.
					Open the real site, flip through the screenshots, and Pick the 2 or 3
					closest to what corsair.dev should feel like. Picks stay in this
					browser.
				</p>
			</header>
			{section(
				'world',
				'One world through the whole page',
				'Each carries one idea or illustration style from the top to the footer, and makes it do work: charts, pricing, status.',
			)}
			{section(
				'idea',
				'One strong idea',
				'Narrower: a type, a palette, a texture or a layout idea worth taking.',
			)}
			<div className="rf-tray" data-on={picks.length > 0 || undefined}>
				<span>
					{picks.length} picked
					{picks.length
						? `: ${REFS.filter((r) => picks.includes(r.id))
								.map((r) => r.name)
								.join(', ')}`
						: ''}
				</span>
				<button
					type="button"
					disabled={!picks.length}
					onClick={async () => {
						await navigator.clipboard.writeText(list);
						setCopied(true);
						setTimeout(() => setCopied(false), 1600);
					}}
				>
					{copied ? 'Copied' : 'Copy list'}
				</button>
			</div>
		</main>
	);
}
