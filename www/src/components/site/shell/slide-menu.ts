import type { RefObject } from 'react';
import { useEffect, useRef } from 'react';

// How far up you go before the menu comes back. A small correction is less.
const UP = 120;
const REST = 1000;

/**
 * One bar at a time. The menu slides away when the row of tabs reaches it, and
 * comes back over the tabs when you scroll up or point at our mark. The look
 * follows from data-menu on the page (header.css).
 */
export function useSlidingMenu(tabs: RefObject<HTMLElement | null>) {
	// Until then a jump to a tab is under way, which says nothing about the menu.
	const jump = useRef(0);
	useEffect(() => {
		const root = document.documentElement;
		const menu = document.querySelector<HTMLElement>('.ah > header');
		const mark = tabs.current?.querySelector('.tabs-home');
		if (!menu) return;
		let last = window.scrollY;
		let up = 0;
		let timer = 0;
		const show = (on: boolean) => {
			root.dataset.menu = on ? 'in' : 'away';
		};
		const reached = () =>
			(tabs.current?.getBoundingClientRect().top ?? 0) <= menu.offsetHeight;
		const look = () => {
			const moved = window.scrollY - last;
			last = window.scrollY;
			if (!reached()) {
				up = 0;
				show(true);
			} else if (moved > 0 || Date.now() < jump.current) {
				up = 0;
				show(false);
			} else {
				up -= moved;
				if (up > UP) show(true);
			}
		};
		const point = () => {
			timer = window.setTimeout(show, 120, true);
		};
		const pass = () => window.clearTimeout(timer);
		const leave = () => {
			if (reached() && up <= UP) show(false);
		};
		show(!reached());
		window.addEventListener('scroll', look, { passive: true });
		mark?.addEventListener('mouseenter', point);
		mark?.addEventListener('mouseleave', pass);
		menu.addEventListener('mouseleave', leave);
		return () => {
			pass();
			root.removeAttribute('data-menu');
			window.removeEventListener('scroll', look);
			mark?.removeEventListener('mouseenter', point);
			mark?.removeEventListener('mouseleave', pass);
			menu.removeEventListener('mouseleave', leave);
		};
	}, [tabs]);
	return () => {
		jump.current = Date.now() + REST;
	};
}
