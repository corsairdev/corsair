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
		slug: 'blueprint',
		name: 'Blueprint',
		note: 'The chosen direction: the homepage as an architect’s drawing set, full page.',
	},
	{
		slug: 'refs',
		name: 'References',
		note: 'About 25 sites with a look of their own. Pick the 2 or 3 closest to what corsair.dev should feel like.',
	},
	{
		slug: 'drawing',
		name: 'Drawing',
		note: 'Modern page, one archival material: the 1962 TWA elevation, with the product over it.',
	},
	{
		slug: 'concourse',
		name: 'Concourse',
		note: 'Linear-level restraint; the product is the picture.',
	},
	{
		slug: 'block',
		name: 'Block',
		note: 'The mark is the world: the face is the one URL, the depth is every app behind it.',
	},
	{
		slug: 'stack',
		name: 'Stack',
		note: 'An isometric stack: your agents on top, Corsair in the middle, apps underneath.',
	},
	{
		slug: 'pixel',
		name: 'Pixel',
		note: 'The mark’s square as a pixel: a small block world with rust as the only color.',
	},
	{
		slug: 'rust',
		name: 'Rust',
		note: 'Rust as the material, the way boat.dev floods its blue.',
	},
	{
		slug: 'words',
		name: 'Words',
		note: 'Type only: the explanation is the design.',
	},
	{
		slug: 'terminal',
		name: 'Airport',
		note: 'The earlier airport version: agents at app gates, departures, clearance.',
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
