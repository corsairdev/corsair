import type { ClientPageApp } from '@/lib/client-pages';
import type { IntegrationRiskLevel } from '@/lib/integration-page.types';
import { clean } from '../kit/plain-text';
import { needsApproval } from '../products/access-modes';
import type { App } from './data';
import { PermissionTable } from './permission-table';

const rules = {
	read: 'Read and Strict allow this call.',
	write:
		'Read blocks this change. Strict asks for approval. Cautious allows it.',
	destructive: 'Read and Strict block this call. Cautious asks for approval.',
};

export function access(appId: string, risk: IntegrationRiskLevel) {
	if (needsApproval(appId, risk) && risk === 'write')
		return 'Read blocks this change. Cautious, Strict and Open require approval.';
	if (needsApproval(appId, risk) && risk === 'destructive')
		return 'Read and Strict block this call. Cautious and Open require approval.';
	return rules[risk];
}

export function readPrompt(question: string) {
	return (
		clean(question) + ' Use only read operations. Keep the answer in this chat.'
	);
}

export function previewPrompt(name: string, operation: string) {
	return (
		'Explain how to use ' +
		operation +
		' in ' +
		name +
		'. Show the required inputs with fictional values, the expected result and any side effects. Do not call the app or run code.'
	);
}

// Prefer the actions in the app guide, but use the current catalog for risk.
export function samples(app: Pick<App, 'ops'>, guide?: ClientPageApp | null) {
	const levels: IntegrationRiskLevel[] = ['read', 'write', 'destructive'];
	return levels.flatMap((level) => {
		const preferred =
			level === 'read'
				? guide?.pairs.claude?.prompts[0]?.uses[0]
				: guide?.approval[level]?.op;
		const options = app.ops.filter((o) => (o.riskLevel ?? 'write') === level);
		const op =
			options.find((o) => o.id === preferred) ??
			options.find((o) => o.popular) ??
			options.find((o) =>
				/\.(list|search|create|send|update|delete|post)$/.test(o.id),
			) ??
			options[0];
		return op ? [{ ...op, riskLevel: level }] : [];
	});
}

// The kinds of calls an app has, the calmest first.
export const levelsOf = ({ risk }: Pick<App, 'risk'>) =>
	(['read', 'write', 'destructive'] as const).filter((level) => risk[level]);

export function Permissions({
	app,
	guide,
}: {
	app: App;
	guide?: ClientPageApp | null;
}) {
	return (
		// Only the name: the whole app would go into the page a second time.
		<PermissionTable
			app={{ id: app.id, name: app.name }}
			operations={samples(app, guide)}
		/>
	);
}
