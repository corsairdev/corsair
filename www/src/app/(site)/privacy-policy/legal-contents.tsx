'use client';

import { useEffect, useRef, useState } from 'react';

export function LegalContents() {
	const contents = useRef<HTMLDetailsElement>(null);
	const [sections, setSections] = useState<{ id: string; title: string }[]>([]);

	useEffect(() => {
		const headings =
			contents.current?.parentElement?.querySelectorAll('article h2');
		if (!headings?.length) return;

		const links = Array.from(headings, (heading, index) => {
			heading.id ||= 'section-' + (index + 1);
			return { id: heading.id, title: heading.textContent ?? '' };
		});
		setSections(links);
		const target = links.find(({ id }) => '#' + id === window.location.hash);
		if (target) document.getElementById(target.id)?.scrollIntoView();
	}, []);

	return (
		<details
			ref={contents}
			hidden={!sections.length}
			className="mx-auto max-w-3xl px-4 pt-8 md:px-6"
		>
			<summary className="cursor-pointer border-b border-border py-3 font-semibold">
				Jump to a section
			</summary>
			<nav
				aria-label="Document sections"
				className="grid gap-x-8 pt-4 text-sm sm:grid-cols-2"
			>
				{sections.map(({ id, title }) => (
					<a
						key={id}
						href={'#' + id}
						className="py-3 underline-offset-4 hover:underline"
					>
						{title}
					</a>
				))}
			</nav>
		</details>
	);
}
