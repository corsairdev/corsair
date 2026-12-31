'use client';

import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Choices } from '../kit/choices';

export type GuideGroup = {
	name: string;
	// For the button on a phone.
	short: string;
	ids: string[];
	guides: ReactNode;
};

// The kinds of agent under each other. On a phone they share one place, and
// you pick which one is in it.
export function GuideGroups({ groups }: { groups: GuideGroup[] }) {
	const [picked, pick] = useState<number>();
	const shown = picked ?? 0;
	useEffect(() => {
		const find = () => {
			const asked = groups.findIndex(({ ids }) =>
				ids.includes(window.location.hash.slice(1)),
			);
			if (asked >= 0) pick(asked);
		};
		find();
		window.addEventListener('hashchange', find);
		return () => window.removeEventListener('hashchange', find);
	}, [groups]);
	return (
		<div className="gd" data-picked={picked !== undefined}>
			<Choices
				label="Kind of agent"
				options={groups.map(({ short }) => ({ name: short }))}
				chosen={shown}
				pick={pick}
			/>
			{groups.map(({ name, guides }, i) => (
				<section key={name} data-shown={i === shown}>
					<h3>{name}</h3>
					{guides}
				</section>
			))}
		</div>
	);
}
