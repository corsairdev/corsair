'use client';

import { useState } from 'react';
import type { Need } from '@/components/site/compare/comparison-choices';
import { CompareDrawing } from '@/components/site/drawing/page-drawings';
import { Choices } from '@/components/site/kit/choices';
import { Switches } from '@/components/site/kit/rows';
import { OurMark } from './our-mark';

const ours = '/brand/svg/corsair-mark-light.svg';

// Switch on what you need. The scale leans to the product that fits more of it.
export function Weigh({
	name,
	logo,
	needs,
}: {
	name: string;
	logo: string;
	needs: readonly Need[];
}) {
	const [on, setOn] = useState(() => needs.map(() => false));
	const count = (side: Need[1]) =>
		needs.filter((need, i) => on[i] && need[1] === side).length;
	const us = count('us');
	const them = count('them');
	return (
		<div className="cmp-weigh">
			<CompareDrawing lean={them - us} marks={[ours, logo]} />
			<p aria-live="polite">
				{us + them === 0
					? 'What do you need? Switch it on.'
					: us === them
						? `It is even: ${us} for Corsair and ${them} for ${name}.`
						: us > them
							? `Corsair fits better: ${us} to ${them}.`
							: `${name} fits better: ${them} to ${us}.`}
			</p>
			<Switches
				label="What do you need?"
				options={needs.map(([need, side]) => ({
					name: need,
					mark: side === 'us' ? <OurMark /> : <img src={logo} alt="" />,
				}))}
				on={on}
				flip={(at) => setOn(on.map((yes, i) => (i === at ? !yes : yes)))}
			/>
		</div>
	);
}

export type Matter = {
	name: string;
	// Who to pick, and why.
	pick: string;
	why: string;
	them: boolean;
	logo: string;
	href: string;
	label: string;
};
// One thing that matters most, and the product to pick for it.
export function Pick({ matters }: { matters: Matter[] }) {
	const [chosen, choose] = useState<number>();
	const now = chosen === undefined ? undefined : matters[chosen];
	return (
		<div className="cmp-weigh">
			<CompareDrawing
				lean={now ? (now.them ? 2 : -2) : 0}
				marks={[ours, now?.logo ?? matters[0].logo]}
			/>
			<Choices
				label="What matters most to you?"
				options={matters}
				chosen={chosen}
				pick={choose}
			/>
			<p aria-live="polite">
				{now ? (
					<>
						<strong>Pick {now.pick}.</strong> {now.why}{' '}
						<a href={now.href}>{now.label}</a>
					</>
				) : (
					'What matters most to you? Choose one.'
				)}
			</p>
		</div>
	);
}
