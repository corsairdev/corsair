import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Return documented diagnostics only. Arbitrary vendor text can echo a
// credential, the full URL or private search parameters.
function diagnosis(status: number) {
	return (
		(
			{
				400: 'Invalid request',
				401: 'Invalid credentials',
				403: 'Access denied',
				404: 'Resource not found',
				429: 'Rate limit or quota exceeded',
			} as Record<number, string>
		)[status] ?? 'Unexpected HTTP response'
	);
}
async function read(response: Response): Promise<unknown> {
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
export async function send(
	key: string,
	method: 'POST',
	path: string,
	args: Record<string, unknown>,
) {
	if (!key?.trim()) throw new AuthMissingError('pdfblocks', 'api_key');
	const url = new URL('https://api.pdfblocks.com' + path);
	const headers = new Headers({ Accept: 'application/pdf' });
	const form = new FormData();
	const files = Array.isArray(args.files) ? args.files : [args.file];
	let bytes = 0;
	for (const item of files) {
		const data = Buffer.from(String(item), 'base64');
		bytes += data.length;
		if (bytes > 25 * 1024 * 1024)
			throw new Error('Invalid PDF Blocks request size');
		form.append(
			'file',
			new Blob([data], { type: 'application/pdf' }),
			'input.pdf',
		);
	}
	if (args.pages !== undefined) form.set('pages', String(args.pages));
	if (args.angle !== undefined) form.set('angle', String(args.angle));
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
