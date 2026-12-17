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
	{ slug: 'home', name: 'Astra home', note: 'The chosen direction, full page' },
	{
		slug: 'blueprint',
		name: 'TWA',
		note: 'The TWA drawing hero and the drawing set, as it is.',
	},
	{
		slug: 'twa-live',
		name: 'TWA live',
		note: 'The TWA page, with the elevation drawn live as you watch.',
	},
	{
		slug: 'sheets',
		name: 'Sheet set',
		note: 'The building is only Corsair, one door; every app is a sheet in the drawing set, with a keying schedule and a revision block.',
	},
	{
		slug: 'cyanotype',
		name: 'Cyanotype',
		note: 'A literal blueprint: one building of our own, drawn in every view, white on Bauhaus blue.',
	},
	{
		slug: 'astra',
		name: 'Astra',
		note: 'GPT-6.3 Astra’s own take on Dev’s blueprint idea.',
	},
	{
		slug: 'blueprint-own',
		name: 'Our building',
		note: 'The TWA page with our own drawn building.',
	},
	{
		slug: 'walk',
		name: 'Walkthrough',
		note: 'TWA on top, then one continuous section drawing: scrolling walks a request through the building.',
	},
	{
		slug: 'living',
		name: 'Living set',
		note: 'Cyanotype that grows: add your apps as new bays; the revision table is the real changelog.',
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
			<h1>The blueprint homepage</h1>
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
