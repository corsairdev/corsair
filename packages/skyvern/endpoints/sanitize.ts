import type { SkyvernOperationId } from './operation-types';

const agentReads = new Set<SkyvernOperationId>([
	'agents.get',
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
]);

const privateRunFields = new Set([
	'browser_address',
	'download_url',
	'file_url',
	'recording_url',
	'screenshot_urls',
	'signed_url',
]);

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
					key === 'output' || key === 'extracted_information'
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
	if (agentReads.has(id)) {
		return walk(value, (key, child, parent) => {
			if (parent.block_type !== 'http_request' || child == null) return child;
			if (key === 'body') return null;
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
		return walk(value, (key, child, _parent, field) =>
			privateRunFields.has(key) ||
			(field === 'downloaded_files' && key === 'url')
				? undefined
				: child,
		);
	}
	return value;
}
