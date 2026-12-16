'use client';

import { useEffect, useRef, useState } from 'react';

export type ReadingTocItem = {
	id: string;
	label: string;
	/** Shown beside the label, e.g. the number of tools in that section. */
	count?: number;
};

/**
 * "On this page": the sections down the left of a reading page. The item for
 * the section in view is marked, and the marker slides to it.
 */
export function ReadingToc({
	items,
	label = 'On this page',
}: {
	items: ReadingTocItem[];
	label?: string;
}) {
	const [active, setActive] = useState(items[0]?.id);
	const listRef = useRef<HTMLOListElement>(null);
	const [marker, setMarker] = useState<{ top: number; height: number }>();

	useEffect(() => {
		const sections = items
			.map((item) => document.getElementById(item.id))
			.filter((el): el is HTMLElement => el !== null);
		if (sections.length === 0) return;

		// The active section is the last one whose top has passed a line a
		// third of the way down the screen; at the bottom of the page it is
		// the last section, even when that one is short.
		const update = () => {
			const line = window.innerHeight / 3;
			let current = sections[0].id;
			for (const section of sections) {
				if (section.getBoundingClientRect().top <= line) current = section.id;
			}
			const atEnd =
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4;
			if (atEnd) current = sections[sections.length - 1].id;
			setActive(current);
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, [items]);

	useEffect(() => {
		const link = listRef.current?.querySelector<HTMLElement>(
			`a[href="#${CSS.escape(active ?? '')}"]`,
		);
		if (link) setMarker({ top: link.offsetTop, height: link.offsetHeight });
	}, [active]);

	if (items.length < 2) return null;

	return (
		<nav aria-label={label} className="reading-toc">
			<p className="reading-toc-label">{label}</p>
			<ol ref={listRef}>
				{marker ? (
					<span
						aria-hidden
						className="reading-toc-marker"
						style={{
							top: 0,
							height: marker.height,
							transform: `translateY(${marker.top}px)`,
						}}
					/>
				) : null}
				{items.map((item) => (
					<li key={item.id}>
						<a
							href={`#${item.id}`}
							aria-current={active === item.id ? 'true' : undefined}
						>
							<span>{item.label}</span>
							{item.count !== undefined ? (
								<span className="reading-toc-count">{item.count}</span>
							) : null}
						</a>
					</li>
				))}
			</ol>
		</nav>
	);
}
