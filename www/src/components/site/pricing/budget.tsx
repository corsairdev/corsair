'use client';

import type { ReactNode } from 'react';
import { createContext, use, useMemo, useState } from 'react';
import { creditsAt, start, stretchAt } from './credit-scale';
import { plans } from './plans';

// The amount moves with every step of a drag. The lit plan and the two setters
// stay still, so the cards don't render again with each step.
type Amount = { position: number; credits: number };
type Choice = {
	// The plan that is lit.
	plan: number;
	spend: (position: number) => void;
	choose: (plan: number) => void;
};
const AmountContext = createContext<Amount | null>(null);
const ChoiceContext = createContext<Choice | null>(null);

function inside<T>(value: T | null) {
	if (!value) throw new Error('Put this inside <Budget>');
	return value;
}
export const useAmount = () => inside(use(AmountContext));
export const useChoice = () => inside(use(ChoiceContext));

// One amount for the slider, the plans and what the balance buys.
export function Budget({ children }: { children: ReactNode }) {
	const [position, setPosition] = useState(start);
	const [chosen, setChosen] = useState<number | null>(null);
	const stretch = stretchAt(position);
	const plan = chosen ?? Math.min(stretch, plans.length - 1);
	const amount = useMemo(
		() => ({ position, credits: creditsAt(position, stretch) }),
		[position, stretch],
	);
	const choice = useMemo(
		() => ({
			plan,
			spend: (next: number) => {
				setPosition(next);
				setChosen(null);
			},
			choose: setChosen,
		}),
		[plan],
	);
	return (
		<ChoiceContext value={choice}>
			<AmountContext value={amount}>{children}</AmountContext>
		</ChoiceContext>
	);
}
