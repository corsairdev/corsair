import { Bridge, Harbour, Lock } from './crossings';
import { Balance, Chronometer, Sextant, Switchboard } from './instruments';
import { Catalogue, Eight, Lens, Press, Tower } from './work';

export const subjects = {
	switchboard: [
		Switchboard,
		'Telephone exchange',
		'One agent can reach several connected accounts.',
	],
	bridge: [
		Bridge,
		'Cable-stayed bridge',
		'Carry a Slack discussion into a Linear issue.',
	],
	lock: [Lock, 'Canal lock', 'Give a teammate access for a limited time.'],
	tower: [Tower, 'Control tower', 'See which agent made a call and when.'],
	eight: [
		Eight,
		'Rowing eight',
		'Coordinate a team around the same weekly update.',
	],
	harbour: [
		Harbour,
		'Container port',
		'Move work from a queue into a release digest.',
	],
	press: [Press, 'Cylinder press', 'Prepare a batch of drafts for review.'],
	catalogue: [
		Catalogue,
		'Card catalogue',
		'Look up a contact and pull the right history.',
	],
	lens: [Lens, 'Fresnel lens', 'Pick out decisions in a busy channel.'],
	chronometer: [
		Chronometer,
		'Marine chronometer',
		'Check the day’s schedule against the inbox.',
	],
	balance: [
		Balance,
		'Equal-arm balance',
		'Compare the cost of two ways to do the same job.',
	],
	sextant: [
		Sextant,
		'Marine sextant',
		'Find the next meeting and what to prepare.',
	],
} as const;
export type Subject = keyof typeof subjects;
export function storySubject(slug: string): Subject {
	return Object.hasOwn(stories, slug) ? stories[slug] : 'catalogue';
}
export const stories: Record<string, Subject> = {
	'draft-gmail-replies-with-claude': 'press',
	'slack-thread-to-linear-issue': 'bridge',
	'sales-call-prep-hubspot': 'catalogue',
	'github-pull-request-digest-slack': 'harbour',
	'executive-assistant-morning-briefing': 'chronometer',
	'weekly-update-notion-from-linear': 'eight',
	'summarize-slack-channels': 'lens',
	'github-issues-to-linear': 'tower',
	'slack-reminders': 'sextant',
	'best-claude-connectors': 'switchboard',
	'mcp-vs-cli': 'balance',
	'chatgpt-connectors': 'lock',
};
export const heroes = {
	apps: 'switchboard',
	agents: 'tower',
	team: 'lock',
	board: 'board',
} as const;

export function Print({
	subject,
	small = false,
}: {
	subject: Subject;
	small?: boolean;
}) {
	const [Art, name] = subjects[subject];
	return (
		<svg
			className={'as-draft ad-print' + (small ? ' ad-small' : '')}
			viewBox="0 0 640 390"
			strokeWidth={small ? 2.8 : 1.45}
			role={small ? undefined : 'img'}
			aria-hidden={small || undefined}
			aria-label={small ? undefined : name}
		>
			<Art small={small} />
		</svg>
	);
}
