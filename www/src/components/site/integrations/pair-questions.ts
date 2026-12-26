import { countActions } from '@/lib/integration-capabilities';
import { count } from '../kit/numbers';
import type { App } from './data';

type Side = Pick<App, 'name' | 'triggers'>;

function events(sides: Side[]) {
	const sizes = sides.map(({ name, triggers }) => ({
		name,
		size: countActions(triggers),
	}));
	const live = sizes.filter(({ size }) => size > 0);
	if (!live.length)
		return `Yes, for apps that send events. ${sizes.map(({ name }) => name).join(' and ')} send none to Corsair today, so run the task on a schedule or when you ask.`;
	return `Yes. ${live.map(({ name, size }) => `${name} has ${count(size, 'event')}`).join(' and ')} in Corsair. A routine can start from any of them.`;
}

/**
 * The questions of a page about two apps. Google ranks these pages for the
 * first three, so keep their words.
 */
export function pairQuestions(
	a: Side,
	b: Side,
	workflows: string[],
): [question: string, answer: string][] {
	const both = `${a.name} and ${b.name}`;
	return [
		[
			`Can ${a.name} connect with ${b.name}?`,
			`Yes. Connect each app once in Corsair. Then your agent can read in ${a.name} and act in ${b.name}, or the other way round, in one request.`,
		],
		[
			`What can I automate between ${both}?`,
			(workflows.length
				? `Some examples: ${workflows.slice(0, 3).join('; ')}. `
				: '') +
				'Ask your agent to do it once and check the result. Then make it a routine that runs on a schedule or after an event.',
		],
		['Does Corsair support real-time triggers?', events([a, b])],
		[
			'Do I need two MCP servers?',
			'No. Add one Corsair server to your agent. It reaches both accounts.',
		],
		[
			'Can I restrict one account?',
			'Yes. Set the account to Read to block changes there. A Read link blocks writes across both apps.',
		],
	];
}
