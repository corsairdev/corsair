// The vendor supplies different record shapes per operation. Validate each at the boundary before using its fields.
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { routes } from './endpoints/routes';

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

class ResponseTooLarge extends Error {
	constructor() {
		super(
			'Response too large. The maximum is 128 MiB. Check the outcome before retrying a write.',
		);
	}
}
async function readBytes(response: Response) {
	const max = 128 * 1024 * 1024;
	if (Number(response.headers.get('content-length')) > max) {
		await response.body?.cancel().catch(() => undefined);
		throw new ResponseTooLarge();
	}
	const reader = response.body?.getReader();
	if (!reader) return Buffer.alloc(0);
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.byteLength;
			if (size > max) {
				await reader.cancel();
				throw new ResponseTooLarge();
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}
async function read(response: Response) {
	return (await readBytes(response)).toString('utf8');
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	validateCallbacks(id, args);
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid SignalWire path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const { key, projectId, space } = JSON.parse(resolved) as {
		key: string;
		projectId: string;
		space: string;
	};
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });
	const address = new URL(
		space.includes('://')
			? space
			: 'https://' + (space.includes('.') ? space : space + '.signalwire.com'),
	);
	const subdomain = address.hostname.match(
		/^([a-z0-9][a-z0-9-]*)\.signalwire\.com$/,
	)?.[1];
	if (
		!subdomain ||
		address.username ||
		address.password ||
		address.port ||
		address.protocol !== 'https:'
	)
		throw new Error('Invalid SignalWire Space');
	if (subdomain === 'my')
		throw new Error(
			'Enter your project Space subdomain. The my.signalwire.com credentials page is shared.',
		);
	const url = new URL('https://' + subdomain + '.signalwire.com' + target);
	headers.set(
		'Authorization',
		'Basic ' + Buffer.from(projectId + ':' + key).toString('base64'),
	);
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	const isDownload = new Set<string>(['recordings.download']).has(id);
	if (isDownload) headers.set('Accept', '*/*');
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'SignalWire connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (
		id === 'recordings.download' &&
		[301, 302, 303, 307, 308].includes(response.status)
	) {
		const location = response.headers.get('Location');
		await response.body?.cancel().catch(() => undefined);
		if (!location) throw new Error('Recording location missing.');
		const redirect = new URL(location, url);
		if (
			redirect.protocol !== 'https:' ||
			redirect.username ||
			redirect.password
		)
			throw new Error('Recording requires an HTTPS download address.');
		response = await fetch(redirect.toString(), {
			method: 'GET',
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	}
	if (!response.ok) {
		const code = await errorCode(response);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'SignalWire ' +
				id +
				' failed (' +
				response.status +
				')' +
				(code ? ' ' + code : '') +
				(route.riskLevel !== 'read' && response.status >= 500
					? '. Check the outcome before retrying.'
					: ''),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (isDownload) {
			if (
				response.headers
					.get('content-type')
					?.toLowerCase()
					.includes('text/html')
			)
				throw new Error('Expected a recording but received HTML.');
			const bytes = await readBytes(response);
			if (!bytes.length) return undefined;
			return toFileOutput(bytes, response.headers.get('content-type'), {
				filename: downloadName(id, args),
				text: false,
				maxBytes: 128 * 1024 * 1024,
			});
		}
		if (route.empty && (!response.body || response.status === 204)) return null;
		if (route.empty) {
			const data = await read(response);
			if (!data.trim()) return null;
			return project(id, JSON.parse(data));
		}
		const text = await read(response);
		if (id === 'video.downloadRoomRecording')
			return mediaFile(JSON.parse(text)?.uri);
		return project(id, JSON.parse(text));
	} catch (error) {
		if (!(error instanceof SyntaxError)) throw error;
		return undefined;
	}
}
// Error payloads vary across SignalWire services. Narrow the untrusted code here so provider messages cannot enter errors.
function fixedCode(value: unknown): string | undefined {
	return (typeof value === 'string' || typeof value === 'number') &&
		/^[a-zA-Z0-9_.:-]{1,96}$/.test(String(value))
		? String(value)
		: undefined;
}
function details(payload: unknown) {
	const obj =
		payload && typeof payload === 'object'
			? (payload as Record<string, unknown>)
			: {};
	const item = Array.isArray(obj.errors) ? obj.errors[0] : undefined;
	const error =
		obj.error && typeof obj.error === 'object'
			? (obj.error as Record<string, unknown>)
			: undefined;
	const code = fixedCode(
		obj.errorcode ??
			obj.code ??
			obj.errorCode ??
			obj['error-code'] ??
			item?.code ??
			error?.code ??
			obj.type,
	);
	const type = fixedCode(item?.type);
	return [...new Set([code, type].filter(Boolean))].join(' ');
}
async function errorCode(response: Response) {
	try {
		return details(JSON.parse(await read(response)));
	} catch {
		return '';
	}
}

function downloadName(id: string, args: Record<string, unknown>) {
	switch (id) {
		case 'reports.downloadReport':
			return 'report.zip';
		case 'voice.downloadRecording':
			return 'recording.mp3';
		case 'recordings.download':
			return 'recording.' + String(args.format);
		case 'fax.download':
			return 'fax.pdf';
		default:
			return 'download';
	}
}
async function mediaFile(address: unknown) {
	if (typeof address !== 'string' || !address.startsWith('https://'))
		throw new Error('No recording is ready at a downloadable HTTPS address.');
	const media = await resolveFileInput(
		{ url: address },
		{ maxBytes: 128 * 1024 * 1024 },
	);
	return toFileOutput(media.bytes, media.contentType, {
		filename: 'room-recording.mp4',
		maxBytes: 128 * 1024 * 1024,
	});
}
function callback(value: unknown, writing: boolean) {
	if (typeof value !== 'string' || !/^https?:\/\//i.test(value)) return value;
	let u: URL;
	try {
		u = new URL(value);
	} catch {
		return value;
	}
	if (!u.password) return value;
	if (writing) {
		if (/^(?:\*|%2a){3}$/i.test(u.password))
			throw new Error('Enter the real password for the callback URL.');
		return value;
	}
	return value.replace(/^(https?:\/\/[^\/@]*?:)[^\/@]*@/i, '$1***@');
}

// Only provider-owned paths carry credentials. A star selects each item of a documented array.
const protectedFields: Readonly<Record<string, readonly string[]>> = (() => {
	const fields0 = [
		'SWAIG.defaults.authorization_bearer_token',
		'SWAIG.defaults.post_prompt_auth_password',
		'SWAIG.defaults.web_hook_auth_pass',
		'SWAIG.defaults.web_hook_auth_password',
		'SWAIG.functions.*.authorization_bearer_token',
		'SWAIG.functions.*.post_prompt_auth_password',
		'SWAIG.functions.*.web_hook_auth_pass',
		'SWAIG.functions.*.web_hook_auth_password',
		'ai_agent.SWAIG.defaults.authorization_bearer_token',
		'ai_agent.SWAIG.defaults.post_prompt_auth_password',
		'ai_agent.SWAIG.defaults.web_hook_auth_pass',
		'ai_agent.SWAIG.defaults.web_hook_auth_password',
		'ai_agent.SWAIG.functions.*.authorization_bearer_token',
		'ai_agent.SWAIG.functions.*.post_prompt_auth_password',
		'ai_agent.SWAIG.functions.*.web_hook_auth_pass',
		'ai_agent.SWAIG.functions.*.web_hook_auth_password',
		'ai_agent.ai.SWAIG.defaults.authorization_bearer_token',
		'ai_agent.ai.SWAIG.defaults.post_prompt_auth_password',
		'ai_agent.ai.SWAIG.defaults.web_hook_auth_pass',
		'ai_agent.ai.SWAIG.defaults.web_hook_auth_password',
		'ai_agent.ai.SWAIG.functions.*.authorization_bearer_token',
		'ai_agent.ai.SWAIG.functions.*.post_prompt_auth_password',
		'ai_agent.ai.SWAIG.functions.*.web_hook_auth_pass',
		'ai_agent.ai.SWAIG.functions.*.web_hook_auth_password',
		'ai_agent.ai.authorization_bearer_token',
		'ai_agent.ai.post_prompt_auth_password',
		'ai_agent.ai.swaig.defaults.authorization_bearer_token',
		'ai_agent.ai.swaig.defaults.post_prompt_auth_password',
		'ai_agent.ai.swaig.defaults.web_hook_auth_pass',
		'ai_agent.ai.swaig.defaults.web_hook_auth_password',
		'ai_agent.ai.swaig.functions.*.authorization_bearer_token',
		'ai_agent.ai.swaig.functions.*.post_prompt_auth_password',
		'ai_agent.ai.swaig.functions.*.web_hook_auth_pass',
		'ai_agent.ai.swaig.functions.*.web_hook_auth_password',
		'ai_agent.ai.web_hook_auth_pass',
		'ai_agent.ai.web_hook_auth_password',
		'ai_agent.authorization_bearer_token',
		'ai_agent.params.SWAIG.defaults.authorization_bearer_token',
		'ai_agent.params.SWAIG.defaults.post_prompt_auth_password',
		'ai_agent.params.SWAIG.defaults.web_hook_auth_pass',
		'ai_agent.params.SWAIG.defaults.web_hook_auth_password',
		'ai_agent.params.SWAIG.functions.*.authorization_bearer_token',
		'ai_agent.params.SWAIG.functions.*.post_prompt_auth_password',
		'ai_agent.params.SWAIG.functions.*.web_hook_auth_pass',
		'ai_agent.params.SWAIG.functions.*.web_hook_auth_password',
		'ai_agent.params.authorization_bearer_token',
		'ai_agent.params.post_prompt_auth_password',
		'ai_agent.params.swaig.defaults.authorization_bearer_token',
		'ai_agent.params.swaig.defaults.post_prompt_auth_password',
		'ai_agent.params.swaig.defaults.web_hook_auth_pass',
		'ai_agent.params.swaig.defaults.web_hook_auth_password',
		'ai_agent.params.swaig.functions.*.authorization_bearer_token',
		'ai_agent.params.swaig.functions.*.post_prompt_auth_password',
		'ai_agent.params.swaig.functions.*.web_hook_auth_pass',
		'ai_agent.params.swaig.functions.*.web_hook_auth_password',
		'ai_agent.params.web_hook_auth_pass',
		'ai_agent.params.web_hook_auth_password',
		'ai_agent.post_prompt_auth_password',
		'ai_agent.swaig.defaults.authorization_bearer_token',
		'ai_agent.swaig.defaults.post_prompt_auth_password',
		'ai_agent.swaig.defaults.web_hook_auth_pass',
		'ai_agent.swaig.defaults.web_hook_auth_password',
		'ai_agent.swaig.functions.*.authorization_bearer_token',
		'ai_agent.swaig.functions.*.post_prompt_auth_password',
		'ai_agent.swaig.functions.*.web_hook_auth_pass',
		'ai_agent.swaig.functions.*.web_hook_auth_password',
		'ai_agent.web_hook_auth_pass',
		'ai_agent.web_hook_auth_password',
		'authorization_bearer_token',
		'post_prompt_auth_password',
		'swaig.defaults.authorization_bearer_token',
		'swaig.defaults.post_prompt_auth_password',
		'swaig.defaults.web_hook_auth_pass',
		'swaig.defaults.web_hook_auth_password',
		'swaig.functions.*.authorization_bearer_token',
		'swaig.functions.*.post_prompt_auth_password',
		'swaig.functions.*.web_hook_auth_pass',
		'swaig.functions.*.web_hook_auth_password',
		'web_hook_auth_pass',
		'web_hook_auth_password',
	];
	const fields1 = [
		'call_flow.SWAIG.defaults.authorization_bearer_token',
		'call_flow.SWAIG.defaults.post_prompt_auth_password',
		'call_flow.SWAIG.defaults.web_hook_auth_pass',
		'call_flow.SWAIG.defaults.web_hook_auth_password',
		'call_flow.SWAIG.functions.*.authorization_bearer_token',
		'call_flow.SWAIG.functions.*.post_prompt_auth_password',
		'call_flow.SWAIG.functions.*.web_hook_auth_pass',
		'call_flow.SWAIG.functions.*.web_hook_auth_password',
		'call_flow.authorization_bearer_token',
		'call_flow.post_prompt_auth_password',
		'call_flow.swaig.defaults.authorization_bearer_token',
		'call_flow.swaig.defaults.post_prompt_auth_password',
		'call_flow.swaig.defaults.web_hook_auth_pass',
		'call_flow.swaig.defaults.web_hook_auth_password',
		'call_flow.swaig.functions.*.authorization_bearer_token',
		'call_flow.swaig.functions.*.post_prompt_auth_password',
		'call_flow.swaig.functions.*.web_hook_auth_pass',
		'call_flow.swaig.functions.*.web_hook_auth_password',
		'call_flow.web_hook_auth_pass',
		'call_flow.web_hook_auth_password',
		'swml_script.SWAIG.defaults.authorization_bearer_token',
		'swml_script.SWAIG.defaults.post_prompt_auth_password',
		'swml_script.SWAIG.defaults.web_hook_auth_pass',
		'swml_script.SWAIG.defaults.web_hook_auth_password',
		'swml_script.SWAIG.functions.*.authorization_bearer_token',
		'swml_script.SWAIG.functions.*.post_prompt_auth_password',
		'swml_script.SWAIG.functions.*.web_hook_auth_pass',
		'swml_script.SWAIG.functions.*.web_hook_auth_password',
		'swml_script.authorization_bearer_token',
		'swml_script.post_prompt_auth_password',
		'swml_script.swaig.defaults.authorization_bearer_token',
		'swml_script.swaig.defaults.post_prompt_auth_password',
		'swml_script.swaig.defaults.web_hook_auth_pass',
		'swml_script.swaig.defaults.web_hook_auth_password',
		'swml_script.swaig.functions.*.authorization_bearer_token',
		'swml_script.swaig.functions.*.post_prompt_auth_password',
		'swml_script.swaig.functions.*.web_hook_auth_pass',
		'swml_script.swaig.functions.*.web_hook_auth_password',
		'swml_script.web_hook_auth_pass',
		'swml_script.web_hook_auth_password',
	];
	const fields2 = [
		'data.*.SWAIG.defaults.authorization_bearer_token',
		'data.*.SWAIG.defaults.post_prompt_auth_password',
		'data.*.SWAIG.defaults.web_hook_auth_pass',
		'data.*.SWAIG.defaults.web_hook_auth_password',
		'data.*.SWAIG.functions.*.authorization_bearer_token',
		'data.*.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.SWAIG.functions.*.web_hook_auth_password',
		'data.*.ai_agent.SWAIG.defaults.authorization_bearer_token',
		'data.*.ai_agent.SWAIG.defaults.post_prompt_auth_password',
		'data.*.ai_agent.SWAIG.defaults.web_hook_auth_pass',
		'data.*.ai_agent.SWAIG.defaults.web_hook_auth_password',
		'data.*.ai_agent.SWAIG.functions.*.authorization_bearer_token',
		'data.*.ai_agent.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.SWAIG.functions.*.web_hook_auth_password',
		'data.*.ai_agent.ai.SWAIG.defaults.authorization_bearer_token',
		'data.*.ai_agent.ai.SWAIG.defaults.post_prompt_auth_password',
		'data.*.ai_agent.ai.SWAIG.defaults.web_hook_auth_pass',
		'data.*.ai_agent.ai.SWAIG.defaults.web_hook_auth_password',
		'data.*.ai_agent.ai.SWAIG.functions.*.authorization_bearer_token',
		'data.*.ai_agent.ai.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.ai.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.ai.SWAIG.functions.*.web_hook_auth_password',
		'data.*.ai_agent.ai.authorization_bearer_token',
		'data.*.ai_agent.ai.post_prompt_auth_password',
		'data.*.ai_agent.ai.swaig.defaults.authorization_bearer_token',
		'data.*.ai_agent.ai.swaig.defaults.post_prompt_auth_password',
		'data.*.ai_agent.ai.swaig.defaults.web_hook_auth_pass',
		'data.*.ai_agent.ai.swaig.defaults.web_hook_auth_password',
		'data.*.ai_agent.ai.swaig.functions.*.authorization_bearer_token',
		'data.*.ai_agent.ai.swaig.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.ai.swaig.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.ai.swaig.functions.*.web_hook_auth_password',
		'data.*.ai_agent.ai.web_hook_auth_pass',
		'data.*.ai_agent.ai.web_hook_auth_password',
		'data.*.ai_agent.authorization_bearer_token',
		'data.*.ai_agent.params.SWAIG.defaults.authorization_bearer_token',
		'data.*.ai_agent.params.SWAIG.defaults.post_prompt_auth_password',
		'data.*.ai_agent.params.SWAIG.defaults.web_hook_auth_pass',
		'data.*.ai_agent.params.SWAIG.defaults.web_hook_auth_password',
		'data.*.ai_agent.params.SWAIG.functions.*.authorization_bearer_token',
		'data.*.ai_agent.params.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.params.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.params.SWAIG.functions.*.web_hook_auth_password',
		'data.*.ai_agent.params.authorization_bearer_token',
		'data.*.ai_agent.params.post_prompt_auth_password',
		'data.*.ai_agent.params.swaig.defaults.authorization_bearer_token',
		'data.*.ai_agent.params.swaig.defaults.post_prompt_auth_password',
		'data.*.ai_agent.params.swaig.defaults.web_hook_auth_pass',
		'data.*.ai_agent.params.swaig.defaults.web_hook_auth_password',
		'data.*.ai_agent.params.swaig.functions.*.authorization_bearer_token',
		'data.*.ai_agent.params.swaig.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.params.swaig.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.params.swaig.functions.*.web_hook_auth_password',
		'data.*.ai_agent.params.web_hook_auth_pass',
		'data.*.ai_agent.params.web_hook_auth_password',
		'data.*.ai_agent.post_prompt_auth_password',
		'data.*.ai_agent.swaig.defaults.authorization_bearer_token',
		'data.*.ai_agent.swaig.defaults.post_prompt_auth_password',
		'data.*.ai_agent.swaig.defaults.web_hook_auth_pass',
		'data.*.ai_agent.swaig.defaults.web_hook_auth_password',
		'data.*.ai_agent.swaig.functions.*.authorization_bearer_token',
		'data.*.ai_agent.swaig.functions.*.post_prompt_auth_password',
		'data.*.ai_agent.swaig.functions.*.web_hook_auth_pass',
		'data.*.ai_agent.swaig.functions.*.web_hook_auth_password',
		'data.*.ai_agent.web_hook_auth_pass',
		'data.*.ai_agent.web_hook_auth_password',
		'data.*.authorization_bearer_token',
		'data.*.post_prompt_auth_password',
		'data.*.swaig.defaults.authorization_bearer_token',
		'data.*.swaig.defaults.post_prompt_auth_password',
		'data.*.swaig.defaults.web_hook_auth_pass',
		'data.*.swaig.defaults.web_hook_auth_password',
		'data.*.swaig.functions.*.authorization_bearer_token',
		'data.*.swaig.functions.*.post_prompt_auth_password',
		'data.*.swaig.functions.*.web_hook_auth_pass',
		'data.*.swaig.functions.*.web_hook_auth_password',
		'data.*.web_hook_auth_pass',
		'data.*.web_hook_auth_password',
	];
	const fields3 = [
		'data.*.call_flow.SWAIG.defaults.authorization_bearer_token',
		'data.*.call_flow.SWAIG.defaults.post_prompt_auth_password',
		'data.*.call_flow.SWAIG.defaults.web_hook_auth_pass',
		'data.*.call_flow.SWAIG.defaults.web_hook_auth_password',
		'data.*.call_flow.SWAIG.functions.*.authorization_bearer_token',
		'data.*.call_flow.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.call_flow.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.call_flow.SWAIG.functions.*.web_hook_auth_password',
		'data.*.call_flow.authorization_bearer_token',
		'data.*.call_flow.post_prompt_auth_password',
		'data.*.call_flow.swaig.defaults.authorization_bearer_token',
		'data.*.call_flow.swaig.defaults.post_prompt_auth_password',
		'data.*.call_flow.swaig.defaults.web_hook_auth_pass',
		'data.*.call_flow.swaig.defaults.web_hook_auth_password',
		'data.*.call_flow.swaig.functions.*.authorization_bearer_token',
		'data.*.call_flow.swaig.functions.*.post_prompt_auth_password',
		'data.*.call_flow.swaig.functions.*.web_hook_auth_pass',
		'data.*.call_flow.swaig.functions.*.web_hook_auth_password',
		'data.*.call_flow.web_hook_auth_pass',
		'data.*.call_flow.web_hook_auth_password',
		'data.*.swml_script.SWAIG.defaults.authorization_bearer_token',
		'data.*.swml_script.SWAIG.defaults.post_prompt_auth_password',
		'data.*.swml_script.SWAIG.defaults.web_hook_auth_pass',
		'data.*.swml_script.SWAIG.defaults.web_hook_auth_password',
		'data.*.swml_script.SWAIG.functions.*.authorization_bearer_token',
		'data.*.swml_script.SWAIG.functions.*.post_prompt_auth_password',
		'data.*.swml_script.SWAIG.functions.*.web_hook_auth_pass',
		'data.*.swml_script.SWAIG.functions.*.web_hook_auth_password',
		'data.*.swml_script.authorization_bearer_token',
		'data.*.swml_script.post_prompt_auth_password',
		'data.*.swml_script.swaig.defaults.authorization_bearer_token',
		'data.*.swml_script.swaig.defaults.post_prompt_auth_password',
		'data.*.swml_script.swaig.defaults.web_hook_auth_pass',
		'data.*.swml_script.swaig.defaults.web_hook_auth_password',
		'data.*.swml_script.swaig.functions.*.authorization_bearer_token',
		'data.*.swml_script.swaig.functions.*.post_prompt_auth_password',
		'data.*.swml_script.swaig.functions.*.web_hook_auth_pass',
		'data.*.swml_script.swaig.functions.*.web_hook_auth_password',
		'data.*.swml_script.web_hook_auth_pass',
		'data.*.swml_script.web_hook_auth_password',
	];
	return {
		'fabric.createAiAgent': fields0,
		'fabric.createCallFlow': fields1,
		'fabric.createSwmlScript': fields1,
		'fabric.getAiAgent': fields0,
		'fabric.getCallFlow': fields1,
		'fabric.getResource': fields0,
		'fabric.getSwmlScript': fields1,
		'fabric.listAiAgents': fields2,
		'fabric.listCallFlows': fields3,
		'fabric.listResources': fields2,
		'fabric.listSwmlScripts': fields3,
		'fabric.updateAiAgent': fields0,
		'fabric.updateCallFlow': fields1,
		'fabric.updateSwmlScript': fields1,
	};
})();
const callbackFields: Readonly<Record<string, readonly string[]>> = (() => {
	const fields0 = [
		'call_fallback_url',
		'call_relay_context_status_callback_url',
		'call_relay_script_url',
		'call_relay_topic_status_callback_url',
		'call_request_url',
		'call_status_callback_url',
	];
	const fields1 = [
		'data.*.call_fallback_url',
		'data.*.call_relay_context_status_callback_url',
		'data.*.call_relay_script_url',
		'data.*.call_relay_topic_status_callback_url',
		'data.*.call_request_url',
		'data.*.call_status_callback_url',
	];
	const fields2 = [
		'SWAIG.defaults.post_prompt_url',
		'SWAIG.defaults.web_hook_url',
		'SWAIG.functions.*.post_prompt_url',
		'SWAIG.functions.*.web_hook_url',
		'ai_agent.SWAIG.defaults.post_prompt_url',
		'ai_agent.SWAIG.defaults.web_hook_url',
		'ai_agent.SWAIG.functions.*.post_prompt_url',
		'ai_agent.SWAIG.functions.*.web_hook_url',
		'ai_agent.ai.SWAIG.defaults.post_prompt_url',
		'ai_agent.ai.SWAIG.defaults.web_hook_url',
		'ai_agent.ai.SWAIG.functions.*.post_prompt_url',
		'ai_agent.ai.SWAIG.functions.*.web_hook_url',
		'ai_agent.ai.post_prompt_url',
		'ai_agent.ai.swaig.defaults.post_prompt_url',
		'ai_agent.ai.swaig.defaults.web_hook_url',
		'ai_agent.ai.swaig.functions.*.post_prompt_url',
		'ai_agent.ai.swaig.functions.*.web_hook_url',
		'ai_agent.ai.web_hook_url',
		'ai_agent.params.SWAIG.defaults.post_prompt_url',
		'ai_agent.params.SWAIG.defaults.web_hook_url',
		'ai_agent.params.SWAIG.functions.*.post_prompt_url',
		'ai_agent.params.SWAIG.functions.*.web_hook_url',
		'ai_agent.params.post_prompt_url',
		'ai_agent.params.swaig.defaults.post_prompt_url',
		'ai_agent.params.swaig.defaults.web_hook_url',
		'ai_agent.params.swaig.functions.*.post_prompt_url',
		'ai_agent.params.swaig.functions.*.web_hook_url',
		'ai_agent.params.web_hook_url',
		'ai_agent.post_prompt_url',
		'ai_agent.swaig.defaults.post_prompt_url',
		'ai_agent.swaig.defaults.web_hook_url',
		'ai_agent.swaig.functions.*.post_prompt_url',
		'ai_agent.swaig.functions.*.web_hook_url',
		'ai_agent.web_hook_url',
		'post_prompt_url',
		'swaig.defaults.post_prompt_url',
		'swaig.defaults.web_hook_url',
		'swaig.functions.*.post_prompt_url',
		'swaig.functions.*.web_hook_url',
		'web_hook_url',
	];
	const fields3 = [
		'call_flow.SWAIG.defaults.post_prompt_url',
		'call_flow.SWAIG.defaults.web_hook_url',
		'call_flow.SWAIG.functions.*.post_prompt_url',
		'call_flow.SWAIG.functions.*.web_hook_url',
		'call_flow.post_prompt_url',
		'call_flow.swaig.defaults.post_prompt_url',
		'call_flow.swaig.defaults.web_hook_url',
		'call_flow.swaig.functions.*.post_prompt_url',
		'call_flow.swaig.functions.*.web_hook_url',
		'call_flow.web_hook_url',
		'swml_script.SWAIG.defaults.post_prompt_url',
		'swml_script.SWAIG.defaults.web_hook_url',
		'swml_script.SWAIG.functions.*.post_prompt_url',
		'swml_script.SWAIG.functions.*.web_hook_url',
		'swml_script.post_prompt_url',
		'swml_script.swaig.defaults.post_prompt_url',
		'swml_script.swaig.defaults.web_hook_url',
		'swml_script.swaig.functions.*.post_prompt_url',
		'swml_script.swaig.functions.*.web_hook_url',
		'swml_script.web_hook_url',
	];
	const fields4 = [
		'cxml_webhook.fallback_request_url',
		'cxml_webhook.primary_request_url',
		'cxml_webhook.status_callback_url',
	];
	const fields5 = ['relay_application.call_status_callback_url'];
	const fields6 = [
		'call_flow.SWAIG.defaults.post_prompt_url',
		'call_flow.SWAIG.defaults.web_hook_url',
		'call_flow.SWAIG.functions.*.post_prompt_url',
		'call_flow.SWAIG.functions.*.web_hook_url',
		'call_flow.post_prompt_url',
		'call_flow.swaig.defaults.post_prompt_url',
		'call_flow.swaig.defaults.web_hook_url',
		'call_flow.swaig.functions.*.post_prompt_url',
		'call_flow.swaig.functions.*.web_hook_url',
		'call_flow.web_hook_url',
		'swml_script.SWAIG.defaults.post_prompt_url',
		'swml_script.SWAIG.defaults.web_hook_url',
		'swml_script.SWAIG.functions.*.post_prompt_url',
		'swml_script.SWAIG.functions.*.web_hook_url',
		'swml_script.post_prompt_url',
		'swml_script.request_url',
		'swml_script.status_callback_url',
		'swml_script.swaig.defaults.post_prompt_url',
		'swml_script.swaig.defaults.web_hook_url',
		'swml_script.swaig.functions.*.post_prompt_url',
		'swml_script.swaig.functions.*.web_hook_url',
		'swml_script.web_hook_url',
	];
	const fields7 = [
		'swml_webhook.fallback_request_url',
		'swml_webhook.primary_request_url',
		'swml_webhook.status_callback_url',
	];
	const fields8 = [
		'cxml_application.sms_fallback_url',
		'cxml_application.sms_status_callback',
		'cxml_application.sms_url',
		'cxml_application.status_callback',
		'cxml_application.voice_fallback_url',
		'cxml_application.voice_url',
		'sms_fallback_url',
		'sms_status_callback',
		'sms_url',
		'status_callback',
		'voice_fallback_url',
		'voice_url',
	];
	const fields9 = [
		'SWAIG.defaults.post_prompt_url',
		'SWAIG.defaults.web_hook_url',
		'SWAIG.functions.*.post_prompt_url',
		'SWAIG.functions.*.web_hook_url',
		'ai_agent.SWAIG.defaults.post_prompt_url',
		'ai_agent.SWAIG.defaults.web_hook_url',
		'ai_agent.SWAIG.functions.*.post_prompt_url',
		'ai_agent.SWAIG.functions.*.web_hook_url',
		'ai_agent.ai.SWAIG.defaults.post_prompt_url',
		'ai_agent.ai.SWAIG.defaults.web_hook_url',
		'ai_agent.ai.SWAIG.functions.*.post_prompt_url',
		'ai_agent.ai.SWAIG.functions.*.web_hook_url',
		'ai_agent.ai.post_prompt_url',
		'ai_agent.ai.swaig.defaults.post_prompt_url',
		'ai_agent.ai.swaig.defaults.web_hook_url',
		'ai_agent.ai.swaig.functions.*.post_prompt_url',
		'ai_agent.ai.swaig.functions.*.web_hook_url',
		'ai_agent.ai.web_hook_url',
		'ai_agent.params.SWAIG.defaults.post_prompt_url',
		'ai_agent.params.SWAIG.defaults.web_hook_url',
		'ai_agent.params.SWAIG.functions.*.post_prompt_url',
		'ai_agent.params.SWAIG.functions.*.web_hook_url',
		'ai_agent.params.post_prompt_url',
		'ai_agent.params.swaig.defaults.post_prompt_url',
		'ai_agent.params.swaig.defaults.web_hook_url',
		'ai_agent.params.swaig.functions.*.post_prompt_url',
		'ai_agent.params.swaig.functions.*.web_hook_url',
		'ai_agent.params.web_hook_url',
		'ai_agent.post_prompt_url',
		'ai_agent.swaig.defaults.post_prompt_url',
		'ai_agent.swaig.defaults.web_hook_url',
		'ai_agent.swaig.functions.*.post_prompt_url',
		'ai_agent.swaig.functions.*.web_hook_url',
		'ai_agent.web_hook_url',
		'cxml_application.sms_fallback_url',
		'cxml_application.sms_status_callback',
		'cxml_application.sms_url',
		'cxml_application.status_callback',
		'cxml_application.voice_fallback_url',
		'cxml_application.voice_url',
		'cxml_script.request_url',
		'cxml_script.status_callback_url',
		'cxml_webhook.fallback_request_url',
		'cxml_webhook.primary_request_url',
		'cxml_webhook.status_callback_url',
		'post_prompt_url',
		'relay_application.call_status_callback_url',
		'remote_ai_agent.fallback_request_url',
		'remote_ai_agent.primary_request_url',
		'remote_ai_agent.status_callback_url',
		'sms_fallback_url',
		'sms_status_callback',
		'sms_url',
		'status_callback',
		'swaig.defaults.post_prompt_url',
		'swaig.defaults.web_hook_url',
		'swaig.functions.*.post_prompt_url',
		'swaig.functions.*.web_hook_url',
		'swml_script.request_url',
		'swml_script.status_callback_url',
		'swml_webhook.fallback_request_url',
		'swml_webhook.primary_request_url',
		'swml_webhook.status_callback_url',
		'voice_fallback_url',
		'voice_url',
		'web_hook_url',
	];
	const fields10 = [
		'data.*.SWAIG.defaults.post_prompt_url',
		'data.*.SWAIG.defaults.web_hook_url',
		'data.*.SWAIG.functions.*.post_prompt_url',
		'data.*.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.ai.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.ai.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.ai.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.ai.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.ai.post_prompt_url',
		'data.*.ai_agent.ai.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.ai.swaig.defaults.web_hook_url',
		'data.*.ai_agent.ai.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.ai.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.ai.web_hook_url',
		'data.*.ai_agent.params.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.params.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.params.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.params.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.params.post_prompt_url',
		'data.*.ai_agent.params.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.params.swaig.defaults.web_hook_url',
		'data.*.ai_agent.params.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.params.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.params.web_hook_url',
		'data.*.ai_agent.post_prompt_url',
		'data.*.ai_agent.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.swaig.defaults.web_hook_url',
		'data.*.ai_agent.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.web_hook_url',
		'data.*.post_prompt_url',
		'data.*.swaig.defaults.post_prompt_url',
		'data.*.swaig.defaults.web_hook_url',
		'data.*.swaig.functions.*.post_prompt_url',
		'data.*.swaig.functions.*.web_hook_url',
		'data.*.web_hook_url',
	];
	const fields11 = [
		'data.*.call_flow.SWAIG.defaults.post_prompt_url',
		'data.*.call_flow.SWAIG.defaults.web_hook_url',
		'data.*.call_flow.SWAIG.functions.*.post_prompt_url',
		'data.*.call_flow.SWAIG.functions.*.web_hook_url',
		'data.*.call_flow.post_prompt_url',
		'data.*.call_flow.swaig.defaults.post_prompt_url',
		'data.*.call_flow.swaig.defaults.web_hook_url',
		'data.*.call_flow.swaig.functions.*.post_prompt_url',
		'data.*.call_flow.swaig.functions.*.web_hook_url',
		'data.*.call_flow.web_hook_url',
		'data.*.swml_script.SWAIG.defaults.post_prompt_url',
		'data.*.swml_script.SWAIG.defaults.web_hook_url',
		'data.*.swml_script.SWAIG.functions.*.post_prompt_url',
		'data.*.swml_script.SWAIG.functions.*.web_hook_url',
		'data.*.swml_script.post_prompt_url',
		'data.*.swml_script.swaig.defaults.post_prompt_url',
		'data.*.swml_script.swaig.defaults.web_hook_url',
		'data.*.swml_script.swaig.functions.*.post_prompt_url',
		'data.*.swml_script.swaig.functions.*.web_hook_url',
		'data.*.swml_script.web_hook_url',
	];
	const fields12 = [
		'data.*.cxml_application.sms_fallback_url',
		'data.*.cxml_application.sms_status_callback',
		'data.*.cxml_application.sms_url',
		'data.*.cxml_application.status_callback',
		'data.*.cxml_application.voice_fallback_url',
		'data.*.cxml_application.voice_url',
		'data.*.sms_fallback_url',
		'data.*.sms_status_callback',
		'data.*.sms_url',
		'data.*.status_callback',
		'data.*.voice_fallback_url',
		'data.*.voice_url',
	];
	const fields13 = [
		'data.*.cxml_webhook.fallback_request_url',
		'data.*.cxml_webhook.primary_request_url',
		'data.*.cxml_webhook.status_callback_url',
	];
	const fields14 = ['data.*.relay_application.call_status_callback_url'];
	const fields15 = [
		'data.*.SWAIG.defaults.post_prompt_url',
		'data.*.SWAIG.defaults.web_hook_url',
		'data.*.SWAIG.functions.*.post_prompt_url',
		'data.*.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.ai.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.ai.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.ai.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.ai.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.ai.post_prompt_url',
		'data.*.ai_agent.ai.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.ai.swaig.defaults.web_hook_url',
		'data.*.ai_agent.ai.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.ai.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.ai.web_hook_url',
		'data.*.ai_agent.params.SWAIG.defaults.post_prompt_url',
		'data.*.ai_agent.params.SWAIG.defaults.web_hook_url',
		'data.*.ai_agent.params.SWAIG.functions.*.post_prompt_url',
		'data.*.ai_agent.params.SWAIG.functions.*.web_hook_url',
		'data.*.ai_agent.params.post_prompt_url',
		'data.*.ai_agent.params.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.params.swaig.defaults.web_hook_url',
		'data.*.ai_agent.params.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.params.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.params.web_hook_url',
		'data.*.ai_agent.post_prompt_url',
		'data.*.ai_agent.swaig.defaults.post_prompt_url',
		'data.*.ai_agent.swaig.defaults.web_hook_url',
		'data.*.ai_agent.swaig.functions.*.post_prompt_url',
		'data.*.ai_agent.swaig.functions.*.web_hook_url',
		'data.*.ai_agent.web_hook_url',
		'data.*.cxml_application.sms_fallback_url',
		'data.*.cxml_application.sms_status_callback',
		'data.*.cxml_application.sms_url',
		'data.*.cxml_application.status_callback',
		'data.*.cxml_application.voice_fallback_url',
		'data.*.cxml_application.voice_url',
		'data.*.cxml_script.request_url',
		'data.*.cxml_script.status_callback_url',
		'data.*.cxml_webhook.fallback_request_url',
		'data.*.cxml_webhook.primary_request_url',
		'data.*.cxml_webhook.status_callback_url',
		'data.*.post_prompt_url',
		'data.*.relay_application.call_status_callback_url',
		'data.*.remote_ai_agent.fallback_request_url',
		'data.*.remote_ai_agent.primary_request_url',
		'data.*.remote_ai_agent.status_callback_url',
		'data.*.sms_fallback_url',
		'data.*.sms_status_callback',
		'data.*.sms_url',
		'data.*.status_callback',
		'data.*.swaig.defaults.post_prompt_url',
		'data.*.swaig.defaults.web_hook_url',
		'data.*.swaig.functions.*.post_prompt_url',
		'data.*.swaig.functions.*.web_hook_url',
		'data.*.swml_script.request_url',
		'data.*.swml_script.status_callback_url',
		'data.*.swml_webhook.fallback_request_url',
		'data.*.swml_webhook.primary_request_url',
		'data.*.swml_webhook.status_callback_url',
		'data.*.voice_fallback_url',
		'data.*.voice_url',
		'data.*.web_hook_url',
	];
	const fields16 = [
		'data.*.call_flow.SWAIG.defaults.post_prompt_url',
		'data.*.call_flow.SWAIG.defaults.web_hook_url',
		'data.*.call_flow.SWAIG.functions.*.post_prompt_url',
		'data.*.call_flow.SWAIG.functions.*.web_hook_url',
		'data.*.call_flow.post_prompt_url',
		'data.*.call_flow.swaig.defaults.post_prompt_url',
		'data.*.call_flow.swaig.defaults.web_hook_url',
		'data.*.call_flow.swaig.functions.*.post_prompt_url',
		'data.*.call_flow.swaig.functions.*.web_hook_url',
		'data.*.call_flow.web_hook_url',
		'data.*.swml_script.SWAIG.defaults.post_prompt_url',
		'data.*.swml_script.SWAIG.defaults.web_hook_url',
		'data.*.swml_script.SWAIG.functions.*.post_prompt_url',
		'data.*.swml_script.SWAIG.functions.*.web_hook_url',
		'data.*.swml_script.post_prompt_url',
		'data.*.swml_script.request_url',
		'data.*.swml_script.status_callback_url',
		'data.*.swml_script.swaig.defaults.post_prompt_url',
		'data.*.swml_script.swaig.defaults.web_hook_url',
		'data.*.swml_script.swaig.functions.*.post_prompt_url',
		'data.*.swml_script.swaig.functions.*.web_hook_url',
		'data.*.swml_script.web_hook_url',
	];
	const fields17 = [
		'data.*.swml_webhook.fallback_request_url',
		'data.*.swml_webhook.primary_request_url',
		'data.*.swml_webhook.status_callback_url',
	];
	const fields18 = [
		'call_fallback_url',
		'call_relay_context_status_callback_url',
		'call_relay_script_url',
		'call_relay_topic_status_callback_url',
		'call_request_url',
		'call_status_callback_url',
		'message_fallback_url',
		'message_request_url',
	];
	const fields19 = ['status_callback_url'];
	const fields20 = [
		'data.*.call_fallback_url',
		'data.*.call_relay_context_status_callback_url',
		'data.*.call_relay_script_url',
		'data.*.call_relay_topic_status_callback_url',
		'data.*.call_request_url',
		'data.*.call_status_callback_url',
		'data.*.message_fallback_url',
		'data.*.message_request_url',
	];
	const fields21 = [
		'call_relay_script_url',
		'call_request_url',
		'message_request_url',
	];
	const fields22 = [
		'data.*.message_fallback_url',
		'data.*.message_request_url',
	];
	const fields23 = ['message_fallback_url', 'message_request_url'];
	return {
		'domainApplications.create': fields0,
		'domainApplications.list': fields1,
		'domainApplications.retrieve': fields0,
		'domainApplications.update': fields0,
		'fabric.createAiAgent': fields2,
		'fabric.createCallFlow': fields3,
		'fabric.createCxmlWebhook': fields4,
		'fabric.createRelayApplication': fields5,
		'fabric.createSwmlScript': fields6,
		'fabric.createSwmlWebhook': fields7,
		'fabric.getAiAgent': fields2,
		'fabric.getCallFlow': fields3,
		'fabric.getCxmlApplication': fields8,
		'fabric.getCxmlWebhook': fields4,
		'fabric.getRelayApplication': fields5,
		'fabric.getResource': fields9,
		'fabric.getSwmlScript': fields6,
		'fabric.getSwmlWebhook': fields7,
		'fabric.listAiAgents': fields10,
		'fabric.listCallFlows': fields11,
		'fabric.listCxmlApplications': fields12,
		'fabric.listCxmlWebhooks': fields13,
		'fabric.listRelayApplications': fields14,
		'fabric.listResources': fields15,
		'fabric.listSwmlScripts': fields16,
		'fabric.listSwmlWebhooks': fields17,
		'fabric.updateAiAgent': fields2,
		'fabric.updateCallFlow': fields3,
		'fabric.updateCxmlApplication': fields8,
		'fabric.updateCxmlWebhook': fields4,
		'fabric.updateRelayApplication': fields5,
		'fabric.updateSwmlScript': fields6,
		'fabric.updateSwmlWebhook': fields7,
		'importedPhoneNumbers.create': fields18,
		'messaging.createMessage': fields19,
		'messaging.redact': fields19,
		'phoneNumbers.list': fields20,
		'phoneNumbers.purchase': fields18,
		'phoneNumbers.requestCallerIdName': fields21,
		'phoneNumbers.retrieve': fields18,
		'phoneNumbers.update': fields18,
		'shortCodes.list': fields22,
		'shortCodes.retrieve': fields23,
		'shortCodes.update': fields23,
	};
})();
function validateCallbacks(id: string, args: Record<string, unknown>) {
	const body = args.body ?? args;
	for (const field of callbackFields[id] ?? [])
		visit(body, field.split('.'), 'check');
}

// Payloads vary by endpoint. Traverse only the fields named by that endpoint's schema.
function visit(
	value: unknown,
	path: string[],
	action: 'hide' | 'mask' | 'check',
): void {
	if (!value || typeof value !== 'object') return;
	const [field, ...rest] = path;
	if (!field) return;
	if (field === '*') {
		if (Array.isArray(value))
			for (const item of value) visit(item, rest, action);
		return;
	}
	if (!Object.hasOwn(value, field)) return;
	const obj = value as Record<string, unknown>;
	if (rest.length) {
		visit(obj[field], rest, action);
		return;
	}
	if (action === 'hide') Reflect.deleteProperty(obj, field);
	else if (action === 'mask') obj[field] = callback(obj[field], false);
	else callback(obj[field], true);
}
function project(id: string, value: unknown) {
	for (const path of protectedFields[id] ?? [])
		visit(value, path.split('.'), 'hide');
	for (const path of callbackFields[id] ?? [])
		visit(value, path.split('.'), 'mask');
	return value;
}
