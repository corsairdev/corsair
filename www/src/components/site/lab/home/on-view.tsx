'use client';
import { useEffect, useRef } from 'react';

// Only decorate the server-rendered drawing. If scripts or motion are off,
// its resting state is already visible.
export function OnView({
	className,
	children,
}: {
	className: string;
	children: React.ReactNode;
}) {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const node = ref.current;
		if (
			!node ||
			!('IntersectionObserver' in window) ||
			matchMedia('(prefers-reduced-motion: reduce)').matches
		)
			return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				node.classList.add('as-drawn');
				observer.disconnect();
			},
			{ threshold: 0.08 },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	return (
		<div ref={ref} className={className}>
			{children}
		</div>
	);
}
