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
		note: 'The homepage as an architect’s drawing set, full page.',
	},
	{
		slug: 'blueprint-own',
		name: 'Our building',
		note: 'The same page with our own drawn building in place of the TWA drawing.',
	},
	{
		slug: 'drawing',
		name: 'Drawing',
		note: 'The first drawing hero the blueprint grew from.',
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
