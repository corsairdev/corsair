import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
export const modes = [
	{
		name: 'Read',
		note: 'Only reads run. Writes and destructive calls are blocked.',
		actions: ['Runs', 'Blocked', 'Blocked'],
	},
	{
		name: 'Cautious',
		note: 'Reads and writes run. Destructive calls need approval.',
		actions: ['Runs', 'Runs', 'Ask first'],
	},
	{
		name: 'Strict',
		note: 'Reads run. Writes need approval. Destructive calls are blocked.',
		actions: ['Runs', 'Ask first', 'Blocked'],
	},
	{
		name: 'Open',
		note: 'Open allows actions without asking.',
		actions: ['Runs', 'Runs', 'Runs'],
	},
];

const actionIndex = { read: 0, write: 1, destructive: 2 };
export function needsApproval(appId: string, risk: IntegrationRiskLevel) {
	return appId === 'youtube' && risk !== 'read';
}
// What a mode does in one app, in words.
export function modeNote(appId: string, { note, actions }: (typeof modes)[0]) {
	return needsApproval(appId, 'write') && actions[1] === 'Runs'
		? 'Reads run. Every change needs your approval.'
		: note;
}
export function operationOutcome(
	appId: string,
	risk: IntegrationRiskLevel,
	actions: string[],
) {
	const outcome = actions[actionIndex[risk]];
	return outcome === 'Runs' && needsApproval(appId, risk)
		? 'Ask first'
		: outcome;
}
