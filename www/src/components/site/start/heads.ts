import type { Step } from '@/lib/claim-passage';
import { MAX_APPS } from '@/lib/claim-passage';
import { plans } from '@/lib/plans';

/** What each step is called, and what it is for. */
export const heads: Record<Step, [title: string, lead: string]> = {
	claim: [
		'Pick your handle.',
		'Your handle becomes your address, like alex.lug.dev. Every agent you connect uses the same apps and rules.',
	],
	pick: [
		'Choose your apps.',
		`Choose 1–${MAX_APPS} apps here. Connect accounts after sign-in. Free includes ${plans.free.connections} connections. Two Gmail accounts count as two.`,
	],
	review: [
		'Choose your agents.',
		'Choose where you want to use Corsair. You can select more than one agent.',
	],
};
