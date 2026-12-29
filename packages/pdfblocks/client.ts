import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	const messages: Partial<Record<number, string>> = {
		400: 'Invalid request',
		401: 'Invalid credentials',
		403: 'Access denied',
		404: 'Resource not found',
		429: 'Rate limit or quota exceeded',
	};
	return messages[status] ?? 'Unexpected HTTP response';
}
async function read(
	response: Response,
): Promise<{ base64: string } | undefined> {
	const reader = response.body?.getReader();
	if (!reader) return;
	const chunks: Uint8Array[] = [];
	let size = 0;
	const limit = 25 * 1024 * 1024;
	for (;;) {
		const { done, value } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			await reader.cancel();
			return;
		}
		chunks.push(value);
	}
	const data = Buffer.concat(chunks);
	if (
		response.headers.get('content-type')?.split(';')[0] !== 'application/pdf' ||
		!data.subarray(0, 5).equals(Buffer.from('%PDF-'))
	)
		return;
	return { base64: data.toString('base64') };
}
export type RequestArgs =
	| { files: string[] }
	| { file: string; pages?: string; angle?: number };

export async function send(
	key: string,
	method: 'POST',
	path: string,
	args: RequestArgs,
) {
	if (!key?.trim()) throw new AuthMissingError('pdfblocks', 'api_key');
	const url = new URL('https://api.pdfblocks.com' + path);
	const headers = new Headers({ Accept: 'application/pdf' });
	const form = new FormData();
	const files = 'files' in args ? args.files : [args.file];
	let bytes = 0;
	for (const item of files) {
		const data = Buffer.from(item, 'base64');
		bytes += data.length;
		if (bytes > 25 * 1024 * 1024)
			throw new Error('Invalid PDF Blocks request size');
		form.append(
			'file',
			new Blob([data], { type: 'application/pdf' }),
			'input.pdf',
		);
	}
	if ('pages' in args && args.pages !== undefined)
		form.set('pages', String(args.pages));
	if ('angle' in args && args.angle !== undefined)
		form.set('angle', String(args.angle));
	headers.set('X-API-Key', '' + key);
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			headers,
			redirect: 'manual',
			signal: AbortSignal.timeout(150000),
			body: form,
		});
	} catch {
		throw new Error('PDFBlocks connection failed or timed out');
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		const retry = response.headers.get('Retry-After');
		const delay = retry
			? /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry) - Date.now()
			: NaN;
		const reason = diagnosis(response.status);
		throw new ApiError(
			{ method, url: path },
			{
				url: path,
				ok: false,
				status: response.status,
				statusText: reason,
				body: { error: reason },
			},
			`PDFBlocks ${response.status}: ${reason}`,
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return read(response).catch(() => undefined);
}

// Older SDKs can omit the key manager or account selection flag.
type AccountScope = {
	tenantId: string;
	hasExplicitAccount?: boolean;
	keys?: {
		get_api_key?: () => Promise<string | null | undefined>;
	};
};

export function createKeyBuilder(options: { key?: string }) {
	return async (ctx: AccountScope, source: 'endpoint' | 'webhook') => {
		if (source !== 'endpoint') return '';
		let saved: string | null | undefined;
		try {
			saved = await ctx.keys?.get_api_key?.();
		} catch (error) {
			if (!(error instanceof Error && /no dek found/i.test(error.message)))
				throw error;
		}
		// Older SDKs cannot confirm that an unnamed account wasn't selected.
		const key =
			saved ||
			(ctx.tenantId === 'default' &&
			'hasExplicitAccount' in ctx &&
			ctx.hasExplicitAccount === false
				? options.key
				: undefined);
		if (!key?.trim() || /[\r\n\x00]/.test(key))
			throw new AuthMissingError('pdfblocks', 'api_key');
		return key;
	};
}
