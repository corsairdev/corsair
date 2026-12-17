'use client';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Mark, Wordmark } from '@/components/site/brand';
import { ThemeToggle } from '@/components/site/theme-toggle';
import {
	CLAIM_HREF,
	DOCS_URL,
	hubMeSignInUrl,
	MCP_DOCS_URL,
	MCP_URL,
} from '@/lib/site-links';
import type { Job } from './cases';
import { Copy } from './controls';
import { home, products, prompt, slugs } from './products';

export function Brand() {
	return (
		<Link href={home} className="as-logo" aria-label="Corsair home">
			<Mark />
			<Wordmark />
		</Link>
	);
}
function Chevron() {
	return (
		<svg
			width="14"
			height="14"
			viewBox="0 0 14 14"
			aria-hidden="true"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.6"
		>
			<path d="M2 5L7 10L12 5" />
		</svg>
	);
}
function useDismiss(close: () => void) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		function leave(event: Event) {
			if (!ref.current?.contains(event.target as Node)) close();
		}
		function escape(e: KeyboardEvent) {
			if (
				e.key === 'Escape' &&
				ref.current?.querySelector('[aria-expanded=true]')
			) {
				ref.current
					.querySelector<HTMLButtonElement>('button[aria-expanded=true]')
					?.focus();
				close();
			}
		}
		document.addEventListener('pointerdown', leave);
		document.addEventListener('focusin', leave);
		document.addEventListener('keydown', escape);
		return () => {
			document.removeEventListener('pointerdown', leave);
			document.removeEventListener('focusin', leave);
			document.removeEventListener('keydown', escape);
		};
	}, [close]);
	return ref;
}
export const clients = [
	['Claude Code', 'claude-cli://open?q='],
	['Cursor', 'cursor://anysphere.cursor-deeplink/prompt?text='],
	['Codex', 'codex://new?prompt='],
];
export function Connect() {
	const [open, setOpen] = useState(false);
	const ref = useDismiss(() => setOpen(false));
	return (
		<div className="as-connect" ref={ref}>
			<button
				className="as-copy"
				type="button"
				aria-expanded={open}
				onClick={() => setOpen(!open)}
			>
				Connect Corsair <Chevron />
			</button>
			{open && (
				<div className="as-popover">
					{clients.map(([name, url]) => (
						<a key={name} href={url + encodeURIComponent(prompt)}>
							Open in {name}
						</a>
					))}
					<Copy label="Copy prompt for another agent" text={prompt} />
					<Copy text={MCP_URL} />
				</div>
			)}
		</div>
	);
}
const links = [
	...slugs.map((slug) => [
		products[slug].name,
		home + '/' + slug,
		products[slug].line,
	]),
	['Skills', '/lab/home/skills', 'Start with a ready-made prompt.'],
	['Integrations', home + '/integrations', 'Browse apps and operations.'],
	['Approvals', home + '/approvals', 'Decide when agents should ask.'],
	['Paid APIs', home + '/paid-apis', 'Check provider rates in credits.'],
];
const build = [
	['MCP', MCP_DOCS_URL],
	['SDK', '/lab/home/developers'],
	['Skills', '/lab/home/skills'],
	['Docs', DOCS_URL],
];
const nav = [
	['Developers', '/lab/home/developers'],
	['Pricing', '/lab/home/pricing'],
	['Docs', DOCS_URL],
];
function MenuPanel({ jobs, feature }: { jobs: Job[]; feature: ReactNode }) {
	const [job, setJob] = useState(jobs[0]);
	return (
		<div className="as-panel as-use-menu">
			<div className="as-job-list">
				{jobs.map((entry) => (
					<Link
						key={entry.slug}
						data-current={job === entry}
						href={'/lab/home/use-cases/' + entry.slug}
						onFocus={() => setJob(entry)}
						onMouseEnter={() => setJob(entry)}
					>
						{entry.name}
					</Link>
				))}
				<Link className="as-link" href="/lab/home/use-cases">
					All use cases
				</Link>
			</div>
			<Link href={'/lab/home/use-cases/' + job.slug} className="as-feature">
				{feature}
				<strong>{job.name}</strong>
				<p>{job.summary}</p>
			</Link>
		</div>
	);
}
function ProductMenu({ drawing }: { drawing: ReactNode }) {
	return (
		<div className="as-panel as-product-menu">
			<Link className="as-feature" href={home + '/agents'}>
				{drawing}
				<strong>One URL for every agent</strong>
				<span>Explore Agents</span>
			</Link>
			<div className="as-menu-grid">
				{links.map(([name, url, line]) => (
					<Link key={name} href={url}>
						<strong>{name}</strong>
						<span>{line}</span>
					</Link>
				))}
			</div>
			<div className="as-build">
				Build with{' '}
				{build.map(([name, url]) => (
					<a key={name} href={url}>
						{name}
					</a>
				))}
			</div>
		</div>
	);
}
export function Header({
	jobs,
	feature,
	junction,
}: {
	jobs: Job[];
	feature: ReactNode;
	junction: ReactNode;
}) {
	const [menu, setMenu] = useState('');
	const pinned = useRef('');
	const [compact, setCompact] = useState(false);
	const dismiss = () => {
		pinned.current = '';
		setMenu('');
	};
	const ref = useDismiss(dismiss);
	useEffect(() => {
		const scroll = () => setCompact(window.scrollY > 55);
		scroll();
		window.addEventListener('scroll', scroll);
		return () => window.removeEventListener('scroll', scroll);
	}, []);
	const sheet = menu === 'sheet';
	useEffect(() => {
		if (!sheet) return;
		const media = window.matchMedia('(min-width: 981px)');
		const reset = () => setMenu('');
		media.addEventListener('change', reset);
		return () => media.removeEventListener('change', reset);
	}, [sheet]);
	return (
		<header data-compact={compact}>
			<div
				ref={ref}
				className="as-width as-bar"
				onClickCapture={(e) => {
					if ((e.target as Element).closest('a')) dismiss();
				}}
			>
				<Brand />
				<nav
					aria-label="Main"
					className="as-nav"
					onMouseLeave={() => {
						if (
							!pinned.current &&
							!ref.current?.contains(document.activeElement)
						)
							dismiss();
					}}
				>
					{['Product', 'Use cases'].map((name) => (
						<div
							key={name}
							className="as-trigger"
							onMouseEnter={() => {
								if (matchMedia('(hover:hover)').matches && menu !== name) {
									pinned.current = '';
									setMenu(name);
								}
							}}
						>
							<button
								type="button"
								aria-expanded={menu === name}
								onClick={() => {
									if (pinned.current === name && menu === name) dismiss();
									else {
										pinned.current = name;
										setMenu(name);
									}
								}}
							>
								{name}
								<Chevron />
							</button>
							{menu === name &&
								(name === 'Product' ? (
									<ProductMenu drawing={feature} />
								) : (
									<MenuPanel jobs={jobs} feature={junction} />
								))}
						</div>
					))}
					{nav.map(([name, url]) => (
						<a onMouseEnter={() => setMenu('')} key={name} href={url}>
							{name}
						</a>
					))}
				</nav>
				<ThemeToggle />
				<a className="as-login" href={hubMeSignInUrl()}>
					Sign in
				</a>
				<a className="as-start" href={CLAIM_HREF}>
					Start free
				</a>
				<button
					className="as-burger"
					type="button"
					aria-expanded={sheet}
					aria-label={sheet ? 'Close menu' : 'Open menu'}
					onClick={() => setMenu(sheet ? '' : 'sheet')}
				>
					<svg
						width="24"
						height="24"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.6"
						aria-hidden="true"
					>
						<path
							d={sheet ? 'M4 4L20 20M4 20L20 4' : 'M1 6H23M1 12H23M1 18H23'}
						/>
					</svg>
				</button>
				{sheet && (
					<nav className="as-sheet" aria-label="Mobile">
						<details open>
							<summary>Product</summary>
							{links.map(([name, url]) => (
								<a key={name} href={url}>
									{name}
								</a>
							))}
						</details>
						<details>
							<summary>Use cases</summary>
							{jobs.map((job) => (
								<a href={'/lab/home/use-cases/' + job.slug} key={job.slug}>
									{job.name}
								</a>
							))}
							<a href="/lab/home/use-cases">All use cases</a>
						</details>
						{nav.map(([name, url]) => (
							<a key={name} href={url}>
								{name}
							</a>
						))}
						<a href={hubMeSignInUrl()}>Sign in</a>
					</nav>
				)}
			</div>
		</header>
	);
}
