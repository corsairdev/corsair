import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';

// Check the file representation before converting the payload.
async function upload(value: unknown, maxBytes: number) {
	const data = await resolveFileInput(FileInputSchema.parse(value), {
		maxBytes,
	});
	return {
		encoded: Buffer.from(data.bytes).toString('base64'),
		filename: data.filename,
	};
}
const siteFile = z.object({
	path: z.string(),
	content: z.string().optional(),
	text: z.string().optional(),
	error: z.string().optional(),
});
// The response is unvalidated until the download fields are checked.
function downloads(raw: unknown) {
	const payload = z
		.object({ status: z.literal('SUCCESS'), files: z.array(siteFile) })
		.parse(raw);
	const files = payload.files.map(({ path, error, text, content }) => {
		if (error !== undefined) return { path, error };
		if (content === undefined && text === undefined)
			throw new RangeError('Porkbun returned no content for a requested file');
		const bytes =
			text !== undefined
				? Buffer.from(text)
				: Buffer.from(content ?? '', 'base64');
		return {
			path,
			file: toFileOutput(
				bytes,
				text !== undefined ? 'text/plain' : 'application/octet-stream',
				{
					filename: path.split('/').at(-1),
					includeContent: true,
					maxBytes: 5 * 1024 * 1024,
				},
			),
		};
	});
	if (files.length && files.every((f) => 'error' in f))
		throw new RangeError('No files returned. Check the file paths.');
	return { status: payload.status, files };
}

import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			// The error code comes from unvalidated JSON and must be checked before display.
			code?: unknown;
		} = JSON.parse(text);
		const code = data.code;
		if (typeof code !== 'string' && typeof code !== 'number') return '';
		const value = String(code);
		return /^[A-Za-z0-9_.:-]{1,96}$/.test(value) && value !== credential
			? ' ' + value
			: '';
	} catch {
		return '';
	}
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
				throw new RangeError('Response too large (25 MiB limit)');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}

// Only these response paths contain provider credentials. Array entries follow the
// same contract. Do not search customer-defined maps, headers or text for secrets.
const credentialPaths: Partial<Record<keyof typeof routes, readonly string[]>> =
	{
		'account.getCryptoPaymentStatus': ['payUrl'],
		'account.getInvoice': ['invoice.downloadUrl', 'invoice.pdfUrl'],
		'account.listInvoices': ['invoices.downloadUrl', 'invoices.pdfUrl'],
		'domain.getTransfer': ['transfer.authCode', 'transferAuthCode'],
		'domain.getTransferSetup': ['transfer.authCode', 'transferAuthCode'],
		'hosting.createStaging': ['staging.passwordProtection.password'],
		'hosting.getStaging': ['staging.passwordProtection.password'],
		'hosting.setStagingGate': ['passwordProtection.password'],
		'webhook.delete': ['endpoint.secret', 'endpoint.signingSecret'],
		'webhook.get': ['endpoint.secret', 'endpoint.signingSecret'],
		'webhook.getDelivery': ['delivery.requestBody', 'delivery.responseBody'],
		'webhook.list': ['endpoints.secret', 'endpoints.signingSecret'],
		'webhook.listDeliveries': [
			'deliveries.requestBody',
			'deliveries.responseBody',
		],
		'webhook.update': ['endpoint.secret', 'endpoint.signingSecret'],
	};
// Remove credentials before parsing the different response shapes with the selected schema.
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
		// A response path can traverse an array, an object or a scalar.
		node: unknown,
		parts: string[],
		index: number,
		depth: number,
	): void {
		if (depth > 48) throw new Error('Response too deep');
		if (Array.isArray(node)) {
			for (const item of node) omit(item, parts, index, depth + 1);
			return;
		}
		const key = parts[index];
		if (!node || typeof node !== 'object' || !key || !Object.hasOwn(node, key))
			return;
		if (index === parts.length - 1) {
			Reflect.deleteProperty(node, key);
			return;
		}
		omit(Reflect.get(node, key), parts, index + 1, depth + 1);
	}
	for (const path of credentialPaths[id] ?? [])
		omit(value, path.split('.'), 0, 0);
	return value;
}
// The transport decodes untrusted data. Only the endpoint parser knows the expected response shape.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Endpoint schemas determine the field types. The shared serializer handles several request shapes.
	args: Record<string, unknown>,
	// The caller selects the response schema using the operation ID.
): Promise<unknown> {
	const route = routes[id];
	const { method, path } = route;
	const fields = { ...args };
	const target = path.replace(/\{([\w-]+)\}/g, (_, name: string) => {
		const value = fields[name];
		if (
			name === 'subdomain' &&
			(value === undefined || value === '') &&
			id.startsWith('dns.') &&
			id.endsWith('ByNameType')
		) {
			fields[name] = undefined;
			return '';
		}
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			!String(value) ||
			/^(?:\.|\.\.)$|[\\/\u0000-\u001f\u007f]/.test(String(value))
		)
			throw new Error('Invalid Porkbun path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const connection: { key: string; secretApiKey: string } = JSON.parse(key);
	key = connection.key;
	const url = new URL('https://api.porkbun.com/api/json/v3' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('porkbun', 'api_key');
	headers.set('X-API-Key', '' + key);
	if (!/^[!-~]+$/.test(connection.secretApiKey))
		throw new AuthMissingError('porkbun', 'secret_api_key');
	headers.set('X-Secret-API-Key', connection.secretApiKey);
	if (typeof fields.idempotencyKey === 'string') {
		headers.set('Idempotency-Key', fields.idempotencyKey);
		fields.idempotencyKey = undefined;
	}
	let body = fields.body ?? (method === 'POST' ? {} : undefined);
	if (body && typeof body === 'object') {
		if (
			id === 'hosting.deploy' &&
			'files' in body &&
			Array.isArray(body.files)
		) {
			const entries = [];
			let remaining = 10000000;
			for (const entry of body.files) {
				const item =
					'file' in entry
						? {
								path: entry.path,
								content: (await upload(entry.file, remaining)).encoded,
							}
						: entry;
				remaining -= Buffer.byteLength(JSON.stringify(item)) + 1;
				if (remaining < 12)
					throw new RangeError('Static deployment exceeds 10 MB');
				entries.push(item);
			}
			body = { files: entries };
		} else if (id === 'hosting.uploadWordPressMedia' && 'file' in body) {
			const { file, ...other } = body;
			const value = await upload(file, 10000000);
			body = {
				...other,
				data: value.encoded,
				filename: ('filename' in other && other.filename) || value.filename,
			};
		} else if (
			id === 'linkinbio.updateProfile' &&
			'avatar' in body &&
			body.avatar != null
		)
			body = { ...body, avatar: (await upload(body.avatar, 5000000)).encoded };
	}
	fields.body = undefined;
	if (method === 'POST') headers.set('Content-Type', 'application/json');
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
			body: body === undefined ? undefined : JSON.stringify(body),
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(60000),
		});
	} catch {
		throw new Error(
			'Porkbun connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const text = await read(response).catch(() => '');
		const code = errorCode(text, key);
		if (
			response.status === 402 &&
			[
				'domain.register',
				'domain.renew',
				'domain.transfer',
				'closeout.buy',
				'hosting.create',
				'email.createMailbox',
				'email.renewMailbox',
			].includes(id) &&
			body &&
			typeof body === 'object' &&
			'payWith' in body &&
			(body.payWith === 'card' || body.payWith === 'usdc')
		) {
			const terms = response.headers.get('PAYMENT-REQUIRED');
			const payload = z
				.object({
					payUrl: z.string().url().nullish(),
					x402Url: z.string().url().nullish(),
					cardPaymentId: z.union([z.string(), z.number()]).optional(),
					usdcCheckoutId: z.union([z.string(), z.number()]).optional(),
					checkoutId: z.union([z.string(), z.number()]).optional(),
					expiresAt: z.string().nullish(),
				})
				.safeParse(parsePayment(text));
			if (
				(code.trim() === 'PAYMENT_REQUIRED' || (!code && terms)) &&
				payload.success &&
				(terms || payload.data.payUrl || payload.data.x402Url)
			) {
				return {
					...payload.data,
					status: 'PAYMENT_REQUIRED',
					method: body.payWith,
					charged: false,
					...(terms ? { paymentRequired: terms } : {}),
				};
			}
		}
		const status = invalidKey(code) ? 401 : response.status;
		throw new ApiError(
			{ method, url: id },
			{
				status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Porkbun ' +
				id +
				' failed (' +
				response.status +
				')' +
				code +
				(response.status < 500 || route.riskLevel === 'read'
					? ''
					: '. Check the outcome before retrying.'),
			{ retryAfter: retryAfter(response) },
		);
	}
	try {
		const text = await read(response);
		// The provider JSON has not been checked against its schema yet.
		const decoded: unknown = JSON.parse(text);

		if (
			decoded &&
			typeof decoded === 'object' &&
			'status' in decoded &&
			decoded.status === 'ERROR'
		) {
			const code = errorCode(text, key);
			const status =
				invalidKey(code) ||
				/^(?: INVALID_API_KEY| INVALID_API_KEYS| INVALID_CREDENTIALS| AUTHENTICATION_FAILED| UNAUTHORIZED| INVALID_SECRET_API_KEY| AUTH_FAILED)$/.test(
					code,
				)
					? 401
					: 400;
			throw new ApiError(
				{ method, url: id },
				{ status, ok: false, statusText: 'Rejected', url: id, body: undefined },
				'Porkbun rejected ' + id + ' (HTTP 200)' + code,
			);
		}
		const safe = omitCredentials(id, decoded);
		if (id === 'hosting.getFile') return downloads(decoded);
		if (id === 'account.getInvoicePdf') {
			const pdf = z
				.object({
					status: z.literal('SUCCESS'),
					filename: z.string(),
					contentBase64: z.string(),
				})
				.parse(decoded);
			return toFileOutput(
				Buffer.from(pdf.contentBase64, 'base64'),
				'application/pdf',
				{
					filename: pdf.filename,
					includeContent: true,
					maxBytes: 16 * 1024 * 1024,
				},
			);
		}
		if (
			id === 'hosting.deploy' &&
			safe &&
			typeof safe === 'object' &&
			'skipped' in safe &&
			Array.isArray(safe.skipped) &&
			safe.skipped.length &&
			(!('deployed' in safe) ||
				!Array.isArray(safe.deployed) ||
				!safe.deployed.length)
		)
			throw new RangeError('No files deployed. Check the rejected paths.');

		return safe;
	} catch (error) {
		if (error instanceof ApiError) throw error;
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		return undefined;
	}
}

function invalidKey(code: string) {
	return ['INVALID_API_KEYS_001', 'API_KEY_REQUIRED'].includes(code.trim());
}
// Payment errors vary by payment method and need runtime validation.
function parsePayment(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return {};
	}
}
