import { createHash } from 'node:crypto';
import {
	ApiError,
	FileInputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { authorize } from './authorize';
import { errorCode } from './authorize';

const limit = 25 * 1024 * 1024;
async function send(
	url: string,
	token: string,
	upload?: { bytes: Uint8Array; headers: Record<string, string> },
	headOnly = false,
	accept = '*/*',
	range?: string,
) {
	const method = headOnly ? 'HEAD' : upload ? 'POST' : 'GET';
	let response: Response;
	try {
		response = await fetch(url, {
			method,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(120000),
			headers: {
				Authorization: token,
				Accept: upload ? 'application/json' : accept,
				...upload?.headers,
				...(range ? { Range: range } : {}),
			},
			body: upload ? new Uint8Array(upload.bytes) : undefined,
		});
	} catch {
		throw new Error(
			'B2 transfer interrupted. Check the outcome before retrying.',
		);
	}
	if (!response.ok) {
		const code = await errorCode(response);
		const retry = response.headers.get('Retry-After');
		throw new ApiError(
			{ method, url: 'B2 transfer' },
			{
				url: 'B2 transfer',
				status: response.status,
				statusText: 'Transfer rejected',
				ok: false,
				body: undefined,
			},
			'B2 transfer failed (' +
				response.status +
				')' +
				code +
				(upload && response.status >= 500
					? '. Check the outcome before retrying with a fresh upload URL.'
					: ''),
			{
				retryAfter:
					retry && /^\d+$/.test(retry) ? Number(retry) * 1000 : undefined,
			},
		);
	}
	return response;
}
const ticket = z.object({
	uploadUrl: z.string().url(),
	authorizationToken: z.string().regex(/^[!-~]+$/),
});
export async function transfer(
	session: Awaited<ReturnType<typeof authorize>>,
	id: string,
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>,
) {
	if (id === 'files.download' || id === 'files.downloadByName') {
		if (!session.downloadUrl) throw new Error('Missing B2 download URL');
		const target =
			id === 'files.download'
				? '/b2api/v4/b2_download_file_by_id?fileId=' +
					encodeURIComponent(String(args.fileId))
				: '/file/' +
					encodeURIComponent(String(args.bucketName)) +
					'/' +
					String(args.fileName).split('/').map(encodeURIComponent).join('/');
		const head = await send(
			session.downloadUrl + target,
			session.token,
			undefined,
			true,
		);
		const size = head.headers.get('content-length');
		await head.body?.cancel();
		if (!size || !/^\d+$/.test(size))
			throw new Error('Unable to verify B2 download size');
		const range = typeof args.range === 'string' ? args.range : undefined;
		if (!range && Number(size) > limit)
			throw new RangeError(
				'B2 download exceeds 25 MiB. Supply an inclusive byte range.',
			);
		const response = await send(
			session.downloadUrl + target,
			session.token,
			undefined,
			false,
			'*/*',
			range,
		);
		if (range && response.status !== 206) {
			await response.body?.cancel();
			throw new Error('B2 did not honor the requested byte range');
		}
		let filename = String(args.fileName ?? args.fileId);
		const encoded =
			response.headers.get('X-Bz-File-Name') ??
			head.headers.get('X-Bz-File-Name');
		if (encoded)
			try {
				filename = decodeURIComponent(encoded);
			} catch {
				filename = encoded;
			}
		filename = filename.split('/').at(-1) || 'download';
		if (Number(response.headers.get('content-length')) > limit) {
			await response.body?.cancel().catch(() => undefined);
			throw new RangeError('B2 download exceeds 25 MiB');
		}
		const reader = response.body?.getReader();
		if (!reader) throw new Error('Missing B2 file');
		const chunks: Uint8Array[] = [];
		let total = 0;
		try {
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				total += value.length;
				if (total > limit) {
					await reader.cancel();
					throw new Error('B2 download exceeds 25 MiB');
				}
				chunks.push(value);
			}
		} finally {
			reader.releaseLock();
		}
		const file = toFileOutput(
			Buffer.concat(chunks),
			response.headers.get('Content-Type'),
			{ filename, includeContent: true, maxBytes: limit },
		);
		const match = /^bytes \d+-\d+\/(\d+)$/i.exec(
			response.headers.get('Content-Range') ?? '',
		);
		const totalSize = Number(match?.[1]);
		return Number.isSafeInteger(totalSize) ? { ...file, totalSize } : file;
	}
	const part = id === 'files.uploadPart';
	const file = await resolveFileInput(FileInputSchema.parse(args.file), {
		maxBytes: limit,
	});
	const route = part ? 'upload_part' : 'upload';
	const query = part
		? 'fileId=' + encodeURIComponent(String(args.fileId))
		: 'bucketId=' + encodeURIComponent(String(args.bucketId));
	const auth = await send(
		session.apiUrl + '/b2api/v4/b2_get_' + route + '_url?' + query,
		session.token,
		undefined,
		false,
		'application/json',
	);
	const result = ticket.safeParse(await auth.json().catch(() => undefined));
	if (!result.success) throw new Error('Invalid B2 upload authorization');
	const url = new URL(result.data.uploadUrl);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		url.hash ||
		!/^pod-[a-z0-9-]+\.backblaze(?:b2)?\.com$/.test(url.hostname) ||
		!url.pathname.startsWith('/b2api/v4/b2_upload_' + (part ? 'part' : 'file'))
	)
		throw new Error('Invalid B2 upload URL');
	const headers: Record<string, string> = {
		'X-Bz-Content-Sha1': createHash('sha1').update(file.bytes).digest('hex'),
		'Content-Length': String(file.bytes.length),
	};
	if (part) headers['X-Bz-Part-Number'] = String(args.partNumber);
	else {
		headers['X-Bz-File-Name'] = encodeURIComponent(String(args.fileName));
		headers['Content-Type'] = file.contentType;
	}
	const reply = await send(url.href, result.data.authorizationToken, {
		bytes: file.bytes,
		headers,
	});
	return reply.json().catch(() => undefined);
}
