'use client';
import { useState } from 'react';
import { AppMark } from '../kit/app-mark';
import { departments, exampleIds } from '../use-cases/departments';
import type { MenuLink, MenuRow } from './menu-parts';
import { MenuList, MenuNotice } from './menu-parts';

const symbols = {
	sales: (
		<>
			<rect x="4" y="9" width="24" height="18" rx="3" />
			<path d="M11 9V5h10v4M4 15q12 6 24 0M14 17v4h4v-4" />
		</>
	),
	'go-to-market': (
		<>
			<path d="M4 13h8l13-7v20l-13-7H4ZM12 13v6M7 19l2 8h5l-2-8M28 13v6" />
		</>
	),
	engineering: <path d="m10 9-7 7 7 7m12-14 7 7-7 7M19 5l-6 22" />,
	'customer-success': (
		<>
			<path d="M5 17v-2a11 11 0 0 1 22 0v7q0 6-10 6" />
			<rect x="4" y="15" width="5" height="9" rx="2" />
			<rect x="22" y="15" width="5" height="9" rx="2" />
		</>
	),
};
const more: MenuLink[] = [
	['All use cases', '/use-cases'],
	['Ready-to-use skills', '/skills'],
	['SDK guides', '/use-cases/build'],
];
const rows: MenuRow[] = departments.map(({ name, slug, examples }) => [
	name,
	examples[0][1],
	'/use-cases/' + slug,
	<svg
		key={slug}
		className="pm-line"
		viewBox="0 0 32 32"
		fill="none"
		stroke="currentColor"
		strokeWidth="1.65"
		strokeLinecap="round"
		strokeLinejoin="round"
		aria-hidden="true"
	>
		{symbols[slug]}
	</svg>,
]);

// Point at a team and the notice shows what its first task gives back.
export function UseCaseMenu() {
	const [index, select] = useState(0);
	const { slug, preview, examples } = departments[index];
	const [app, task] = examples[0];
	return (
		<div className="as-panel pm">
			<div className="pm-front">
				<MenuNotice>
					<div key={slug}>
						<small>
							<AppMark id={app} />
							Example result
						</small>
						<strong>{task}</strong>
						<p>{preview}</p>
					</div>
				</MenuNotice>
				<a className="pm-go" href={'/use-cases/' + slug + '#' + exampleIds[0]}>
					See the prompt and steps
				</a>
			</div>
			<MenuList title="By team" rows={rows} point={select} />
			<MenuList title="More" links={more} />
		</div>
	);
}
