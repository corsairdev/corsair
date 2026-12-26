'use client';

import type { KeyboardEvent, ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { calm } from '../kit/motion';

export type Tab = { id: string; label: string; note?: string };

const barHeight = () =>
	Number.parseFloat(
		getComputedStyle(document.querySelector('.ah') ?? document.body)
			.getPropertyValue('--bar')
			.trim(),
	) || 72;

// One line of tabs under the opening of a page. It stays under the menu while
// you read. Every page with parts uses this bar and nothing else.
function Bar({
	tabs,
	current,
	label,
	open,
	pick,
}: {
	tabs: Tab[];
	// The part you are reading.
	current: string;
	label: string;
	// The view that is open. Given with `pick`: all tabs but the first open a
	// view in the same place. Without them every tab is a link down the page.
	open?: string;
	pick?: (id: string) => void;
}) {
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
		pick(views[to].id);
		e.currentTarget.querySelectorAll('a')[to].focus({ preventScroll: true });
	}
	return (
		<nav className="tabs" aria-label={label}>
			<div ref={line} className="as-width" data-more={more}>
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
		</nav>
	);
}

// A long page: each tab is a section further down.
export function PageTabs({ tabs }: { tabs: Tab[] }) {
	const [current, setCurrent] = useState('');
	useEffect(() => {
		const parts = tabs
			.map(({ id }) => document.getElementById(id))
			.filter((part) => part !== null);
		function update() {
			let active = '';
			const line = barHeight() + 120;
			for (const part of parts)
				if (part.getBoundingClientRect().top <= line) active = part.id;
			setCurrent(active);
		}
		update();
		window.addEventListener('scroll', update, { passive: true });
		return () => window.removeEventListener('scroll', update);
	}, [tabs]);
	return <Bar tabs={tabs} current={current} label="On this page" />;
}

// An app page: the opening is the first tab and fills the screen. The other
// tabs open in the same place under the bar, one at a time. All of them are in
// the page for search engines, deep links and browsers without scripts.
export function ViewTabs({
	opening,
	name,
	views,
}: {
	opening: ReactNode;
	// The first tab: the page's own opening.
	name: string;
	views: (Tab & { body: ReactNode })[];
}) {
	const mark = useRef<HTMLDivElement>(null);
	const [on, setOn] = useState(views[0].id);
	const [top, setTop] = useState(true);
	const place = () =>
		(mark.current?.getBoundingClientRect().top ?? 0) +
		window.scrollY -
		barHeight();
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
