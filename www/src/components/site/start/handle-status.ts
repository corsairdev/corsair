import type { StartSkill } from '@/lib/claim-skills';
import { skillBySlug } from '@/lib/gateway-skills';
import type { PassageApi } from './use-passage';

type Tone = 'note' | 'bad' | 'good';

function formatHint(handle: string): string {
	if (/[^a-z0-9-]/.test(handle)) {
		return 'Use only lowercase letters, numbers and hyphens.';
	}
	if (handle.startsWith('-') || handle.endsWith('-')) {
		return "It can't start or end with a hyphen.";
	}
	return "It can't have two hyphens there.";
}

/** What to say about the handle as it is now. */
export function handleStatus(
	api: PassageApi,
	skills: readonly StartSkill[],
): { text: string; tone: Tone } {
	const { p, problem, checkFailed, claimReady } = api;
	const skill = p.skill ? skillBySlug(skills, p.skill) : undefined;
	if (!p.handle) {
		return {
			text: skill
				? `Pick a name, then you'll set up ${skill.name}.`
				: 'Lowercase letters, numbers and hyphens, up to 32.',
			tone: 'note',
		};
	}
	if (problem === 'checking')
		return { text: `Checking ${p.handle}.lug.dev…`, tone: 'note' };
	if (problem === 'taken')
		return { text: `${p.handle}.lug.dev is taken.`, tone: 'bad' };
	if (problem === 'reserved') {
		return { text: 'That name is reserved. Try another.', tone: 'bad' };
	}
	if (problem === 'blocked') {
		return { text: "That name isn't available. Try another.", tone: 'bad' };
	}
	if (problem === 'format') return { text: formatHint(p.handle), tone: 'bad' };
	if (checkFailed) {
		return {
			text: "Couldn't check right now. Corsair checks again before you sign in.",
			tone: 'note',
		};
	}
	if (claimReady) return { text: `${p.handle}.lug.dev is free.`, tone: 'good' };
	return { text: '', tone: 'note' };
}
