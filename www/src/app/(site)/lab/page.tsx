import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';

import '@/components/site/lab/variant-switcher.css';

export const metadata: Metadata = {
	title: 'Homepage variants',
	robots: { index: false },
};
export const dynamic = 'force-dynamic';

const VARIANTS = [
	{
		slug: 'refs',
		name: 'References',
		note: 'About 25 sites with a look of their own. Pick the 2 or 3 closest to what corsair.dev should feel like.',
	},
	{
		slug: 'drawing',
		name: 'Drawing',
		note: 'Modern skeleton, one retro material: the 1962 TWA elevation drawing, with the product over it.',
	},
	{
		slug: 'terminal',
		name: 'Terminal',
		note: 'Corsair as the airport for agents: gates, departures, clearance.',
	},
	{
		slug: 'poster',
		name: 'Poster',
		note: 'The 1923 Bauhaus exhibition: one numbered poster per idea.',
	},
	{
		slug: 'concourse',
		name: 'Concourse',
		note: 'Linear-level restraint; the product is the picture.',
	},
	{
		slug: 'type',
		name: 'Type & color',
		note: 'The same hero in four type sets and three color strategies.',
	},
];

/** The review index: which variants are ready to open. */
export default function LabIndex() {
	const ready = (slug: string) =>
		existsSync(
			path.join(process.cwd(), 'src/app/(site)/lab', slug, 'page.tsx'),
		);
	return (
		<main className="vs-index">
			<p className="vs-sign">Homepage variants</p>
			<h1>Directions for corsair.dev</h1>
			<ol>
				{VARIANTS.map((v, i) => (
					<li key={v.slug}>
						{ready(v.slug) ? (
							<Link href={`/lab/${v.slug}`}>
								<span className="vs-index-n">{i + 1}</span>
								<strong>{v.name}</strong>
								<span>{v.note}</span>
								<em>Open</em>
							</Link>
						) : (
							<div aria-disabled>
								<span className="vs-index-n">{i + 1}</span>
								<strong>{v.name}</strong>
								<span>{v.note}</span>
								<em>Being built</em>
							</div>
						)}
					</li>
				))}
			</ol>
		</main>
	);
}
