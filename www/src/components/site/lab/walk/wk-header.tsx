'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Mark, Wordmark } from '@/components/site/brand';
import { ThemeToggle } from '@/components/site/theme-toggle';
import { DOCS_URL } from '@/lib/site/site';
import { CLAIM_HREF, hubMeSignInUrl } from '@/lib/site-links';

const NAV = [
	{ label: 'Integrations', href: '/integrations' },
	{ label: 'Skills', href: '/skills' },
	{ label: 'Pricing', href: '/pricing' },
	{ label: 'Docs', href: DOCS_URL, external: true },
];

type Here = { id: string; level: string; name: string };

/**
 * The logo, plain nav, sign-in and one action. Once you are inside the
 * section, a small level mark beside the logo says where you are standing:
 * ▽ −6.00 The hall.
 */
export function WkHeader() {
	const [stops, setStops] = useState<Here[]>([]);
	const [here, setHere] = useState<Here | null>(null);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const nodes = [...document.querySelectorAll<HTMLElement>('.wk-stop')];
		const list = nodes.map((n) => ({
			id: n.id,
			level: n.dataset.level ?? '',
			name: n.dataset.name ?? '',
		}));
		setStops(list);
		const onScroll = () => {
			const y = window.innerHeight * 0.45;
			let hit: Here | null = null;
			for (const [i, n] of nodes.entries()) {
				const r = n.getBoundingClientRect();
				if (r.top <= y && r.bottom > y) hit = list[i];
			}
			setHere(hit);
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	return (
		<header className="wkh" data-open={open || undefined}>
			<div className="wkh-bar">
				<Link className="wkh-brand" href="/" aria-label="Corsair home">
					<Mark />
					<Wordmark />
				</Link>
				<a
					className="wkh-here"
					href={here ? `#${here.id}` : '#walk-elevation'}
					data-on={here ? true : undefined}
					aria-live="polite"
				>
					<svg viewBox="0 0 12 10" aria-hidden>
						<path d="M1 1h10L6 9Z" />
					</svg>
					<span className="wkh-here-n">{here?.level ?? '±0.00'}</span>
					<span className="wkh-here-t">{here?.name ?? 'Outside'}</span>
				</a>
				<nav className="wkh-nav" aria-label="Site">
					{NAV.map((l) =>
						l.external ? (
							<a key={l.label} href={l.href}>
								{l.label}
							</a>
						) : (
							<Link key={l.label} href={l.href}>
								{l.label}
							</Link>
						),
					)}
				</nav>
				<div className="wkh-actions">
					<span className="wkh-rule" aria-hidden />
					<ThemeToggle />
					<a className="wkh-signin" href={hubMeSignInUrl()}>
						Sign in
					</a>
					<Link className="wkh-start" href={CLAIM_HREF}>
						Get started
					</Link>
					<button
						type="button"
						className="wkh-menu"
						aria-expanded={open}
						aria-controls="wkh-panel"
						onClick={() => setOpen(!open)}
					>
						{open ? 'Close' : 'Menu'}
					</button>
				</div>
			</div>
			<div id="wkh-panel" className="wkh-panel" hidden={!open}>
				<nav aria-label="Site">
					{NAV.map((l) => (
						<a key={l.label} href={l.href} onClick={() => setOpen(false)}>
							{l.label}
						</a>
					))}
					<a href={hubMeSignInUrl()}>Sign in</a>
				</nav>
				{stops.length ? (
					<ol className="wkh-index" aria-label="Levels">
						{stops.map((s) => (
							<li key={s.id}>
								<a href={`#${s.id}`} onClick={() => setOpen(false)}>
									<span>{s.level}</span>
									{s.name}
								</a>
							</li>
						))}
					</ol>
				) : null}
			</div>
		</header>
	);
}
