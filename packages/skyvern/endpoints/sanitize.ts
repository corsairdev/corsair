import type { SkyvernOperationId } from './operation-types';

const agentDefinitions = new Set<SkyvernOperationId>([
	'agents.get',
	'agents.create',
	'agents.update',
	'agents.move',
	'agents.list',
	'agents.listVersions',
]);

const runReads = new Set<SkyvernOperationId>([
	'artifacts.list',
	'jobApplications.listRuns',
	'runs.get',
	'runs.getTimeline',
	'runs.list',
	'runs.listAgents',
	'runs.listByAgent',
	'agents.run',
	'runs.cancel',
	'runs.retry',
	'tasks.run',
	'tasks.login',
	'tasks.downloadFiles',
	'jobApplications.submit',
	'jobApplications.extract',
]);

const privateRunFields = new Set([
	'browser_address',
	'download_url',
	'file_url',
	'recording_url',
	'screenshot_urls',
	'signed_url',
]);

function maskBlockLinks(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || Array.isArray(value))
		return value;
	return Object.fromEntries(
		Object.entries(value).flatMap(([key, child]) => {
			if (key === 'artifact_url' || key === 'downloaded_file_urls') return [];
			if (
				(key === 'downloaded_files' || key === 'emails') &&
				Array.isArray(child)
			) {
				return [
					[
						key,
						child.map((item) =>
							item && typeof item === 'object' && !Array.isArray(item)
								? Object.fromEntries(
										Object.entries(item).filter(([field]) => field !== 'url'),
									)
								: item,
						),
					],
				];
			}
			return [[key, child]];
		}),
	);
}

function maskWorkflowOutput(value: unknown): unknown {
	if (typeof value !== 'object' || value === null || Array.isArray(value))
		return value;
	return Object.fromEntries(
		Object.entries(value).map(([label, data]) => [label, maskBlockLinks(data)]),
	);
}

function walk(
	value: unknown,
	clean: (
		key: string,
		value: unknown,
		parent: Record<string, unknown>,
		field?: string,
	) => unknown,
	field?: string,
): unknown {
	if (Array.isArray(value))
		return value.map((item) => walk(item, clean, field));
	if (value === null || typeof value !== 'object') return value;
	const data = value as Record<string, unknown>;
	return Object.fromEntries(
		Object.entries(data).flatMap(([key, child]) => {
			const safe = clean(key, child, data, field);
			if (safe === undefined) return [];
			return [
				[
					key,
					key === 'output' ||
					key === 'extracted_information' ||
					(key === 'parameters' && field === 'run_request')
						? safe
						: walk(safe, clean, key),
				],
			];
		}),
	);
}

export function sanitizeSkyvernRead(
	id: SkyvernOperationId,
	value: unknown,
): unknown {
	if (agentDefinitions.has(id)) {
		return walk(value, (key, child, parent) => {
			if (parent.block_type !== 'http_request' || child == null) return child;
			if (key === 'body') return null;
			if (key === 'url' && typeof child === 'string')
				return child.split(/[?#]/, 1)[0];
			if (
				key === 'headers' &&
				typeof child === 'object' &&
				!Array.isArray(child)
			) {
				return Object.fromEntries(
					Object.keys(child).map((name) => [name, '***']),
				);
			}
			return child;
		});
	}
	if (runReads.has(id)) {
		return walk(value, (key, child, parent, field) => {
			if (key === 'output' && parent.run_type === 'workflow_run') {
				return maskWorkflowOutput(child);
			}
			if (key === 'output' && id === 'runs.getTimeline' && field === 'block') {
				return maskBlockLinks(child);
			}
			return privateRunFields.has(key) ||
				(field === 'downloaded_files' && key === 'url')
				? undefined
				: child;
		});
	}
	return value;
}
