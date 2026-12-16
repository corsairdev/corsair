'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useRef, useState } from 'react';
import apps from './apps.json';
import { DrawingTitle } from './drafting';
import { fmt, GRID } from './geometry';

const catalog: Record<string, number> = apps;
const keyOf = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '');
const names = Object.keys(apps);
const index = names.map((name) => ({ name, key: keyOf(name) }));
const guides = GRID.slice(2, -1).filter((_, i) => i % 2 === 0);
const capacity = guides.length - 1;

const Draft = createContext<{
	selected: string[];
	setSelected: (names: string[]) => void;
}>({ selected: [], setSelected: () => {} });
export function DraftSet({ children }: { children: ReactNode }) {
	const [selected, setSelected] = useState<string[]>([]);
	return (
		<Draft.Provider value={{ selected, setSelected }}>
			{children}
		</Draft.Provider>
	);
}

// Draw at the same grid coordinates in A-201 and the enlarged A-202 detail.
// The corridor runs through every added bay and ends at the last partition.
function WingWalls({ last }: { last: boolean }) {
	return (
		<g className="lv-draft">
			<path
				pathLength="1"
				d="M0 131V43H160V131 M0 160H160 M0 131H60 M100 131H160"
				className="w2"
			/>
			<path
				pathLength="1"
				d="M60 131V111 M100 131V111 M0 48H160 M0 156H160"
				className="w1"
			/>
			<path
				pathLength="1"
				d="M60 111A20 20 0 0 1 80 131A20 20 0 0 1 100 111 M0 53H160 M0 151H160 M80 43V53 M40 43V53 M120 43V53"
				className="w05"
			/>
			{last && <path pathLength="1" d="M160 131V160" className="w2" />}
		</g>
	);
}

export function NorthWing() {
	const { selected } = useContext(Draft);
	if (!selected.length) return null;
	return (
		<g>
			<path d="M240 -147v24" className="lv-opening" />
			{selected.map((name, i) => (
				<g key={name} transform={`translate(${guides[i].x} -280)`}>
					<WingWalls last={i === selected.length - 1} />
					<text
						x="80"
						y="80"
						textAnchor="middle"
						className="lv-t-room"
						textLength={name.length > 17 ? 138 : undefined}
						lengthAdjust="spacingAndGlyphs"
					>
						{name}
					</text>
					<path d="M48 85h64" className="w05" />
					<text x="80" y="99" textAnchor="middle" className="lv-t-data">
						{fmt(catalog[name])} ops
					</text>
				</g>
			))}
		</g>
	);
}

function Bay({ name, i, last }: { name?: string; i: number; last: boolean }) {
	const start = guides[i];
	const end = guides[i + 1];
	return (
		<div className="lv-bay">
			<svg className="lv-svg" viewBox="0 0 160 187" aria-hidden>
				<g className="lv-grid">
					<path d="M0 24V176 M80 24V176 M160 24V176 M0 43H160 M0 131H160 M0 160H160" />
				</g>
				<g className="lv-dim">
					<path d="M0 32H160 M-3 35l6 -6 M157 35l6 -6" className="w05" />
					<text x="80" y="28" textAnchor="middle">
						{start.id}–{end.id}
					</text>
				</g>
				{i === 0 && (
					<g className="lv-bubbles">
						<circle cy="12" r="10" className="w1 lv-bgfill" />
						<text y="16" textAnchor="middle">
							{start.id}
						</text>
					</g>
				)}
				{name && (
					<g key={name}>
						<WingWalls last={last} />
						<g className="lv-bubbles lv-new-grid">
							<circle cx="160" cy="12" r="10" className="w1 lv-bgfill" />
							<text x="160" y="16" textAnchor="middle">
								{end.id}
							</text>
						</g>
					</g>
				)}
			</svg>
			{name ? (
				<div key={name} className="lv-bay-name" data-long={name.length > 22}>
					<b>{name}</b>
					<span>
						{fmt(catalog[name])}{' '}
						{catalog[name] === 1 ? 'operation' : 'operations'}
					</span>
				</div>
			) : (
				<span className="lv-blank">Open bay</span>
			)}
		</div>
	);
}

export function AppDraft() {
	const [query, setQuery] = useState('');
	const { selected, setSelected } = useContext(Draft);
	const [error, setError] = useState(false);
	const input = useRef<HTMLInputElement>(null);
	const key = keyOf(query);
	const results = key ? index.filter((item) => item.key.includes(key)) : [];
	const match =
		results.find(
			(item) => item.name.toLowerCase() === query.trim().toLowerCase(),
		) ?? results.find((item) => item.key === key);
	const duplicate = match && selected.includes(match.name);
	const preview = match && !duplicate ? selected.concat(match.name) : selected;
	const missing = error || (query.trim() && !results.length);
	const full = selected.length === capacity;
	const suggestions = key
		? results
				.filter((item) => item !== match && !selected.includes(item.name))
				.slice(0, 4)
				.map((item) => item.name)
		: ['Slack', 'Google Drive', 'Figma', 'Stripe', 'Notion', 'Linear']
				.filter(
					(name) => !selected.includes(name) && Object.hasOwn(catalog, name),
				)
				.slice(0, 3);
	function add(name?: string) {
		if (!name) {
			setError(true);
			return;
		}
		if (!selected.includes(name) && !full) setSelected(selected.concat(name));
		setQuery('');
		setError(false);
		input.current?.focus();
	}
	return (
		<div className="lv-extension">
			<div className="lv-desk">
				<DrawingTitle
					num="7"
					sheet="A-202"
					title="North wing plan"
					scale="Grid C–L"
				/>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						add(match?.name);
					}}
				>
					<label htmlFor="lv-search">Which apps do you use?</label>
					<div className="lv-entry">
						<input
							type="search"
							ref={input}
							id="lv-search"
							placeholder={
								full ? 'All four bays are drawn' : 'Search 1,000+ apps'
							}
							disabled={full}
							autoComplete="off"
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								setError(false);
							}}
						/>
						<button
							type="submit"
							disabled={full || !!duplicate || !query.trim()}
						>
							Add bay
						</button>
					</div>
					<div className="lv-options" aria-live="polite">
						{full ? (
							'Remove a bay to try another app.'
						) : duplicate ? (
							'Already on your plan.'
						) : missing ? (
							<span>
								{results.length
									? 'Choose an app from the catalog.'
									: 'That app isn’t in the catalog.'}{' '}
								<a href="/integrations">Browse integrations</a>
							</span>
						) : match ? (
							<span>
								{match.name} · {fmt(catalog[match.name])}{' '}
								{catalog[match.name] === 1 ? 'operation' : 'operations'}
							</span>
						) : (
							<>
								{key ? 'Matches' : 'Try'}{' '}
								{suggestions.map((name) => (
									<button key={name} type="button" onClick={() => add(name)}>
										{name}
									</button>
								))}
							</>
						)}
					</div>
				</form>
				{selected.length > 0 && (
					<a className="lv-plan-link" href="#how-it-works">
						See the full plan
					</a>
				)}
			</div>
			<div className="lv-bays">
				{guides.slice(0, -1).map(({ id }, i) => (
					<div className="lv-slot" key={id}>
						<Bay name={preview[i]} i={i} last={preview.length === i + 1} />
						{selected[i] && (
							<button
								type="button"
								aria-label={`Remove ${selected[i]}`}
								onClick={() => {
									setSelected(selected.filter((name) => name !== selected[i]));
									setError(false);
								}}
							>
								Remove
							</button>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
