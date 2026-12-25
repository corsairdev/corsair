import type { FileInput } from 'corsair/http';
import {
	ApiError,
	downloadPublicFile,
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

async function read(response: Response) {
	if (!response.body) return Buffer.alloc(0);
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
		return Buffer.concat(parts);
	} finally {
		reader.releaseLock();
	}
}

// Every call is one POST to the same address: https://account.lessannoyingcrm.com/api_docs/v2/Getting_Started/Connect
const URL = 'https://api.lessannoyingcrm.com/v2/';
const LIMIT = 50 * 1024 * 1024;
// What Less Annoying CRM sends has no type until an endpoint's output schema has read it. Every operation has a shape of its own,
// so no stricter type fits the code they share.
type Reply = unknown;
// An object in such a reply, or the checked input of any operation. The keys differ per operation.
type Json = Record<string, Reply>;
// Ids have 31 digits. They come as text, and any that arrive as a number are kept whole here.
function parse(text: string): Reply {
	return JSON.parse(
		text.replace(
			/"[^"\\]*(?:\\.[^"\\]*)*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
			(m) =>
				/^-?\d{16,}$/.test(m) && !Number.isSafeInteger(Number(m))
					? '"' + m + '"'
					: m,
		),
	);
}
// Every refusal is a 400 with a code and a sentence. The sentence can repeat what was sent, so it only picks the reason here.
function explain(status: number, sentence: string): [number, string] {
	if (
		status === 401 ||
		(status === 400 &&
			/^invalid (?:credentials|api key|access token)\b/i.test(sentence))
	)
		return [
			401,
			'The API key is wrong, was deleted, or API access is off for this account.',
		];
	if (
		status === 403 ||
		(status === 400 &&
			/\b(permission|not allowed|administrator)\b/i.test(sentence))
	)
		return [
			403,
			'The API key or this user may not do that. A key only does what was ticked when it was made.',
		];
	if (
		status === 404 ||
		(status === 400 &&
			/\b(not found|does ?n[o']t exist|could ?n[o']t find)\b/i.test(sentence))
	)
		return [404, 'No record has that id, or this user may not see it.'];
	if (
		status === 429 ||
		(status === 400 && /\b(rate limit|too many)\b/i.test(sentence))
	)
		return [429, 'Too many requests. Wait a little, then try again.'];
	return [
		status,
		status >= 500 || status === 408
			? 'Less Annoying CRM could not confirm the result.'
			: 'Less Annoying CRM refused the request. Check the ids, the required fields and the field names.',
	];
}
// The endpoint schema validates each request before dispatch and each result on return.
export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Json,
): Promise<Reply> {
	const auth = JSON.parse(resolved) as { key?: string; token?: string };
	// The generated table keeps literal types per operation. This is the shape they share.
	const route = routes[id] as {
		fn: string;
		force?: Json;
		empty?: boolean;
		open?: boolean;
		upload?: boolean;
		download?: boolean;
		riskLevel: string;
	};
	// Contacts and pipeline items take custom fields by name, so this one is refused by hand.
	if (route.open && 'RunStatusAutomation' in args)
		throw new Error(
			'Invalid Less Annoying CRM ' + id + ' input at RunStatusAutomation',
		);
	const headers: Record<string, string> = {
		Accept: 'application/json',
		Authorization: auth.token ? 'Bearer ' + auth.token : (auth.key ?? ''),
	};
	let body: string | FormData;
	if (route.upload) {
		// FileInputSchema checked the shape. Nothing is sent until the file is in hand.
		const f = await resolveFileInput(args.File as FileInput, {
			maxBytes: LIMIT,
			httpsOnly: true,
		});
		body = new FormData();
		body.append('Function', route.fn);
		body.append('Parameters', JSON.stringify({ ContactId: args.ContactId }));
		body.append('File', f.file, f.filename);
	} else {
		headers['Content-Type'] = 'application/json';
		body = JSON.stringify({
			Function: route.fn,
			Parameters: { ...args, ...route.force },
		});
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	try {
		const change = route.riskLevel !== 'read';
		const res = await fetch(URL, {
			method: 'POST',
			headers,
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(route.upload ? 180000 : 60000),
		});
		const text = await read(res)
			.then((b) => b.toString('utf8'))
			.catch((e: Error) => {
				if (!res.ok) return '';
				throw change && e.message !== 'Response too large'
					? new Error('Accepted')
					: e;
			});
		let data: Reply;
		try {
			data = text.trim() ? parse(text) : undefined;
		} catch {
			if (res.ok) throw new Error(change ? 'Accepted' : 'Unreadable');
		}
		const error = data && typeof data === 'object' ? (data as Json) : {};
		const code =
			typeof error.ErrorCode === 'string' &&
			/^[A-Za-z0-9_.:-]{1,96}$/.test(error.ErrorCode)
				? error.ErrorCode
				: '';
		// Any code is a refusal, whatever its form.
		if (!res.ok || (error.ErrorCode != null && error.ErrorCode !== '')) {
			// Their page spells the second field "ErrorDecription".
			const [status, reason] = explain(
				res.ok ? 400 : res.status,
				String(error.ErrorDescription ?? error.ErrorDecription ?? ''),
			);
			throw new ApiError(
				{ method: 'POST', url: id },
				{
					status,
					ok: false,
					statusText: 'Request failed',
					url: id,
					body: undefined,
				},
				'Less Annoying CRM ' +
					id +
					' (' +
					status +
					(code ? ' ' + code : '') +
					'). ' +
					reason +
					(status >= 500 || status === 408 ? warning : ''),
				{ retryAfter: retryAfter(res) },
			);
		}
		if (route.empty) return null;
		if (route.download) {
			if (typeof error.FileUrl !== 'string') throw new Error('Unreadable');
			// The link is signed and short-lived. The key is not sent to it.
			const got = await downloadPublicFile(error.FileUrl, {
				maxBytes: LIMIT,
				httpsOnly: true,
			});
			const name = [error.FileName, error.DisplayName].find(
				(n) => typeof n === 'string' && n,
			);
			return toFileOutput(got.bytes, got.contentType, {
				maxBytes: LIMIT,
				filename: typeof name === 'string' ? name : undefined,
			});
		}
		if (data === undefined && change) throw new Error('Accepted');
		return data;
	} catch (e) {
		if (e instanceof ApiError) throw e;
		if (e instanceof Error && e.message === 'Accepted')
			throw new Error(
				'Less Annoying CRM ' +
					id +
					": Less Annoying CRM accepted the change, but its reply couldn't be read. Check the outcome before retrying.",
			);
		const m = e instanceof Error ? e.message : '';
		throw new Error(
			'Less Annoying CRM ' +
				id +
				': ' +
				(m === 'Response too large'
					? 'The reply is over 25 MB. Ask for fewer results'
					: m.startsWith('The file is larger')
						? m.replace(/\.$/, '')
						: 'Request failed or response unreadable') +
				'.' +
				warning,
		);
	}
}
