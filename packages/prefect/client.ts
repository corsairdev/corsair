import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// next_page is an address. Only the token in it is needed.
function pageToken(next: string) {
	return next.includes('page-token=')
		? (new URL(next, 'https://api.prefect.cloud').searchParams.get(
				'page-token',
			) ?? '')
		: next;
}
// Any page of a workspace has both IDs in its address, and so does PREFECT_API_URL.
function place(address: string): Record<string, string> {
	const id = '([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})';
	const found = new RegExp('/accounts?/' + id + '/workspaces?/' + id, 'i').exec(
		address,
	);
	if (!found)
		throw new Error(
			'Invalid Prefect workspace address. Open the workspace in Prefect Cloud and copy the address from your browser.',
		);
	return {
		account_id: found[1]!.toLowerCase(),
		workspace_id: found[2]!.toLowerCase(),
	};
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
	'409 flows.archive': 'It has an active schedule. Pause the deployment first',
	'409 deployments.run':
		'The parameters do not fit the deployment. See parameter_openapi_schema in deployments.get',
	'409 variables.create': 'The name exists. Use variables.updateByName',
	'409 blocks.create': 'The name exists. Use blocks.update',
	'409 workPools.create': 'The name exists. Use workPools.update',
	'409 concurrencyLimits.create':
		'The name exists. Use concurrencyLimits.update',
	'409 workQueues.create': 'The name exists. Use workQueues.update',
	'409 flowRunInputs.create': 'The run already has an input with this key',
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
	const { key, workspace } = JSON.parse(saved);
	const base = 'https://api.prefect.cloud';
	const fixed = place(workspace);
	if (typeof args.pageToken === 'string')
		args = { ...args, pageToken: pageToken(args.pageToken) };
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(fixed[field] ?? args[field])),
	);
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name =
			('rename' in route && (route.rename as Record<string, string>)[k]) || k;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(name, String(item));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body = args.body === undefined ? undefined : JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		const authorization = 'Bearer ' + key;
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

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
			const data = text.trim() ? parseJson(text) : undefined;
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
				const field = id === 'flowRuns.updateLabels' ? '' : word(info.field);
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
					'Prefect ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[status + ' ' + id] ? '. ' + hints[status + ' ' + id] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();
			if ('noReply' in route) {
				// The vendor documents no reply here. An empty one or a record means it worked. Anything else, such as false or a sentence, leaves it open.
				const said =
					data && typeof data === 'object'
						? (data as {
								error?: object | string | boolean;
								errors?: object;
								success?: boolean;
							})
						: {};
				if (
					said.error ||
					said.success === false ||
					(Array.isArray(said.errors) && said.errors.length)
				) {
					accepted = false;
					throw new Error();
				}
				if (data !== null && data !== true && typeof data !== 'object')
					throw new Error();
				return null;
			}
			if ('hide' in route && data && typeof data === 'object')
				for (const path of route.hide) drop(data, path.split('.'));

			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'Prefect accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'Prefect ' +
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
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// Prefect explains an error in a sentence that can quote what was sent, so only the request field it refuses is passed on.
// What sits below that field can be the customer's own key.
function errorInfo(data: unknown): {
	failed: boolean;
	code?: string;
	status: number;
	field?: string;
} {
	type Issue = { loc?: (string | number)[] };
	const v =
		data && typeof data === 'object'
			? (data as {
					detail?: Issue[] | string;
					exception_detail?: Issue[] | string;
				})
			: undefined;
	const list = v?.exception_detail ?? v?.detail;
	const loc =
		Array.isArray(list) && Array.isArray(list[0]?.loc)
			? String(list[0].loc.filter((part) => part !== 'body')[0] ?? '')
			: undefined;
	return { failed: false, status: 400, field: loc };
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
