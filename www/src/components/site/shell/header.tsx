'use client';
import { useEffect, useRef, useState } from 'react';
import { Mark, Wordmark } from '@/components/site/brand';
import { THEME_KEY } from '@/lib/site/theme';
import { CLAIM_HREF, DOCS_URL, hubMeSignInUrl } from '@/lib/site-links';
import { calm } from '../kit/motion';
import { DeveloperMenu } from './developer-menu';
import { ProductMenu } from './product-menu';
import { UseCaseMenu } from './use-case-menu';

export function Brand() {
	return (
		<a href="/" className="as-logo" aria-label="corsair.dev home">
			<Mark />
			<Wordmark />
		</a>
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
const nav = [
	['Pricing', '/pricing'],
	['Docs', DOCS_URL],
];
export function Header({ stars }: { stars: React.ReactNode }) {
	const [darkMode, setDarkMode] = useState(false);
	useEffect(
		() => setDarkMode(document.documentElement.classList.contains('dark')),
		[],
	);
	const [menu, setMenu] = useState('');
	const pinned = useRef('');
	const dismiss = () => {
		pinned.current = '';
		setMenu('');
	};
	const ref = useDismiss(dismiss);
	const focusInPanel = () =>
		Boolean(ref.current?.querySelector('.as-panel:focus-within'));
	const sheet = menu === 'sheet';
	useEffect(() => {
		const media = window.matchMedia('(min-width: 981px)');
		const reset = () => {
			pinned.current = '';
			setMenu('');
		};
		media.addEventListener('change', reset);
		return () => media.removeEventListener('change', reset);
	}, []);
	return (
		<header>
			<div
				ref={ref}
				className="as-width as-bar"
				onFocusCapture={(e) => {
					if (
						menu &&
						!sheet &&
						!e.target
							.closest('.as-trigger')
							?.querySelector('[aria-expanded=true]')
					)
						dismiss();
				}}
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
					{['Product', 'Use cases', 'Integrations', 'Developers'].map((name) =>
						name === 'Integrations' ? (
							<a
								key={name}
								href={'/integrations'}
								onMouseEnter={() => {
									if (!focusInPanel()) dismiss();
								}}
							>
								{name}
							</a>
						) : (
							<div
								key={name}
								className="as-trigger"
								onMouseEnter={() => {
									if (
										matchMedia('(hover:hover)').matches &&
										menu !== name &&
										!focusInPanel()
									) {
										pinned.current = '';
										setMenu(name);
									}
								}}
							>
								{name === 'Developers' && (
									<a className="b-dev-direct" href={'/developers'}>
										Developers
									</a>
								)}
								<button
									type="button"
									aria-label={name === 'Developers' ? 'Developer guides' : name}
									onKeyDown={(e) => {
										if (e.key === 'ArrowDown') {
											e.preventDefault();
											const trigger = e.currentTarget.parentElement;
											setMenu(name);
											pinned.current = name;
											requestAnimationFrame(() =>
												trigger
													?.querySelector<HTMLElement>(
														'.as-panel a,.as-panel button',
													)
													?.focus(),
											);
										}
									}}
									aria-expanded={menu === name}
									onClick={() => {
										if (pinned.current === name && menu === name) dismiss();
										else {
											pinned.current = name;
											setMenu(name);
										}
									}}
								>
									{name !== 'Developers' && name}
									<Chevron />
								</button>
								{menu === name &&
									(name === 'Product' ? (
										<ProductMenu />
									) : name === 'Developers' ? (
										<DeveloperMenu />
									) : (
										<UseCaseMenu />
									))}
							</div>
						),
					)}
					{nav.map(([name, url]) => (
						<a
							onMouseEnter={() => {
								if (!focusInPanel()) dismiss();
							}}
							key={name}
							href={url}
						>
							{name}
						</a>
					))}
				</nav>
				<div className="as-side">
					{stars}
					<button
						className="lp"
						type="button"
						aria-label="Switch between light and dark mode"
						aria-pressed={darkMode}
						title="Light or dark"
						onClick={() => {
							const toggle = () => {
								const dark = document.documentElement.classList.toggle('dark');
								setDarkMode(dark);
								try {
									localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
								} catch {}
							};
							if (!document.startViewTransition || calm()) {
								toggle();
								return;
							}
							const root = document.documentElement;
							root.classList.add('gw-theme-change');
							const transition = document.startViewTransition(toggle);
							const cleanup = () => root.classList.remove('gw-theme-change');
							transition.finished.then(cleanup, cleanup);
						}}
					>
						<svg viewBox="0 0 40 34" aria-hidden="true">
							<path className="lp-light" d="M8 16H32L40 34H0Z" />
							<path className="lp-glass" d="M14 15A6 6 0 0 0 26 15Z" />
							<path
								className="lp-shade"
								d="M4 15C4 7 11 4 17 3.500V1H23V3.500C29 4 36 7 36 15Z"
							/>
						</svg>
					</button>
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
				</div>
				{sheet && (
					<nav className="as-sheet" aria-label="Mobile">
						<a href={'/integrations'}>Integrations</a>
						<a href={'/pricing'}>Pricing</a>
						<a href={hubMeSignInUrl()}>Sign in</a>
						<details name="navigation">
							<summary>Product</summary>
							<ProductMenu />
						</details>
						<details name="navigation">
							<summary>Use cases</summary>
							<UseCaseMenu />
						</details>
						<details name="navigation">
							<summary>Developers</summary>
							<DeveloperMenu />
						</details>
						<a href={DOCS_URL}>Docs</a>
					</nav>
				)}
			</div>
		</header>
	);
}
