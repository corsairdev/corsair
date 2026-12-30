import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { routes } from './endpoints/routes.js';

type Id = keyof typeof routes;
const caution = ' Check the outcome before retrying.';
function failure(
	method: (typeof routes)[Id]['method'],
	id: string,
	response: Response,
	code?: string,
	change = false,
) {
	const raw = response.headers.get('retry-after');
	const delay =
		raw === null
			? NaN
			: /^\d+$/.test(raw)
				? Number(raw) * 1000
				: Date.parse(raw) - Date.now();
	return new ApiError(
		{ method, url: id },
		{
			url: id,
			status: response.status,
			statusText: 'Request refused',
			ok: false,
			body: undefined,
		},
		'OpenSearch ' +
			id +
			' (' +
			response.status +
			')' +
			(code ? ' ' + code : '') +
			(change && response.status >= 500 ? caution : ''),
		{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
	);
}
const limit = 128 * 1024 * 1024;
async function read(response: Response) {
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	let size = 0;
	const chunks: Uint8Array[] = [];
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > limit) {
				await reader.cancel();
				throw new RangeError('OpenSearch response exceeds 128 MiB');
			}
			chunks.push(chunk.value);
		}
	} finally {
		reader.releaseLock();
	}
	return Buffer.concat(chunks);
}
// Server JSON must be narrowed before accessing a field.
function record(input: unknown): input is Record<string, unknown> {
	return !!input && typeof input === 'object' && !Array.isArray(input);
}
// These optional fields vary between installed plugins.
function strip(v: unknown, keys: string[]) {
	if (record(v)) for (const k of keys) Reflect.deleteProperty(v, k);
}
// Limit removals to the Security, ISM, repository and data-source response models.
// Document sources, aggregations and customer metadata are opaque.
function safeResult(id: Id, data: unknown) {
	if (id === 'security.getApiKeys' && Array.isArray(data))
		for (const row of data) strip(row, ['token', 'api_key']);
	if (id.startsWith('query.datasource')) {
		for (const row of Array.isArray(data) ? data : [data]) {
			if (record(row)) strip(row.configuration, ['credentials']);
			strip(row, ['credentials']);
		}
	}
	if (!record(data)) return;
	if (
		[
			'security.getUser',
			'security.getUsers',
			'security.createUser',
			'security.patchUser',
			'security.patchUsers',
		].includes(id)
	) {
		for (const user of Object.values(data)) strip(user, ['hash', 'password']);
	}
	if (
		id === 'geospatial.getIp2geoDatasource' &&
		Array.isArray(data.datasources)
	)
		for (const source of data.datasources) strip(source, ['endpoint']);
	if (id === 'security.getAccountDetails') strip(data, ['hash', 'password']);
	if (id === 'security.authinfo')
		strip(data, ['sso_logout_url', 'peer_certificates']);
	if (id.startsWith('ism.')) {
		for (const envelope of [
			data,
			...(id === 'ism.explainPolicy' ? Object.values(data) : []),
			...(Array.isArray(data.policies) ? data.policies : []),
		]) {
			if (!record(envelope)) continue;
			const wrapper = envelope.policy;
			const policy =
				record(wrapper) && record(wrapper.policy) ? wrapper.policy : wrapper;
			if (!record(policy)) continue;
			const notifications = [policy.error_notification];
			if (Array.isArray(policy.states))
				for (const state of policy.states) {
					if (!record(state) || !Array.isArray(state.actions)) continue;
					for (const action of state.actions)
						if (record(action)) notifications.push(action.notification);
				}
			for (const notification of notifications) {
				if (!record(notification) || !record(notification.destination))
					continue;
				for (const destination of ['slack', 'chime', 'custom_webhook'])
					strip(notification.destination[destination], [
						'url',
						'password',
						'query_params',
						'header_params',
					]);
			}
		}
	}
	if (id === 'snapshot.getRepository')
		for (const repo of Object.values(data)) {
			if (record(repo))
				strip(repo.settings, [
					'access_key',
					'secret_key',
					'session_token',
					'password',
				]);
		}
}
// Validated input is either an action list or a header and query list.
function ndjson(id: Id, items: unknown) {
	if (!Array.isArray(items) || !items.length)
		throw new Error('Missing OpenSearch batch entries.');
	const lines: string[] = [];
	for (const item of items) {
		if (id === 'documents.bulk') {
			lines.push(JSON.stringify({ [item.action]: item.meta }));
			if (item.action !== 'delete') lines.push(JSON.stringify(item.document));
		} else lines.push(JSON.stringify(item.header), JSON.stringify(item.body));
	}
	return lines.join('\n') + '\n';
}
// Multiple selectors can share a route, for example /_settings and /{index}/_settings/{name}.
// A missing segment may never turn a scoped request into a cluster-wide one.
// Different routes bind different sets of validated path parameters.
function endpoint(paths: readonly string[], args: Record<string, unknown>) {
	const fields = new Set(
		paths.flatMap((p) => Array.from(p.matchAll(/\{(\w+)\}/g), (m) => m[1]!)),
	);
	const target = paths.find((path) =>
		[...fields].every(
			(name) => path.includes('{' + name + '}') === (args[name] != null),
		),
	);
	if (!target)
		throw new Error('Unsupported combination of OpenSearch path selectors.');
	const path = target.replace(/\{(\w+)\}/g, (_, name: string) => {
		const v = args[name];
		return (Array.isArray(v) ? v : [v])
			.map((x) => encodeURIComponent(String(x)))
			.join(',');
	});
	return { fields, path };
}
// OpenSearchSQLLexer allows doubled delimiters and backslash escapes in
// quoted values and identifiers. Only an unquoted final semicolon is allowed.
function singleRead(statement: string) {
	const sql = statement.trim();
	if (!/^(?:SELECT|SHOW|DESCRIBE|DESC)\b/i.test(sql)) return false;
	let quote = '';
	for (let i = 0; i < sql.length; i++) {
		const ch = sql[i]!;
		if (quote) {
			if (ch === '\\') i++;
			else if (ch === quote) {
				if (sql[i + 1] === quote) i++;
				else quote = '';
			}
		} else if (ch === "'" || ch === '"' || ch === String.fromCharCode(96))
			quote = ch;
		else if (ch === ';') return i === sql.length - 1;
		else if (ch === '#' || sql.startsWith('--', i) || sql.startsWith('/*', i))
			return false;
	}
	return !quote;
}
// Each route validates its own input and output outside the transport.
export async function send(
	key: string,
	id: Id,
	args: Record<string, unknown>,
): Promise<unknown> {
	const { server, authorization } = z
		.object({
			server: z.string(),
			authorization: z.string().regex(/^(?:Basic|ApiKey|Bearer) [!-~]+$/),
		})
		.parse(JSON.parse(key));
	const { paths, method, media, riskLevel, text } = routes[id];
	const change = riskLevel !== 'read';
	// A lone node name can be interpreted as a metric. Use an unambiguous two-segment path.
	const selectors =
		id === 'nodes.info' && (args.metric != null || args.node_id != null)
			? { node_id: args.node_id ?? '_all', metric: args.metric ?? '_all' }
			: args;
	if (
		id === 'sql.query' &&
		record(args.body) &&
		typeof args.body.query === 'string'
	) {
		if (!singleRead(args.body.query))
			throw new Error(
				'Only single read statements are allowed. Use documents.deleteByQuery to delete documents.',
			);
	}
	const { path, fields } = endpoint(paths, selectors);
	const query = new URLSearchParams();
	if (id.startsWith('cat.') || id.startsWith('list.'))
		query.set('format', 'json');
	if (id === 'documents.add') query.set('op_type', 'create');
	for (const [k, v] of Object.entries(args))
		if (k !== 'body' && !fields.has(k) && v != null) query.set(k, String(v));
	const url = server + path + (query.size ? '?' + query : '');
	const headers = new Headers({
		Authorization: authorization,
		Accept: text ? 'text/plain' : 'application/json',
	});
	let body: string | undefined;
	if (args.body !== undefined) {
		if (!media) throw new Error('Unsupported OpenSearch request body.');
		body =
			media === 'application/x-ndjson'
				? ndjson(id, args.body)
				: JSON.stringify(args.body);
		if (Buffer.byteLength(body) > limit)
			throw new Error('OpenSearch request exceeds 128 MiB.');
		headers.set('Content-Type', media);
	}
	const response = await fetch(url, {
		method,
		body,
		headers,
		signal: AbortSignal.timeout(120000),
		redirect: 'manual',
		credentials: 'omit',
	}).catch(() => {
		throw new Error(
			'OpenSearch connection failed. Check connectivity and certificate trust, including self-signed certificates.' +
				(change ? caution : ''),
		);
	});
	if (
		method === 'HEAD' &&
		(response.ok || (response.status === 404 && id !== 'cluster.ping'))
	)
		return response.ok;
	if (!response.ok) {
		const raw = await read(response)
			.then((b) => JSON.parse(b.toString('utf8')))
			.catch(() => null);
		if (record(raw) && !raw.error) {
			if (
				[400, 408, 409].includes(response.status) &&
				[
					'documents.deleteByQuery',
					'documents.updateByQuery',
					'documents.reindex',
				].includes(id) &&
				(Array.isArray(raw.failures) || typeof raw.timed_out === 'boolean') &&
				['deleted', 'updated', 'created', 'total'].some(
					(k) => typeof raw[k] === 'number',
				)
			)
				return raw;
			if (response.status === 404) {
				if (
					id === 'search.clearScroll' &&
					raw.succeeded === true &&
					raw.num_freed === 0
				)
					return raw;
				if (
					(id === 'ingest.getPipeline' || id === 'searchPipeline.get') &&
					args.id == null &&
					!Object.keys(raw).length
				)
					return raw;
			}
		}
		const code = z
			.string()
			.regex(
				/^(?:[a-z][a-z_]{0,72}_exception|[A-Z][a-zA-Z0-9]{0,72}Exception)$/,
			)
			.safeParse(raw?.error?.type);
		throw failure(
			method,
			id,
			response,
			code.success
				? code.data
				: raw?.reason === 'Invalid configuration'
					? 'invalid_configuration'
					: response.status === 409
						? 'Version conflict. Read the latest document before editing.'
						: undefined,
			change,
		);
	}
	const bytes = await read(response).catch((e) => {
		throw new Error(
			(e instanceof RangeError
				? 'OpenSearch response exceeds 128 MiB.'
				: 'Incomplete OpenSearch response.') + (change ? caution : ''),
		);
	});
	if (!bytes.length)
		return change &&
			(response.status === 204 ||
				response.status === 205 ||
				response.status === 202)
			? null
			: undefined;
	if (text) return bytes.toString('utf8');
	// JSON is untrusted until the endpoint applies its output schema.
	let data: unknown;
	try {
		data = JSON.parse(bytes.toString('utf8'));
	} catch {
		// Some builds return the transport action's unquoted acknowledgement.
		const message = bytes.toString('utf8').trim();
		if (
			(id === 'query.datasourcesCreate' &&
				message.startsWith('Created DataSource with name ')) ||
			(id === 'query.datasourcesUpdate' &&
				message.startsWith('Updated DataSource with name '))
		)
			return message;
		return undefined;
	}
	safeResult(id, data);
	return data;
}
