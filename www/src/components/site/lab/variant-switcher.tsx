'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import './variant-switcher.css';

const VARIANTS = [
	{ slug: 'home', name: 'Astra home', note: 'The chosen direction, full page' },
	{ slug: 'blueprint', name: 'TWA', note: 'The drawing, as it is' },
	{ slug: 'twa-live', name: 'TWA live', note: 'The drawing, drawn live' },
	{ slug: 'sheets', name: 'Sheet set', note: 'Every app a sheet' },
	{ slug: 'cyanotype', name: 'Cyanotype', note: 'A literal blueprint' },
	{ slug: 'astra', name: 'Astra', note: 'GPT-6.3 Astra’s take' },
	{
		slug: 'blueprint-own',
		name: 'Our building',
		note: 'Drawn for corsair.dev',
	},
	{ slug: 'walk', name: 'Walkthrough', note: 'One continuous drawing' },
	{ slug: 'living', name: 'Living set', note: 'The building grows' },
] as const;

/**
 * A card pinned to the bottom of the homepage variants so Dev and Yuvraj can
 * flip between them. Keys 1-9 or the arrow keys switch too.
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
