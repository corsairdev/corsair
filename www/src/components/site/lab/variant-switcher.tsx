'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

import './variant-switcher.css';

const VARIANTS = [
	{ slug: 'blueprint', name: 'TWA', note: 'Saarinen’s terminal, 1962' },
	{
		slug: 'bp-propylaea',
		name: 'Propylaea',
		note: 'The gateway to the Acropolis',
	},
	{ slug: 'bp-pantheon', name: 'Pantheon', note: 'One opening, all the gods' },
	{ slug: 'bp-eiffel', name: 'Eiffel', note: 'A lattice from one base' },
	{
		slug: 'blueprint-own',
		name: 'Our building',
		note: 'Drawn for corsair.dev',
	},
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
			if (/^[1-2]$/.test(event.key)) next = Number(event.key) - 1;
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
