import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { MathpixContext } from './index';

export type Request = {
	path: string;
	method?: 'POST' | 'DELETE';
	query?: object;
	body?: object;
	upload?: FileInput;
	markdown?: FileInput;
	idempotency?: string;
	download?: string;
	archive?:
		| 'recognition'
		| 'batch'
		| 'history'
		| 'pdfs'
		| 'usage'
		| 'jobs'
		| 'files';
	saveSecret?: boolean;
	status?: boolean;
};
const types: Record<string, string> = {
	mmd: 'text/plain',
	md: 'text/markdown',
	html: 'text/html',
	latex: 'text/x-tex',
	png: 'image/png',
	jpg: 'image/jpeg',
	sse: 'text/event-stream',
	docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
	xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
	pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};
const maxBytes = 256 * 1024 * 1024;
const hint = ' Check the outcome before retrying.';
export class QuotaError extends ApiError {}
const token = z
	.string()
	.min(1)
	.regex(/^[!-~]+$/);
const credentials = z.object({
	appKey: token,
	appId: token,
	region: z.enum(['eu', 'global']).optional(),
});
const safeCode = z.string().regex(/^[A-Za-z0-9_.:-]{1,96}$/);
const fault = z.object({
	error: z.string().nullish(),
	error_info: z
		.object({
			id: safeCode,
			limit_name: z.string().optional(),
			detail: z
				.object({ limit_name: z.string().optional() })
				.optional()
				.catch(undefined),
		})
		.nullish(),
	status: z.string().optional(),
});
const downloadProgress = z.object({
	deleted_at: z.string().nullish(),
	conversion_status: z
		.record(
			z.string(),
			z.object({ status: z.string() }).optional().catch(undefined),
		)
		.nullish()
		.catch(undefined),
	formats: z.record(z.string(), z.string()).nullish().catch(undefined),
});
function downloadState(
	path: string,
	format: string,
	httpStatus: number,
	code: string | undefined,
	info: z.output<typeof fault> | undefined,
	progress: z.output<typeof downloadProgress> | undefined,
) {
	const status = info?.status;
	const conversion =
		progress?.conversion_status?.[format]?.status ??
		progress?.formats?.[format];
	if (progress?.deleted_at || status === 'deleted') return 'unavailable';
	if (status === 'error' || conversion === 'error') return 'failed';
	if ((code || info?.error) && code !== 'format_not_ready')
		return 'unavailable';
	if (httpStatus === 202) return 'pending';
	if (conversion === 'completed') return 'unavailable';
	if (conversion && ['received', 'loaded', 'processing'].includes(conversion))
		return 'pending';
	// Converter accepts Markdown synchronously. Its top-level status says
	// nothing about the selected format, which may still be queued.
	if (status === 'completed' && path.startsWith('v3/converter/'))
		return 'pending';
	if (code === 'format_not_ready' && path.startsWith('files/'))
		return 'pending';
	return status &&
		['pending', 'received', 'loaded', 'split', 'processing'].includes(status)
		? 'pending'
		: 'unavailable';
}
function contentType(ext: string) {
	return (
		types[ext] ??
		(ext.endsWith('zip')
			? 'application/zip'
			: ext.endsWith('pdf')
				? 'application/pdf'
				: 'application/json')
	);
}
async function read(res: Response, limit: number, warning: string) {
	const reader = res.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	while (reader) {
		const { value, done } = await reader.read();
		if (done) break;
		size += value.length;
		if (size > limit) {
			void reader.cancel().catch(() => {});
			throw new RangeError(
				'Mathpix response too large (limit ' + limit + ' bytes).' + warning,
			);
		}
		chunks.push(value);
	}
	return Buffer.concat(chunks);
}
async function payload(r: Request) {
	if (r.upload) {
		const image = r.path === 'v3/text';
		const { file } = await resolveFileInput(r.upload, {
			maxBytes: image ? 4900000 : maxBytes,
			fallbackName: image ? 'image.png' : 'document.pdf',
		});
		const form = new FormData();
		form.set('file', file);
		form.set('options_json', JSON.stringify(r.body ?? {}));
		return form;
	}
	if (!r.body) return undefined;
	let body = r.body;
	if (r.markdown) {
		const { bytes } = await resolveFileInput(r.markdown, {
			maxBytes: 10000000,
		});
		const mmd = new TextDecoder('utf8', { fatal: true }).decode(bytes);
		body = { ...body, mmd };
	}
	const data = JSON.stringify(body);
	const limit =
		r.path === 'v3/strokes'
			? 512000
			: r.path === 'v3/converter'
				? 10000000
				: r.path.startsWith('v3/')
					? 5000000
					: 64000000;
	if (Buffer.byteLength(data) > limit)
		throw new Error('Mathpix request body exceeds ' + limit + ' bytes.');
	return data;
}
// Recognition formats and customer-defined batch names are open-ended JSON.
// Validate the envelope before serializing the full result as a Corsair file.
function archive(kind: NonNullable<Request['archive']>, value: unknown) {
	const obj = z.record(z.string(), z.json()).parse(value);
	if (kind === 'recognition') {
		if (
			![
				'request_id',
				'text',
				'latex_styled',
				'data',
				'html',
				'line_data',
				'word_data',
				'lines_json',
			].some((k) => obj[k] != null)
		)
			throw new Error();
	} else if (kind === 'batch') {
		const keys = z.array(z.string()).parse(obj.keys);
		const results = z.record(z.string(), z.json()).parse(obj.results);
		const processed = keys.filter((k) => Object.hasOwn(results, k)).length;
		return {
			total: keys.length,
			processed,
			complete: processed === keys.length,
			file: asFile(),
		};
	} else {
		const field = {
			history: 'ocr_results',
			pdfs: 'pdfs',
			usage: 'ocr_usage',
			jobs: 'jobs',
			files: 'files',
		}[kind];
		const entries = z.array(z.record(z.string(), z.json())).parse(obj[field]);
		if (kind === 'history' || kind === 'pdfs') {
			obj[field] = entries;
			for (const item of entries) {
				const args = item.request_args;
				if (args && typeof args === 'object' && !Array.isArray(args)) {
					for (const key of [
						'app_key',
						'app_token',
						'strokes_session_id',
						'callback_headers',
						'callback_url',
						'callback',
					])
						delete args[key];
				}
			}
		}
		return {
			count: entries.length,
			next_page_token: obj.next_page_token,
			file: asFile(),
		};
	}
	return {
		request_id: obj.request_id,
		confidence: obj.confidence,
		file: asFile(),
	};
	function asFile() {
		return toFileOutput(Buffer.from(JSON.stringify(obj)), 'application/json', {
			filename: kind + '.json',
			maxBytes,
		});
	}
}
// Transport handles several JSON envelopes and binary downloads. The operation validates the selected response.
export async function request(
	ctx: MathpixContext,
	r: Request,
	changing: boolean,
): Promise<unknown> {
	const auth = credentials.safeParse(JSON.parse(ctx.key));
	if (!auth.success) throw new Error('Invalid Mathpix credentials.');
	const { appId, appKey } = auth.data;
	const url = new URL(
		'https://' +
			(auth.data.region === 'eu' ? 'eu.' : '') +
			'api.mathpix.com/' +
			r.path,
	);
	for (const [key, val] of Object.entries(r.query ?? {})) {
		if (val === undefined) continue;
		for (const v of Array.isArray(val) ? val : [val])
			url.searchParams.append(
				key,
				typeof v === 'boolean' ? (v ? 'True' : 'False') : String(v),
			);
	}
	const method = r.method ?? 'GET';
	const keyOnly =
		r.path.startsWith('files/') ||
		['v3/app-tokens', 'v3/ocr-results', 'v3/pdf-results'].includes(r.path);
	const body = await payload(r);
	if (r.saveSecret) {
		try {
			// Check account encryption before changing the key for all consumers.
			if (!ctx.keys?.set_webhook_signature) throw new Error();
			await ctx.keys.get_webhook_signature();
		} catch {
			throw new Error('Configure a stored Mathpix account first.');
		}
	}
	const warning = changing ? hint : '';
	try {
		const res = await fetch(url.toString(), {
			method,
			headers: {
				app_key: appKey,
				...(keyOnly ? {} : { app_id: appId }),
				Accept:
					r.download === 'sse'
						? 'text/event-stream'
						: r.download
							? '*/*'
							: 'application/json',
				...(typeof body === 'string'
					? { 'Content-Type': 'application/json' }
					: {}),
				...(r.idempotency ? { 'Idempotency-Key': r.idempotency } : {}),
			},
			body,
			redirect: 'error',
			signal: AbortSignal.timeout(r.download || r.upload ? 300000 : 90000),
		});
		const bytes = await read(res, res.ok ? maxBytes : 1024 * 1024, warning);
		const type = res.headers.get('content-type')?.split(';')[0]?.toLowerCase();
		const retry = res.headers.get('retry-after');
		const delay =
			retry && /^\d+$/.test(retry)
				? Number(retry) * 1000
				: Date.parse(retry ?? '') - Date.now();
		const retryAfter = Number.isFinite(delay) ? Math.max(0, delay) : undefined;
		// A status reply or JSON error must never become a downloaded Office file.
		const json =
			type === 'application/json' ||
			!r.download ||
			!res.ok ||
			res.status === 202;
		const parsed = json ? tryJson(bytes) : undefined;
		const info = fault.safeParse(parsed).data;
		const code =
			info?.error_info?.id ??
			(r.path.startsWith('files/')
				? safeCode.safeParse(info?.error).data
				: undefined);
		let downloadError = '';
		if (r.download && (res.status === 202 || res.status === 404)) {
			const state = downloadState(
				r.path,
				r.download,
				res.status,
				code,
				info,
				downloadProgress.safeParse(parsed).data,
			);
			if (state === 'pending')
				return { status: 'pending', retryAfterMs: retryAfter };
			downloadError =
				state === 'failed'
					? ' Conversion failed.'
					: ' Result unavailable. It may have expired or been deleted.';
		}
		const failedJob = r.status && info?.status === 'error' && res.ok;
		if (
			!res.ok ||
			downloadError ||
			(!failedJob && (info?.error || info?.error_info))
		) {
			const quota =
				code === 'quota_exceeded' ||
				(
					info?.error_info?.limit_name ??
					info?.error_info?.detail?.limit_name ??
					''
				).includes('monthly');
			const ErrorType = quota ? QuotaError : ApiError;
			const status =
				code === 'http_unauthorized' || code === 'unauthorized'
					? 401
					: code === 'http_max_requests'
						? 429
						: res.status;
			const uncertain =
				status >= 500 ||
				status === 408 ||
				[
					'connection_closed',
					'sys_exception',
					'internal_error',
					'unavailable',
				].includes(code ?? '');
			throw new ErrorType(
				{ url: '/', method },
				{
					url: '/',
					status,
					ok: false,
					statusText: 'Request failed',
					body: undefined,
				},
				'Mathpix request failed (HTTP ' +
					res.status +
					(code ? ', ' + code : '') +
					').' +
					downloadError +
					(uncertain ? warning : ''),
				{ retryAfter },
			);
		}
		if (r.download) {
			if (
				!bytes.length ||
				(type === 'text/html' && r.download !== 'html') ||
				(type === 'application/json' && !r.download.endsWith('json'))
			)
				throw new Error();
			const ext = r.download;
			return toFileOutput(bytes, contentType(ext), {
				filename: 'mathpix.' + (ext === 'latex' ? 'tex' : ext),
				maxBytes,
			});
		}
		if (r.saveSecret) {
			const saved = z
				.object({
					signing_secret: token,
					previous_secret_expires_at: z.string().nullish(),
				})
				.parse(parsed);
			await ctx.keys.set_webhook_signature(saved.signing_secret);
			return {
				saved: true,
				previous_secret_expires_at: saved.previous_secret_expires_at,
			};
		}
		if (r.archive) return archive(r.archive, parsed);
		if (failedJob)
			return {
				...z.record(z.string(), z.json()).parse(parsed),
				error: code ?? 'processing_error',
				error_info: undefined,
			};
		return parsed;
	} catch (error) {
		if (error instanceof ApiError || error instanceof RangeError) throw error;
		throw new Error('No valid response from Mathpix.' + warning);
	}
}
// JSON.parse can return any JSON shape, including invalid provider replies.
function tryJson(bytes: Buffer): unknown {
	try {
		return JSON.parse(bytes.toString('utf8'));
	} catch {
		return undefined;
	}
}
