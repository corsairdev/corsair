'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import { cloudPath, gx, VOLUMES } from './geometry';

// Drawing revisions, not software version numbers. Each issue adds a pair
// of structural bays above the ground-floor concourse.
const issues = [
	{
		from: 'C',
		to: 'E',
		day: 15,
		name: 'Google Forms',
		description: 'Google Forms connects in one click',
	},
	{
		from: 'E',
		to: 'G',
		day: 16,
		name: 'Trello',
		description: 'Trello connects in one click',
	},
	{
		from: 'G',
		to: 'J',
		day: 16,
		name: 'Granola',
		description: 'Granola connects over MCP',
	},
	{
		from: 'J',
		to: 'L',
		day: 16,
		name: 'Resend',
		description: 'Resend grows from 15 to 141 operations',
	},
];
const Revision = createContext({
	index: issues.length - 1,
	detail: 0,
	setDetail: (_view: number) => {},
	select: (_index: number) => {},
});
export function RevisionSet({ children }: { children: ReactNode }) {
	const [index, change] = useState(issues.length - 1);
	const [detail, setDetail] = useState(1);
	function select(i: number) {
		change(i);
		setDetail([1, 2, 2, 3][i]);
	}
	return (
		<Revision.Provider value={{ index, select, detail, setDetail }}>
			{children}
		</Revision.Provider>
	);
}

export function RevisionTable() {
	const { index, select } = useContext(Revision);
	return (
		<aside className="lv-issues">
			<table>
				<caption>
					<div>
						Drawing revisions <span>Select a release to see the change</span>
					</div>
				</caption>
				<thead>
					<tr>
						<th scope="col">Rev</th>
						<th scope="col">Date</th>
						<th scope="col">Description</th>
					</tr>
				</thead>
				<tbody>
					{issues.map(({ day, name, description }, i) => (
						<tr key={name} data-active={index === i}>
							<th scope="row">
								<span aria-hidden>0{i + 1}</span>
								<button
									type="button"
									aria-pressed={index === i}
									onClick={() => select(i)}
									aria-label={`Revision ${i + 1}, ${description}`}
								/>
							</th>
							<td>
								<time dateTime={`2026-12-${day}`}>{day} Dec 26</time>
							</td>
							<td>{description}</td>
						</tr>
					))}
				</tbody>
			</table>
		</aside>
	);
}
export function RevisionNote() {
	const { index } = useContext(Revision);
	const issue = issues[index];
	return (
		<span className="lv-issue-note" aria-live="polite">
			Rev 0{index + 1} · {issue.name} · Grid {issue.from}–{issue.to}
		</span>
	);
}

export function Clerestory({ section = false }: { section?: boolean }) {
	const { index } = useContext(Revision);
	const base = VOLUMES.concourse.roof - 4;
	return (
		<g transform={`translate(0 ${base})`} className="lv-clerestory">
			{issues.slice(0, index + 1).map(({ from, to, name }, i) => {
				const width = gx(to) - gx(from);
				return (
					<g key={name} transform={`translate(${gx(from)} 0)`}>
						<g className="lv-draft">
							<path
								pathLength="1"
								d={`M0 0V-40L${width} -77V0 M0 -36L${width} -73`}
								className="w2"
							/>
							<path
								pathLength="1"
								d={`M0 -32H${width} M0 -28H${width} M0 -7H${width} M0 -4H${width}`}
								className="w1"
							/>
							{Array.from({ length: 15 }, (_, n) => 10 + n * 10).map((x) => (
								<path
									key={x}
									pathLength="1"
									d={`M${x} -36v${-(x * 37) / width} M${x} -28V-7`}
									className={x % 40 === 0 ? 'w1' : 'w05 lv-faint'}
								/>
							))}
							<path
								pathLength="1"
								d="M3 0V-36 M157 0V-72 M80 0V-54 M0 -18H160"
								className="w05"
							/>
							{!section && (
								<path
									pathLength="1"
									d="M0 -32L40 -45L80 -32L120 -64L160 -32"
									className="w05 lv-faint"
								/>
							)}
						</g>
						{!section && (
							<g className="lv-issue-tag" data-rev={i + 1}>
								<path d="M16 -82h-13l13 -22 13 22Z" className="w1 lv-bgfill" />
								<text x="16" y="-86" textAnchor="middle">
									0{i + 1}
								</text>
								<text x="35" y="-87">
									{name}
								</text>
							</g>
						)}
						{!section && i === index && (
							<path
								className="lv-revised w1"
								d={cloudPath(-7, -112, width + 14, 105, 15)}
							/>
						)}
					</g>
				);
			})}
		</g>
	);
}

// Enlarged drawing details share the same SVG as the overview.
export function SheetView({
	children,
	elevation = false,
	initialView = 1,
}: {
	children: ReactNode;
	elevation?: boolean;
	initialView?: number;
}) {
	const { detail, setDetail } = useContext(Revision);
	const [local, setLocal] = useState(initialView);
	const view = elevation ? detail : local;
	return (
		<div className="lv-views">
			<div className="lv-window" data-view={view}>
				{children}
			</div>
			<div className="lv-view-picker">
				{['Full sheet', 'A–E', 'E–J', 'J–M'].map((range, i) => (
					<button
						key={range}
						type="button"
						aria-pressed={i === view}
						onClick={() => (elevation ? setDetail(i) : setLocal(i))}
					>
						{range}
					</button>
				))}
			</div>
		</div>
	);
}
