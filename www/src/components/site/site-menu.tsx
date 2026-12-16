'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

import { DOCS_URL } from '@/lib/site/site';

/**
 * The header's links on phones, where the inline nav doesn't fit: a Menu
 * disclosure that drops a plane under the header. It closes on a link,
 * on Escape, and on a tap outside it.
 */
export function SiteMenu() {
	const box = useRef<HTMLDetailsElement>(null);

	useEffect(() => {
		const el = box.current;
		if (!el) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape' && el.open) {
				el.open = false;
				el.querySelector('summary')?.focus();
			}
		};
		const onDown = (e: PointerEvent) => {
			if (el.open && !el.contains(e.target as Node)) el.open = false;
		};
		document.addEventListener('keydown', onKey);
		document.addEventListener('pointerdown', onDown);
		return () => {
			document.removeEventListener('keydown', onKey);
			document.removeEventListener('pointerdown', onDown);
		};
	}, []);

	const close = () => {
		if (box.current) box.current.open = false;
	};

	return (
		<details className="topmenu" ref={box}>
			<summary>Menu</summary>
			<nav className="topmenu-panel" aria-label="Site">
				<Link href="/integrations" onClick={close}>
					Integrations
				</Link>
				<Link href="/skills" onClick={close}>
					Skills
				</Link>
				<Link href="/#pricing" onClick={close}>
					Pricing
				</Link>
				<a href={DOCS_URL}>Docs</a>
			</nav>
		</details>
	);
}
