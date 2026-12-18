'use client';
import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

/**
 * `ready` when the element first touches the screen, `play` once enough of it
 * shows. Stays undefined when motion is off or the page is never scrolled, so
 * the finished picture is always the default.
 */
export function useArrival<T extends HTMLElement>(share = 0.35) {
	const ref = useRef<T>(null);
	const [arrival, setArrival] = useState<'ready' | 'play'>();
	useEffect(() => {
		const node = ref.current;
		if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				if (entry.intersectionRatio < share) return setArrival('ready');
				setArrival('play');
				observer.disconnect();
			},
			{ threshold: [0, share] },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [share]);
	return [ref, arrival] as const;
}

export function Arrive({
	className,
	children,
}: {
	className: string;
	children: ReactNode;
}) {
	const [ref, arrival] = useArrival<HTMLDivElement>(0.3);
	return (
		<div ref={ref} className={className} data-arrival={arrival}>
			{children}
		</div>
	);
}
