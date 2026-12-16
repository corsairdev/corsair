'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import './variant-switcher.css';

const VARIANTS = [
	{ slug: 'refs', name: 'References', note: 'Sites to pick from' },
	{
		slug: 'drawing',
		name: 'Drawing',
		note: 'Modern page, one archival drawing',
	},
	{ slug: 'terminal', name: 'Terminal', note: 'The airport for agents' },
	{ slug: 'poster', name: 'Poster', note: 'Bauhaus 1923 plates' },
	{ slug: 'concourse', name: 'Concourse', note: 'The product is the picture' },
	{ slug: 'type', name: 'Type & color', note: 'Fonts and color tests' },
] as const;

/**
 * A card pinned to the bottom of the homepage variants so Dev and Yuvraj can
 * flip between them. Keys 1-4 or the arrow keys switch too.
 */
export function VariantSwitcher() {
	const pathname = usePathname();
	const router = useRouter();
	const at = VARIANTS.findIndex((v) => pathname?.endsWith(`/lab/${v.slug}`));

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			const target = event.target as HTMLElement | null;
			if (target?.closest('input, textarea, [contenteditable]')) return;
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			let next = -1;
			if (['1', '2', '3', '4', '5', '6'].includes(event.key))
				next = Number(event.key) - 1;
			if (event.key === 'ArrowRight') next = (at + 1) % VARIANTS.length;
			if (event.key === 'ArrowLeft')
				next = (at - 1 + VARIANTS.length) % VARIANTS.length;
			if (next >= 0 && next !== at) router.push(`/lab/${VARIANTS[next].slug}`);
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [at, router]);

	return (
		<nav className="vs" aria-label="Homepage variants">
			<span className="vs-sign">Variant</span>
			<ol className="vs-list">
				{VARIANTS.map((v, i) => (
					<li key={v.slug}>
						<Link
							href={`/lab/${v.slug}`}
							aria-current={i === at ? 'page' : undefined}
							scroll
						>
							<span className="vs-key">{i + 1}</span>
							<span className="vs-name">{v.name}</span>
							<span className="vs-note">{v.note}</span>
						</Link>
					</li>
				))}
			</ol>
		</nav>
	);
}
