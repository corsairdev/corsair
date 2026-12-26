import { packUsdPerThousand } from '@/lib/plans';
import { number } from '../kit/numbers';
import { plans, usageScale } from './plans';

// The slider travels one step for each plan. The handle stays exactly where it
// is dropped; only the amount rounds.
const ranges = plans.map((plan, i) => ({
	min: plans[i - 1]?.credits ?? usageScale.min,
	max: plan.credits ?? usageScale.max,
	step: usageScale.steps[i],
}));
export function positionFor(credits: number) {
	const index = ranges.findIndex((range) => credits <= range.max);
	const { min, max } = ranges[index];
	return index + (credits - min) / (max - min);
}
export function creditsAt(position: number, index: number) {
	const { min, max, step } = ranges[index];
	const steps = Math.round(((position - index) * (max - min)) / step);
	// Anything past a plan's limit belongs to the next one.
	return Math.min(max, min + Math.max(index ? 1 : 0, steps) * step);
}
export function keyboardPosition(key: string, index: number, credits: number) {
	const { min, max, step } = ranges[index];
	switch (key) {
		case 'Home':
			return 0;
		case 'End':
			return plans.length;
		case 'PageUp':
			return index < plans.length - 1 ? index + 2 : plans.length;
		case 'PageDown':
			return index > 0 ? index : 0;
		case 'ArrowUp':
		case 'ArrowRight':
			return positionFor(
				Math.min(
					usageScale.max,
					credits +
						(credits === max ? (ranges[index + 1]?.step ?? step) : step),
				),
			);
		case 'ArrowDown':
		case 'ArrowLeft':
			return positionFor(Math.max(min, credits - step));
	}
}
// Where the handle stands when the page opens.
export const start = positionFor(usageScale.initial);
// Which plan covers an amount, and what the plan below it would cost.
export function advice(credits: number) {
	const cover = plans.find((p) => p.credits !== null && p.credits >= credits);
	const below = plans
		.filter((p) => p.credits !== null && p.credits < credits)
		.at(-1);
	const extra = credits - (below?.credits ?? 0);
	const packs = (extra / 1000) * packUsdPerThousand;
	return [
		cover ? cover.name + ' covers it.' : 'Enterprise has custom credits.',
		below &&
			`On ${below.name}, the extra ${number(extra)} cost $${packs.toFixed(Number.isInteger(packs) ? 0 : 2)}.`,
	]
		.filter(Boolean)
		.join(' ');
}

// The plan whose stretch of the bar the handle is on.
export const stretchAt = (position: number) =>
	Math.max(0, Math.ceil(position) - 1);
