import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import {
	download,
	output,
	prepareUpload,
	uploadProduct,
	uploadSite,
} from './transfer';

// Surface only the provider's short machine code. Error messages can echo credentials.
function errorCode(text: string, credential: string) {
	try {
		const data: {
			code?: unknown;
			id?: unknown;
			status?: unknown;
			type?: unknown;
			name?: unknown;
			error?: { code?: unknown };
		} = JSON.parse(text);
		const code = data.code ?? data.error?.code;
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
		'ecommerce.getWebhook': ['endpoint.secret', 'secret'],
		'ecommerce.listWebhooks': ['endpoints.secret'],
		'ecommerce.updateWebhook': ['endpoint.secret', 'secret'],
		'hosting.getPocketBase': ['superuser_password'],
		'hosting.listPocketBaseBackends': ['superuser_password'],
		'hosting.setPocketBaseSuperuser': ['superuser_password'],
		'vps.get': ['root_password', 'vnc_password'],
		'managedApps.getCatalogItem': ['variables.default'],
		'vps.list': ['root_password', 'vnc_password'],
	};
function omitCredentials(id: keyof typeof routes, value: unknown): unknown {
	function omit(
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
			throw new Error('Invalid Hostinger path');
		delete fields[name];
		return encodeURIComponent(String(value));
	});
	const url = new URL('https://developers.hostinger.com' + target);
	const headers = new Headers({ Accept: 'application/json' });
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('hostinger', 'api_key');
	headers.set('Authorization', 'Bearer ' + key);
	const upload =
		id === 'hosting.uploadFile' || id === 'ecommerce.uploadProductImage'
			? await prepareUpload(
					fields.file,
					id === 'hosting.uploadFile' ? 32 * 1024 * 1024 : 15000000,
				)
			: undefined;
	if (upload) {
		fields.file = undefined;
		fields.path = undefined;
	}
	const body = fields.body;
	fields.body = undefined;
	if (body !== undefined) headers.set('Content-Type', 'application/json');
	for (const [k, value] of Object.entries(fields)) {
		if (value === undefined || value === null) continue;
		if (
			Array.isArray(value) &&
			[
				'hosting.listRestores.types',
				'hosting.listBackupSnapshots.types',
				'hosting.listFiles.file_types',
				'hosting.listGitDeployments.states',
				'hosting.getNodeRuntimeLogs.levels',
				'hosting.listNotices.order_ids',
				'hosting.listNotices.types',
				'hosting.listNotices.website_domains',
				'hosting.listWebsites.website_types',
			].includes(id + '.' + k)
		) {
			url.searchParams.set(k, value.join(','));
			continue;
		}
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
			'Hostinger connection failed.' +
				(route.riskLevel === 'read'
					? ''
					: ' Check the outcome before retrying.'),
		);
	}
	if (!response.ok) {
		const code = errorCode(await read(response).catch(() => ''), key);
		throw new ApiError(
			{ method, url: id },
			{
				status: response.status,
				ok: false,
				statusText: 'Request failed',
				url: id,
				body: undefined,
			},
			'Hostinger ' +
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
		const decoded: unknown = JSON.parse(text);
		if (upload && id === 'hosting.uploadFile')
			return await uploadSite(decoded, upload, String(args.path));
		if (upload && id === 'ecommerce.uploadProductImage')
			return await uploadProduct(decoded, upload);
		if (
			id === 'ecommerce.exportProducts' &&
			decoded &&
			typeof decoded === 'object' &&
			'download_url' in decoded
		)
			return await download(String(decoded.download_url), 'products.csv');
		if (
			id === 'hosting.getFileContent' &&
			decoded &&
			typeof decoded === 'object' &&
			'content' in decoded &&
			typeof decoded.content === 'string'
		) {
			const { content, ...meta } = decoded;
			return {
				...(omitCredentials(id, meta) as object),
				file: output(
					Buffer.from(content),
					'text/plain',
					String(args.path).split('/').at(-1) ?? 'file.txt',
				),
			};
		}
		if (
			(id === 'hosting.generateWebsiteImages' ||
				id === 'wordpress.generateImages' ||
				id === 'hosting.getWebsiteImages' ||
				id === 'wordpress.getGenerationResult') &&
			decoded &&
			typeof decoded === 'object' &&
			'result' in decoded &&
			decoded.result &&
			typeof decoded.result === 'object' &&
			'images' in decoded.result &&
			Array.isArray(decoded.result.images)
		) {
			const images = [];
			const failed: { index: number; code: string }[] = [];
			for (const [n, item] of decoded.result.images.entries()) {
				try {
					const file = await download(String(item.url), 'image-' + (n + 1));
					images.push({
						index: n,
						width: item.width,
						height: item.height,
						file,
					});
				} catch {
					failed.push({ index: n, code: 'IMAGE_DOWNLOAD_FAILED' });
				}
			}
			if (failed.length && !images.length && route.riskLevel === 'read')
				throw new RangeError(
					'No images downloaded. Check the link expiry and 32 MiB per-image limit.',
				);
			return {
				...(omitCredentials(id, decoded) as object),
				result: { images, failed },
			};
		}
		if (
			id === 'hosting.createPocketBase' ||
			(id === 'hosting.setPocketBaseSuperuser' &&
				!(
					args.body &&
					typeof args.body === 'object' &&
					'superuser_password' in args.body &&
					typeof args.body.superuser_password === 'string'
				))
		)
			return decoded;
		return omitCredentials(id, decoded);
	} catch (error) {
		if (error instanceof SyntaxError) return undefined;
		if (error instanceof RangeError) {
			if (route.riskLevel === 'read') throw error;
			throw new RangeError(
				id + ': ' + error.message + '. Check the outcome before retrying.',
			);
		}
		if (
			upload ||
			id === 'ecommerce.exportProducts' ||
			id === 'hosting.getFileContent'
		)
			throw new Error(
				id +
					' file transfer failed. Check the file, its size and the transfer destination before retrying.',
			);
		return undefined;
	}
}
