import { clean } from '../kit/plain-text';
import { samples } from './access';
import type { AskDraft } from './asks';
import { HAND_ASKS } from './asks';
import type { App } from './data';

/** One call of each kind, and more from other groups when a kind is missing. */
export function pickCalls(app: App) {
	const picks = samples(app);
	for (const group of app.groups) {
		if (picks.length >= 3) break;
		const op = group.actions.find(
			(one) => one.riskLevel && !picks.some((pick) => pick.id === one.id),
		);
		if (op?.riskLevel) picks.push({ ...op, riskLevel: op.riskLevel });
	}
	return picks;
}

/** The questions we wrote for an app, while the catalog has all their calls. */
export const writtenExamples = ({
	id,
	ops,
}: Pick<App, 'id' | 'ops'>): AskDraft[] =>
	(HAND_ASKS[id] ?? []).filter(
		({ calls }) =>
			!(id === 'github' && calls.includes('pullRequests.list')) &&
			calls.every((call) => ops.some((op) => op.id === call)),
	);

export const callExamples = (picks: ReturnType<typeof pickCalls>): AskDraft[] =>
	picks.map((op) => ({ ask: clean(op.label), calls: [op.id] }));
