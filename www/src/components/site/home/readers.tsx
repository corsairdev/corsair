'use client';

import type { CSSProperties, MouseEvent, ReactNode } from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { calm } from '../kit/motion';
import { Brief, PageText, PixelStation, TEXT } from './machine';
import './readers.css';
import './machine.css';

const HASH = '#machine';

/**
 * The homepage for people, or as a machine sees it: the same places in pixels,
 * then the whole page as text. The switch stays where it is. Without scripts,
 * and for an agent that follows links, "For machines" is the text itself.
 */
export function Readers({
	title,
	people,
	drawing,
}: {
	title: ReactNode;
	people: ReactNode;
	drawing: ReactNode;
}) {
	const hero = useRef<HTMLElement>(null);
	const [machine, setMachine] = useState(false);
	// How tall the opening for people is. The other one takes the same room.
	const [first, setFirst] = useState(0);
	useEffect(() => {
		const read = () => {
			const to = window.location.hash === HASH;
			if (to) setFirst((tall) => tall || (hero.current?.offsetHeight ?? 0));
			setMachine(to);
		};
		read();
		window.addEventListener('hashchange', read);
		return () => window.removeEventListener('hashchange', read);
	}, []);
	// The look of the whole page follows from this one word (machine.css). Before
	// the browser draws, so nobody sees one side in the look of the other.
	useLayoutEffect(() => {
		if (!machine) return;
		const root = document.documentElement;
		root.setAttribute('data-reader', 'machine');
		return () => root.removeAttribute('data-reader');
	}, [machine]);
	const turn = (to: boolean) => (e: MouseEvent) => {
		if (e.metaKey || e.ctrlKey || e.shiftKey) return;
		e.preventDefault();
		if (to === machine) return;
		const root = document.documentElement;
		const go = () => {
			flushSync(() => {
				if (to) setFirst(hero.current?.offsetHeight ?? 0);
				setMachine(to);
			});
			window.scrollTo({ top: 0, behavior: 'instant' });
		};
		const { pathname, search } = window.location;
		window.history.replaceState(null, '', pathname + search + (to ? HASH : ''));
		if (!document.startViewTransition || calm()) {
			go();
			return;
		}
		root.classList.add('mc-turn');
		const done = () => root.classList.remove('mc-turn');
		document.startViewTransition(go).finished.then(done, done);
	};
	return (
		<section
			ref={hero}
			className="as-width as-hero rd-hero"
			style={{ '--first': first + 'px' } as CSSProperties}
		>
			<div className="as-intro">
				{title}
				<div hidden={machine}>{people}</div>
				<div hidden={!machine}>
					<Brief />
				</div>
			</div>
			<nav className="rd-switch" aria-label="Read this page as">
				<a href="/" aria-current={!machine} onClick={turn(false)}>
					For humans
				</a>
				<a
					href={TEXT}
					type="text/markdown"
					aria-current={machine}
					onClick={turn(true)}
				>
					For machines
				</a>
			</nav>
			<div hidden={machine}>{drawing}</div>
			{machine && (
				<>
					<PixelStation />
					<PageText />
				</>
			)}
		</section>
	);
}
