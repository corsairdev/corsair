'use client';

import { useEffect, useState } from 'react';
import { Choices } from '../kit/choices';
import type { Product } from '../shell/products';
import { products, slugs } from '../shell/products';
import { AgentsStory } from './agents-story';
import { BoardStory } from './board-story';
import { AppsStory } from './packing';
import { TeamStory } from './team-story';
import './product-family.css';

const stories: Record<Product, () => React.ReactNode> = {
	apps: AppsStory,
	agents: AgentsStory,
	team: TeamStory,
	board: BoardStory,
};

// Four products under each other. On a phone they share one place, and you
// pick which one is in it.
export function ProductFamily() {
	const [shown, show] = useState(0);
	useEffect(() => {
		const asked = slugs.findIndex(
			(slug) => '#' + slug === window.location.hash,
		);
		if (asked > 0) show(asked);
	}, []);
	return (
		<div className="pf">
			<div className="as-width pf-pick">
				<Choices
					label="Products"
					options={slugs.map((slug) => ({ name: products[slug].name }))}
					chosen={shown}
					pick={show}
				/>
			</div>
			{slugs.map((product, index) => {
				const Story = stories[product];
				return (
					<section key={product} id={product} data-shown={index === shown}>
						<div
							className={
								'as-width as-slice product-story' +
								(index % 2 === 0 ? ' story-reverse' : '')
							}
						>
							<Story />
						</div>
					</section>
				);
			})}
		</div>
	);
}
