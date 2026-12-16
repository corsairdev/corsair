'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import './variant-switcher.css';

const VARIANTS = [
	{ slug: 'blueprint', name: 'Blueprint', note: 'The drawing set, full page' },
	{ slug: 'refs', name: 'References', note: 'Sites to pick from' },
	{
		slug: 'drawing',
		name: 'Drawing',
		note: 'Modern page, one archival drawing',
	},
	{ slug: 'concourse', name: 'Concourse', note: 'The product is the picture' },
	{ slug: 'block', name: 'Block', note: 'The mark is the world' },
	{ slug: 'stack', name: 'Stack', note: 'Agents, Corsair, apps' },
	{ slug: 'pixel', name: 'Pixel', note: 'Blocks as pixels' },
	{ slug: 'rust', name: 'Rust', note: 'Rust as the material' },
	{ slug: 'words', name: 'Words', note: 'Type only' },
	{ slug: 'terminal', name: 'Airport', note: 'The airport for agents' },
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
			if (/^[1-9]$/.test(event.key)) next = Number(event.key) - 1;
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
