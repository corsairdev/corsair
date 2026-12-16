import type { PromptLayerOperationId } from './operation-types';

function fieldsOf(value: unknown): Record<string, unknown> | undefined {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

function maskHeaders(value: unknown): unknown {
	const headers = fieldsOf(value);
	return headers
		? Object.fromEntries(Object.keys(headers).map((name) => [name, '***']))
		: value == null
			? value
			: '***';
}

function mcpOrigin(value: unknown): unknown {
	if (value == null) return value;
	if (typeof value === 'string') {
		try {
			const url = new URL(value);
			if (url.protocol === 'https:' || url.protocol === 'http:')
				return url.origin;
		} catch {
			// Malformed or relative URLs can still carry credential text.
		}
	}
	return '***';
}

/** Mask just the credential fields in an ENDPOINT node or MCP tool. */
function maskConfiguration(value: unknown): unknown {
	const fields = fieldsOf(value);
	if (!fields) return value;
	const type = fields.node_type ?? fields.column_type ?? fields.type;
	const tag = typeof type === 'string' ? type.toUpperCase() : undefined;
	if (tag !== 'ENDPOINT' && tag !== 'MCP') return value;
	const masked = { ...fields };
	for (const key of ['config', 'configuration']) {
		const config = fieldsOf(fields[key]);
		if (!config) continue;
		masked[key] = Object.fromEntries(
			Object.entries(config).map(([name, item]) => {
				if (name.toLowerCase() === 'headers') return [name, maskHeaders(item)];
				if (tag === 'MCP' && /^(url|server_url)$/i.test(name))
					return [name, mcpOrigin(item)];
				if (
					tag === 'ENDPOINT' &&
					name.toLowerCase() === 'url' &&
					typeof item === 'string'
				) {
					const [url] = item.split(/[?#]/, 1);
					return [name, url];
				}
				if (
					tag === 'MCP' &&
					/^(authorization|authorization_token)$/i.test(name)
				) {
					return [name, item == null ? item : '***'];
				}
				return [name, item];
			}),
		);
	}
	return masked;
}

function maskAtPath(value: unknown, path: readonly string[]): unknown {
	if (Array.isArray(value)) return value.map((item) => maskAtPath(item, path));
	const [field, ...rest] = path;
	if (field === undefined) return maskConfiguration(value);
	const fields = fieldsOf(value);
	if (!fields || !Object.hasOwn(fields, field)) return value;
	return { ...fields, [field]: maskAtPath(fields[field], rest) };
}

const templateToolPaths = [
	['tools'],
	['content', 'tools'],
	['messages', 'content', 'tools'],
];

const promptToolPaths = templateToolPaths.map((path) => [
	'prompt_template',
	...path,
]);
const configurationPaths: Partial<Record<PromptLayerOperationId, string[][]>> =
	{
		'workflows.get': [['nodes']],
		'workflows.create': [['nodes']],
		'workflows.update': [['nodes']],
		'workflows.list': [['items', 'nodes']],
		'sheetColumns.create': [['column']],
		'sheetColumns.update': [['column']],
		'sheetColumns.list': [['data']],
		'sheetRows.list': [['columns']],
		'prompts.get': promptToolPaths,
		'prompts.getRaw': promptToolPaths,
		'prompts.list': promptToolPaths.map((path) => ['items', ...path]),
		'prompts.publish': promptToolPaths,
		'prompts.updateVersion': promptToolPaths,
		'prompts.upsertByExternalId': promptToolPaths,
		'requests.get': promptToolPaths.map((path) => [
			'prompt_blueprint',
			...path,
		]),
		'requests.log': promptToolPaths.map((path) => ['prompt_version', ...path]),
	};

export function maskPromptLayerConfiguration(
	id: PromptLayerOperationId,
	value: unknown,
): unknown {
	return configurationPaths[id]?.reduce(maskAtPath, value) ?? value;
}
