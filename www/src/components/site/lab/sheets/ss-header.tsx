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

type SheetRef = { id: string; number: string; title: string };

/**
 * The drawing set's header: the logo, plain nav, sign-in and one action, and a
 * small sheet tab that names the sheet you are reading as you scroll.
 */
export function SsHeader() {
	const [sheets, setSheets] = useState<SheetRef[]>([]);
	const [current, setCurrent] = useState<SheetRef | null>(null);
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const nodes = [...document.querySelectorAll<HTMLElement>('.ss-sheet')];
		const list = nodes.map((n) => ({
			id: n.id,
			number: n.dataset.number ?? n.id.toUpperCase(),
			title: n.dataset.title ?? '',
		}));
		setSheets(list);
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (!e.isIntersecting) continue;
					const hit = list.find((s) => s.id === (e.target as HTMLElement).id);
					if (hit) setCurrent(hit);
				}
			},
			{ rootMargin: '-45% 0px -50% 0px' },
		);
		for (const n of nodes) io.observe(n);
		return () => io.disconnect();
	}, []);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, [open]);

	return (
		<header className="ssh" data-open={open || undefined}>
			<div className="ssh-bar">
				<Link className="ssh-brand" href="/" aria-label="Corsair home">
					<Mark />
					<Wordmark />
				</Link>
				{current ? (
					<a className="ssh-sheet" href={`#${current.id}`} aria-live="polite">
						<span className="ssh-sheet-n">{current.number}</span>
						<span className="ssh-sheet-t">{current.title}</span>
					</a>
				) : null}
				<nav className="ssh-nav" aria-label="Site">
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
				<div className="ssh-actions">
					<span className="ssh-rule" aria-hidden />
					<ThemeToggle />
					<a className="ssh-signin" href={hubMeSignInUrl()}>
						Sign in
					</a>
					<Link className="ssh-start" href={CLAIM_HREF}>
						Get started
					</Link>
					<button
						type="button"
						className="ssh-menu"
						aria-expanded={open}
						aria-controls="ssh-panel"
						onClick={() => setOpen(!open)}
					>
						{open ? 'Close' : 'Menu'}
					</button>
				</div>
			</div>
			<div id="ssh-panel" className="ssh-panel" hidden={!open}>
				<nav aria-label="Site">
					{NAV.map((l) => (
						<a key={l.label} href={l.href} onClick={() => setOpen(false)}>
							{l.label}
						</a>
					))}
					<a href={hubMeSignInUrl()}>Sign in</a>
				</nav>
				{sheets.length ? (
					<div className="ssh-index">
						<p className="ss-tag">Sheets</p>
						<ol>
							{sheets.map((s) => (
								<li key={s.id}>
									<a href={`#${s.id}`} onClick={() => setOpen(false)}>
										<span>{s.number}</span>
										{s.title}
									</a>
								</li>
							))}
						</ol>
					</div>
				) : null}
			</div>
		</header>
	);
}
