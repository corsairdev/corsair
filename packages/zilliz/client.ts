import { ApiError, toFileOutput } from 'corsair/http';
import { routes } from './endpoints/routes';

// Only Zilliz's own cluster hosts get the key.
function address(raw: string) {
	const refuse = () =>
		new Error(
			'Invalid Zilliz cluster endpoint. Copy the public endpoint from the Connect panel of your cluster.',
		);
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : 'https://' + raw);
	} catch {
		throw refuse();
	}
	const known =
		/^(?:in\d\d|glo)-[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:zillizcloud\.com|zilliz\.com\.cn|cloud\.zilliz\.com(?:\.cn)?)$/.test(
			url.hostname,
		);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		raw.includes('\\') ||
		!known
	)
		throw refuse();
	return url.origin;
}
// Who gets an alert stays in the reply. Provider keys go, and an address keeps its host, because the rest of it is the secret.
function maskTargets(node: object): void {
	for (const [name, value] of Object.entries(node)) {
		if (!value || typeof value !== 'object') continue;
		if (name !== 'config' || Array.isArray(value)) {
			maskTargets(value);
			continue;
		}
		const kept = Object.entries(value).flatMap(([key, item]) => {
			if (key === 'recipients' || key === 'region') return [[key, item]];
			return /url$/i.test(key) && typeof item === 'string' && URL.canParse(item)
				? [[key, 'https://' + new URL(item).host + '/***']]
				: [];
		});
		Reflect.set(node, name, Object.fromEntries(kept));
	}
}
// Takes one documented credential field out of a reply, through any lists on the way.
function drop(node: object, [head, ...rest]: string[]): void {
	if (Array.isArray(node)) {
		for (const item of node)
			if (item && typeof item === 'object') drop(item, [head!, ...rest]);
		return;
	}
	if (!rest.length) {
		Reflect.deleteProperty(node, head!);
		return;
	}
	for (const child of head === '*'
		? Object.values(node)
		: [Reflect.get(node, head!)])
		if (child && typeof child === 'object') drop(child, rest);
}

const hints: Record<string, string> = {
	'96000':
		'Invalid CloudId. Please use the ListCloudProviders API to obtain a list of supported cloudIds',
	'96001':
		'Invalid RegionId. Please use the ListCloudRegions API to obtain a list of supported regionIds',
	'96002': 'Invalid cuSize. The parameter value should be positive',
	'96003': 'Invalid cuType',
	'96004': 'Invalid dedicated plan',
	'96005':
		'Invalid projectId. The projectId should be like proj-xxxxxxxx. Please use the ListProjects API to obtain your scoped projects',
	'96006': 'Invalid ISO 8601 duration format in UTC',
	'96007': 'Invalid ISO 8601 timestamp format in UTC',
	'96008': 'The parameter value for pageSize should be between 1 and 100',
	'96009':
		'The parameter currentPage should have a value between 1 and the maximum value of Int',
	'96010':
		'Invalid clusterName. Cluster names can only contain alphanumeric letters and hyphens',
	'96011':
		'Either a valid period or valid start and end parameters should be provided',
	'96012':
		"You don't have permission for this project. Project org and Apikey org does not match",
	'96013':
		"You don't have permission for this project. Org owner or project owner is needed",
	'96014':
		"You don't have permission for this cluster. Cluster org and Apikey org does not match",
	'96015':
		"You don't have permission for this cluster. Org owner or project owner is needed",
	'96016':
		"You don't have permission for this cluster. Please check your Apikey scope",
	'96017': 'The specified cluster name already exists under project',
	'96018':
		'Cluster not found. Please use the ListClusters API to obtain your scoped clusters',
	'96019': 'This region does not support free plan',
	'96020': 'This region does not support serverless plan',
	'96021': 'Free cluster does not support this operation',
	'96022': 'Serverless cluster does not support this operation',
	'96023':
		'The specified class does not exist. Please check the cuType, cuSize and plan combination',
	'96024': 'Failed query instance metrics. %s (details)',
	'96025': 'Empty clusterId. Please specify a clusterId',
	'96026': 'Job not found. Please check your request parameter',
	'96027':
		"You don't have permission for this project. Please check your Apikey scope",
	'96028': 'Feature only supported for enterprise plan clusters',
	'96029': 'Invalid backupType',
	'96030': 'Invalid backup creationMethod',
	'96031':
		"Invalid backup restore policy. The value of 'collectionStatus' should be KEEP or RELEASE",
	'96032': 'Invalid backup policy frequency',
	'96033': 'Invalid backup policy startTime',
	'96034':
		'Invalid auto backup retentionDays. The value should be between 1 and 30',
	'96035': 'Invalid time range. Please check start and end time parameters',
	'96036': 'Invalid clusterId',
	'96037':
		'Invalid targetCollectionStatus. The value should be LOADED or UNLOADED',
	'96038': 'Failed to create backup. %s',
	'96039': 'Failed to restore collection backup. %s',
	'100': 'No such collection. See collections.list',
	'101': 'The collection is not loaded. Call collections.load first',
	'1100': 'A field has a value the cluster does not accept',
	'1800': 'The key is wrong for this cluster',
	'1802': 'A required field is missing',
};
type Id = keyof typeof routes;
// Each route validates its own body before this shared transport runs.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
) {
	const route = routes[id];
	const { method } = route;
	const { key, clusterEndpoint } = JSON.parse(saved);
	const cluster = address(clusterEndpoint);
	const base =
		route.path.startsWith('/v2/vectordb') &&
		!route.path.includes('/jobs/import/')
			? cluster
			: /\.cn(:\d+)?$/.test(cluster)
				? 'https://api.cloud.zilliz.com.cn'
				: 'https://api.cloud.zilliz.com';
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body =
		args.body === undefined
			? undefined
			: JSON.stringify(args.body)
					// A compaction or refresh job ID is a number too large for JavaScript, and the server refuses it as text. So its digits go in as they are.
					.replace(
						id === 'collections.getCompactionState' ||
							id === 'externalCollections.getJob'
							? /^\{"(job(?:ID|Id))":"(-?\d+)"\}$/
							: /^$/,
						'{"$1":$2}',
					);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'reply' in route ? '*/*' : 'application/json',
			Authorization: authorization,
		});
		// Whole-number IDs can be larger than JavaScript counts exactly, so ask for them as text.
		headers.set('Accept-Type-Allow-Int64', 'false');
		if (typeof args.idempotencyKey === 'string')
			headers.set('Idempotency-Key', args.idempotencyKey);
		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'error',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data =
				'reply' in route && route.reply === 'text'
					? text
					: text.trim()
						? parseJson(text)
						: undefined;
			const info = errorInfo(data);

			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [key, authorization, authorization.split(' ').at(-1)];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'Zilliz ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim() && data === undefined) return null;
			if (data === undefined) throw new Error();
			if ('hide' in route && data && typeof data === 'object')
				for (const path of route.hide) drop(data, path.split('.'));
			if (id.startsWith('alertRules.') && data && typeof data === 'object')
				maskTargets(data);
			if (
				id === 'invoices.download' &&
				data &&
				typeof data === 'object' &&
				'data' in data &&
				typeof data.data === 'string'
			)
				return toFileOutput(
					Buffer.from(data.data, 'base64'),
					'application/pdf',
					{ filename: 'invoice.pdf' },
				);

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Zilliz accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Zilliz ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
// JavaScript rounds whole numbers above 2^53, so those become text first. Smaller numbers and quoted text are left alone.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(
			text.replace(
				/"(?:[^"\\]|\\.)*"|(?<![\d.eE+-])-?\d{16,}(?![\d.eE])/g,
				(part) =>
					part[0] === '"' || Number.isSafeInteger(Number(part))
						? part
						: '"' + part + '"',
			),
		);
	} catch {
		return undefined;
	}
}
// Zilliz answers many failures with HTTP 200 and a code other than 0. A message can quote what was sent.
const statuses: Record<number, number> = { 100: 404, 1800: 401, 21119: 401 };
// The body of an error can be anything until it is read here.
function errorInfo(data: unknown): {
	failed: boolean;
	code?: number;
	status: number;
	field?: string;
} {
	const v =
		data && typeof data === 'object'
			? (data as { code?: number | string | null })
			: undefined;
	// A code can come as a number or as text. Anything but 0 and 200 is a refusal.
	const said = v?.code == null ? '' : String(v.code).trim();
	return {
		failed: said !== '' && Number(said) !== 0 && Number(said) !== 200,
		code: Number(said) || undefined,
		status: statuses[Number(said)] ?? 400,
	};
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}
