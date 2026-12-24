import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Provisioning routes stay outside the public operation tree. Only the
// webhook contract supplies callback destinations and deletion lists.
function mutation(
	path: 'webhooks' | 'userSubscriptions',
	method: 'POST' | 'PUT' | 'DELETE',
) {
	return {
		path: '/G2W/rest/v2/' + path,
		method,
		riskLevel: 'destructive',
		query: [],
	} as const;
}
const operations = {
	...routes,
	createHooks: mutation('webhooks', 'POST'),
	activateHooks: mutation('webhooks', 'PUT'),
	deleteHooks: mutation('webhooks', 'DELETE'),
	subscribeUser: mutation('userSubscriptions', 'POST'),
	activateUser: mutation('userSubscriptions', 'PUT'),
	unsubscribeUser: mutation('userSubscriptions', 'DELETE'),
};
type Id = keyof typeof operations;

// GoTo leaves _embedded out when a page holds nothing. These are the lists each
// paged read puts there.
const pagedLists: Partial<Record<Id, string>> = {
	'webinars.listForAccount': 'webinars',
	'webinars.list': 'webinars',
	'webinars.attendees': 'attendeeParticipationResponses',
	'webinarSessions.listForOrganizer': 'sessionInfoResources',
	'webinarSessions.list': 'sessionInfoResources',
	'recordings.search': 'recordingAssets',
	'recordings.searchForAccount': 'recordingAssets',
};
// Endpoint-specific fields include typed bodies, path and query parameters.
type Fields = Record<string, unknown>;
function retryAfter(r: Response) {
	const h = r.headers.get('retry-after');
	if (!h) {
		const reset = Number(r.headers.get('x-ratelimit-reset'));
		return reset > 0 && Number.isFinite(reset)
			? Math.max(0, reset * 1000 - Date.now())
			: undefined;
	}
	const ms = /^\d+$/.test(h) ? Number(h) * 1000 : Date.parse(h) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}
export async function send(
	key: string,
	id: Id,
	args: Fields,
	subscription = false,
	// Each operation validates the decoded reply with its own response schema.
): Promise<unknown> {
	if (!key || /[^!-~]/.test(key))
		throw new AuthMissingError('gotomeeting', 'access_token');
	const { path, query, method, riskLevel } = operations[id];
	const url = new URL(
		'https://api.getgo.com' +
			path.replace(/\{(\w+)\}/g, (_, n: string) =>
				encodeURIComponent(String(args[n])),
			),
	);

	for (const n of query) {
		const value = args[n];
		if (n === 'includes' && Array.isArray(value)) {
			url.searchParams.set(n, value.join(','));
			continue;
		}
		if (value !== undefined)
			for (const item of Array.isArray(value) ? value : [value])
				url.searchParams.append(n, String(item));
	}
	const headers = new Headers({
		Authorization: 'Bearer ' + key,
		Accept: 'application/json',
		'User-Agent': 'Corsair-GoToMeeting/0.1',
	});
	const body = encodeBody(id, args.body);
	if (method !== 'GET') headers.set('Content-Type', 'application/json');
	const warning =
		riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error('GoToMeeting ' + id + ' connection failed.' + warning);
	}

	if (response.status === 302 && id === 'trainingRecordings.downloadUrl') {
		const url = response.headers.get('location');
		if (!url || !/^https:\/\//i.test(url))
			throw new Error('Missing secure recording download URL');
		return url;
	}
	if (!response.ok) {
		// Error bodies may be plain text, empty, or JSON depending on the gateway.
		const failureBody: unknown = await response.json().catch(() => undefined);
		const problem =
			failureBody && typeof failureBody === 'object'
				? // The object check above allows looking up vendor-specific error fields.
					(failureBody as Fields)
				: {};
		const code = errorCode(problem, key);
		const status = response.status;
		// GoTo answers a dead token with 403 InvalidToken. Core and sendAuthorized
		// renew on 401, so report it as one. Every other 403 is a real refusal.
		const expired = status === 403 && code === 'InvalidToken';
		throw new ApiError(
			{ method, url: id },
			{
				status: expired ? 401 : status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: {},
			},
			'GoToMeeting ' +
				id +
				' failed (' +
				status +
				(code ? ' ' + code : '') +
				')' +
				(status >= 500 || status === 408 ? warning : ''),
			{ retryAfter: retryAfter(response) },
		);
	}

	// Each route checks its own JSON shape after decoding.
	let data: unknown;
	try {
		const text = await response.text();
		data = text.trim() ? decode(text) : null;
	} catch {
		throw new Error('GoToMeeting ' + id + ' returned invalid JSON.' + warning);
	}
	if (isObject(data)) {
		const code = errorCode(data, key);
		if (
			code &&
			(('int_err_code' in data && 'msg' in data) ||
				('error_code' in data && 'message' in data) ||
				('errorCode' in data && ('description' in data || 'message' in data)) ||
				('error' in data && 'error_description' in data) ||
				('type' in data &&
					'title' in data &&
					typeof data.status === 'number' &&
					data.status >= 400))
		) {
			throw new Error(
				'GoToMeeting ' +
					id +
					' failed (' +
					code +
					').' +
					(/timeout|unknown|unavailable|internal|processing|gateway/i.test(code)
						? warning
						: ' Request refused.'),
			);
		}
	}
	const list = pagedLists[id];
	if (
		list &&
		isObject(data) &&
		data._embedded === undefined &&
		isObject(data.page) &&
		data.page.totalElements === 0
	)
		data._embedded = { [list]: [] };
	if (!subscription && id.startsWith('webinarHooks.') && isObject(data)) {
		const lists = isObject(data._embedded) ? data._embedded : {};
		for (const item of [
			data,
			...(Array.isArray(lists.webhooks) ? lists.webhooks : []),
			...(Array.isArray(lists.userSubscriptions)
				? lists.userSubscriptions
				: []),
		]) {
			if (!isObject(item) || typeof item.callbackUrl !== 'string') continue;
			try {
				const url = new URL(item.callbackUrl);
				let masked = false;
				if (url.password) {
					url.password = '***';
					masked = true;
				}
				for (const name of new Set(url.searchParams.keys()))
					if (
						/^(token|api_key|signature|secret|password|access_token)$/i.test(
							name,
						)
					) {
						url.searchParams.set(name, '***');
						masked = true;
					}
				if (masked) item.callbackUrl = url.href;
			} catch {
				/* GoTo examples include non-URL placeholder values. */
			}
		}
	}
	if (id === 'identity.me' && isObject(data))
		Reflect.deleteProperty(data, 'password');

	return data;
}
// Only decoded JSON objects carry vendor error fields.
function isObject(value: unknown): value is Fields {
	return !!value && typeof value === 'object' && !Array.isArray(value);
}
// Quoting only unsafe integer literals keeps GoTo's 64-bit identifiers exact.
// String contents, escapes and decimal or exponent numbers stay unchanged.
export function decode(text: string): unknown {
	return JSON.parse(
		text.replace(
			/"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?(?:[Ee][+-]?\d+)?/g,
			(token) =>
				/^-?\d{16,}$/.test(token) && !Number.isSafeInteger(Number(token))
					? JSON.stringify(token)
					: token,
		),
	);
}
// A rejected credential is safe to replace once. Never replay an ambiguous write.
// Core handles read retries and tracks refreshes across the call.
export async function sendAuthorized(
	ctx: { key: string; _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Fields,
	subscription = false,
) {
	try {
		return await send(ctx.key, id, args, subscription);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			(!subscription && operations[id].riskLevel === 'read')
		)
			throw error;
		// Webhook setup sends several requests with this context.
		ctx.key = await ctx._refreshAuth();
		return send(ctx.key, id, args, subscription);
	}
}

// Only fixed machine codes can leave the transport. Messages may contain customer data.
// Vendor failures may contain strings or numbers, or omit the code.
function safeCode(value: unknown, credential: string) {
	const code =
		typeof value === 'string' || typeof value === 'number' ? String(value) : '';
	return /^[A-Za-z0-9_.:-]{1,96}$/.test(code) && !code.includes(credential)
		? code
		: '';
}
function errorCode(problem: Fields, credential: string) {
	return safeCode(
		problem.int_err_code ??
			problem.error_code ??
			problem.errorCode ??
			problem.code ??
			problem.errorcode ??
			(typeof problem.type === 'string'
				? problem.type.split('/').pop()
				: undefined) ??
			problem.error,
		credential,
	);
}

// Only those three documented request bodies contain int64 inputs. Emit these
// values as decimal literals without converting them to JavaScript numbers.
function encodeBody(id: Id, body: unknown): string | undefined {
	if (!isObject(body)) return JSON.stringify(body);
	const long = (value: string | number) => {
		const str = String(value);
		if (!/^(0|[1-9]\d{0,18})$/.test(str))
			throw new Error('Invalid GoTo integer key');
		return str;
	};
	if (
		(id === 'trainings.replaceOrganizers' || id === 'trainings.create') &&
		Array.isArray(body.organizers)
	) {
		const { organizers, ...other } = body;
		return (
			JSON.stringify(other).slice(0, -1) +
			(Object.values(other).some((v) => v !== undefined) ? ',' : '') +
			'"organizers":[' +
			organizers.map(long).join(',') +
			']}'
		);
	}
	if (id === 'registrants.register' && Array.isArray(body.responses)) {
		const { responses, ...other } = body;
		const answers = responses.map(
			({ questionKey, answerKey, responseText }) =>
				'{"questionKey":' +
				long(questionKey) +
				(answerKey === undefined ? '' : ',"answerKey":' + long(answerKey)) +
				(responseText === undefined
					? ''
					: ',"responseText":' + JSON.stringify(responseText)) +
				'}',
		);
		return (
			JSON.stringify(other).slice(0, -1) +
			',"responses":[' +
			answers.join(',') +
			']}'
		);
	}
	return JSON.stringify(body);
}
