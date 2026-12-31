'use client';

import type { KeyboardEvent, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Mark } from '@/components/site/brand';
import { CLAIM_HREF } from '@/lib/site-links';
import { calm } from '../kit/motion';
import { useSlidingMenu } from './slide-menu';

export type Tab = { id: string; label: string; note?: string };
// What the page is about, and its button. They come into the bar when it is at
// the top, because the menu and the opening are out of view then.
type Sides = { subject: ReactNode; action: ReactNode };

// One line of tabs under the opening of a page. It stays at the top while you
// read, and takes turns there with the menu (slide-menu.ts). Every page with
// parts uses this bar and nothing else.
function Bar({
	tabs,
	current,
	label,
	open,
	pick,
	sides,
}: {
	tabs: Tab[];
	// The part you are reading.
	current: string;
	label: string;
	// The view that is open. Given with `pick`: all tabs but the first open a
	// view in the same place. Without them every tab is a link down the page.
	open?: string;
	pick?: (id: string) => void;
	sides: Sides;
}) {
	const bar = useRef<HTMLElement>(null);
	const jump = useSlidingMenu(bar);
	const [stuck, setStuck] = useState(false);
	useEffect(() => {
		const look = () =>
			setStuck((bar.current?.getBoundingClientRect().top ?? 1) < 1);
		look();
		window.addEventListener('scroll', look, { passive: true });
		return () => window.removeEventListener('scroll', look);
	}, []);
	const line = useRef<HTMLDivElement>(null);
	const at = tabs.findIndex((tab) => tab.id === current);
	useEffect(() => {
		const box = line.current;
		const tab = box?.querySelectorAll('a')[at];
		if (!box || !tab || box.scrollWidth <= box.clientWidth) return;
		box.scrollTo({
			left: tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2,
			behavior: calm() ? 'auto' : 'smooth',
		});
	}, [at]);
	// There is more to the right than fits.
	const [more, setMore] = useState(false);
	useEffect(() => {
		const box = line.current;
		if (!box) return;
		const look = () =>
			setMore(box.scrollLeft + box.clientWidth < box.scrollWidth - 6);
		look();
		const resized = new ResizeObserver(look);
		resized.observe(box);
		box.addEventListener('scroll', look, { passive: true });
		return () => {
			resized.disconnect();
			box.removeEventListener('scroll', look);
		};
	}, []);
	const link = ({ id, label: name, note }: Tab, more?: object) => (
		<a
			key={id}
			href={'#' + id}
			data-on={id === current}
			{...more}
			onClick={(e) => {
				jump();
				if (!pick || e.metaKey || e.ctrlKey || e.shiftKey) return;
				e.preventDefault();
				pick(id);
			}}
		>
			{name}
			{note && <small>{note}</small>}
		</a>
	);
	// A link to a part of the page that is always there.
	const place = (tab: Tab) =>
		link(tab, {
			'aria-current': tab.id === current ? 'location' : undefined,
		});
	const [opening, ...views] = tabs;
	// The arrow keys go from view to view.
	function step(e: KeyboardEvent<HTMLDivElement>) {
		const now = views.findIndex((view) => view.id === open);
		const to = {
			ArrowRight: (now + 1) % views.length,
			ArrowLeft: (now - 1 + views.length) % views.length,
			Home: 0,
			End: views.length - 1,
		}[e.key];
		if (!pick || to === undefined) return;
		e.preventDefault();
		jump();
		pick(views[to].id);
		e.currentTarget.querySelectorAll('a')[to].focus({ preventScroll: true });
	}
	return (
		<nav ref={bar} className="tabs" aria-label={label} data-stuck={stuck}>
			<div className="as-width">
				<div className="tabs-side">
					<a href="/" className="tabs-home" aria-label="corsair.dev home">
						<Mark />
					</a>
					{sides.subject}
				</div>
				<div ref={line} className="tabs-line" data-more={more}>
					{pick ? (
						<>
							{place(opening)}
							<div role="tablist" aria-label={label} onKeyDown={step}>
								{views.map((view) =>
									link(view, {
										id: 'tab-' + view.id,
										role: 'tab',
										'aria-selected': view.id === open,
										'aria-controls': 'view-' + view.id,
										tabIndex: view.id === open ? 0 : -1,
									}),
								)}
							</div>
						</>
					) : (
						tabs.map(place)
					)}
				</div>
				<div className="tabs-side">{sides.action}</div>
			</div>
		</nav>
	);
}

// A long page: each tab is a section further down.
export function PageTabs({ tabs, name }: { tabs: Tab[]; name: string }) {
	const [current, setCurrent] = useState('');
	useEffect(() => {
		const parts = tabs
			.map(({ id }) => document.getElementById(id))
			.filter((part) => part !== null);
		function update() {
			let active = '';
			const line = 180;
			for (const part of parts)
				if (part.getBoundingClientRect().top <= line) active = part.id;
			setCurrent(active);
		}
		update();
		window.addEventListener('scroll', update, { passive: true });
		return () => window.removeEventListener('scroll', update);
	}, [tabs]);
	return (
		<Bar
			tabs={tabs}
			current={current}
			label="On this page"
			sides={{
				subject: <span>{name}</span>,
				action: (
					<a className="as-start" href={CLAIM_HREF}>
						Start free
					</a>
				),
			}}
		/>
	);
}

// An app page: the opening is the first tab and fills the screen. The other
// tabs open in the same place under the bar, one at a time. All of them are in
// the page for search engines, deep links and browsers without scripts.
export function ViewTabs({
	opening,
	name,
	views,
	sides,
}: {
	opening: ReactNode;
	sides: Sides;
	// The first tab: the page's own opening.
	name: string;
	views: (Tab & { body: ReactNode })[];
}) {
	const mark = useRef<HTMLDivElement>(null);
	const [on, setOn] = useState(views[0].id);
	const [top, setTop] = useState(true);
	const place = () =>
		(mark.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
	useEffect(() => {
		function scroll() {
			setTop(window.scrollY < place() - window.innerHeight * 0.35);
		}
		function open() {
			const id = decodeURIComponent(window.location.hash.slice(1));
			if (!id) return;
			const target =
				document.getElementById(id) ??
				document.querySelector(`[data-view="${CSS.escape(id)}"]`);
			const view = target?.closest<HTMLElement>('[data-view]')?.dataset.view;
			if (!target || !view) return;
			setOn(view);
			requestAnimationFrame(() => {
				if (id === view) window.scrollTo({ top: place(), behavior: 'auto' });
				else target.scrollIntoView();
			});
		}
		scroll();
		open();
		window.addEventListener('scroll', scroll, { passive: true });
		window.addEventListener('hashchange', open);
		return () => {
			window.removeEventListener('scroll', scroll);
			window.removeEventListener('hashchange', open);
		};
	}, []);
	function pick(id: string) {
		const behavior = calm() ? 'auto' : 'smooth';
		if (id === 'setup') {
			window.history.replaceState(null, '', window.location.pathname);
			window.scrollTo({ top: 0, behavior });
			return;
		}
		window.history.replaceState(null, '', '#' + id);
		// From the opening, travel down to the tab. Between two tabs, stay put.
		const stuck = window.scrollY >= place() - 2;
		setOn(id);
		requestAnimationFrame(() =>
			window.scrollTo({ top: place(), behavior: stuck ? 'auto' : behavior }),
		);
	}
	return (
		<div className="views">
			<div className="views-front">{opening}</div>
			<div ref={mark} />
			<Bar
				label={name}
				tabs={[{ id: 'setup', label: name }, ...views]}
				current={top ? 'setup' : on}
				open={on}
				pick={pick}
				sides={sides}
			/>
			{views.map(({ id, body }) => (
				<div
					key={id}
					id={'view-' + id}
					role="tabpanel"
					aria-labelledby={'tab-' + id}
					data-view={id}
					data-on={id === on}
				>
					{body}
				</div>
			))}
		</div>
	);
}
