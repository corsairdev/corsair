'use client';

import { useEffect, useState } from 'react';

type Part = { id: string; label: string };

/** The parts of an article, beside it. The one you are reading is marked. */
export function Contents({ parts }: { parts: Part[] }) {
	const [now, setNow] = useState('');
	useEffect(() => {
		const titles = parts
			.map(({ id }) => document.getElementById(id))
			.filter((title) => title !== null);
		const look = () =>
			setNow(
				titles.findLast((title) => title.getBoundingClientRect().top < 160)
					?.id ?? '',
			);
		look();
		window.addEventListener('scroll', look, { passive: true });
		return () => window.removeEventListener('scroll', look);
	}, [parts]);
	return (
		<nav className="ar-parts" aria-label="In this article">
			<strong>In this article</strong>
			{parts.map(({ id, label }) => (
				<a
					key={id}
					href={'#' + id}
					aria-current={now === id ? 'location' : undefined}
				>
					{label}
				</a>
			))}
		</nav>
	);
}
