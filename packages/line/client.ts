import { ApiError } from 'corsair/http';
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

const privateField =
	/^(?:channelSecret|accessToken|linkToken|channelAccessToken|replyToken|__proto__|constructor|prototype)$/i;
const userMap =
	/^(?:metadata|tags|labels|attributes|properties|workflows|categories|preferences|custom_fields|customFields|variables|vars)$/;
function scrub(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(scrub);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([k, v]) =>
					!privateField.test(k) ||
					v === null ||
					(typeof v !== 'object' && typeof v !== 'string'),
			)
			.map(([k, v]) => [k, userMap.test(k) ? v : scrub(v)]),
	);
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
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid LINE path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const key = resolved;
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new Error('Invalid credential characters');
	const headers = new Headers({ Accept: 'application/json' });

	const url = new URL(
		(id.startsWith('files.')
			? 'https://api-data.line.me'
			: 'https://api.line.me') + target,
	);
	headers.set('Authorization', 'Bearer ' + key);
	const body = fields.body;
	const upload =
		id === 'files.uploadRichMenu'
			? (body as { base64: string; contentType: string })
			: undefined;
	fields.body = undefined;
	if (body !== undefined)
		headers.set('Content-Type', upload?.contentType ?? 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value])
			url.searchParams.append(
				k,
				typeof item === 'object' ? JSON.stringify(item) : String(item),
			);
	}
	let response: Response;
	try {
		response = await fetch(url.toString(), {
			method,
			headers,
			body: upload
				? Buffer.from(upload.base64, 'base64')
				: JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'LINE connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'LINE ' +
				id +
				' failed (' +
				response.status +
				')' +
				(route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		if (route.empty) {
			const data = (await read(response)).toString('utf8');
			if (!data.trim()) return null;
			return scrub(JSON.parse(data));
		}
		if (
			id === 'files.content' ||
			id === 'files.preview' ||
			id === 'files.richMenuImage'
		) {
			const contentType = response.headers.get('content-type');
			if (
				!contentType ||
				contentType.startsWith('text/plain') ||
				contentType.includes('application/json')
			)
				return undefined;
			const bytes = await read(response);
			return bytes.length
				? { base64: bytes.toString('base64'), contentType }
				: undefined;
		}
		const text = (await read(response)).toString('utf8');
		const requestId = response.headers.get('x-line-request-id');
		if (
			!text.trim() &&
			[
				'bot.setWebhookEndpoint',
				'messages.narrowcast',
				'messages.validateReply',
				'messages.validatePush',
				'messages.validateMulticast',
				'messages.validateNarrowcast',
				'messages.validateBroadcast',
				'bot.leaveGroup',
				'bot.leaveRoom',
				'menus.validateRichMenuObject',
				'menus.deleteRichMenu',
				'menus.setDefaultRichMenu',
				'menus.cancelDefaultRichMenu',
				'menus.createRichMenuAlias',
				'menus.updateRichMenuAlias',
				'menus.deleteRichMenuAlias',
				'menus.unlinkRichMenuIdFromUser',
				'menus.linkRichMenuIdToUser',
				'menus.linkRichMenuIdToUsers',
				'menus.unlinkRichMenuIdFromUsers',
				'menus.validateRichMenuBatchRequest',
				'messages.markMessagesAsRead',
				'bot.closeCoupon',
				'bot.markMessagesAsReadByToken',
				'files.uploadRichMenu',
				'menus.applyBatch',
			].includes(id)
		)
			return requestId ? { requestId } : {};
		const value = scrub(JSON.parse(text));
		if (
			requestId &&
			value &&
			typeof value === 'object' &&
			!Array.isArray(value)
		)
			return { ...value, requestId };
		return value;
	} catch {
		return undefined;
	}
}
