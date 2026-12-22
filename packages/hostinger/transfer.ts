import type { ResolvedFile } from 'corsair/http';
import { FileInputSchema, resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';

const maxBytes = 32 * 1024 * 1024;
// Inputs may be file IDs, links or inline data. FileInputSchema validates the caller's value.
export async function prepareUpload(value: unknown, max = maxBytes) {
	try {
		return await resolveFileInput(FileInputSchema.parse(value), {
			maxBytes: max,
		});
	} catch {
		throw new Error(
			'Could not load file. Check its location and size limit of ' +
				Math.floor(max / 1024 / 1024) +
				' MiB.',
		);
	}
}
export function output(
	bytes: Uint8Array,
	contentType: string,
	filename: string,
) {
	return toFileOutput(bytes, contentType, {
		includeContent: true,
		filename,
		maxBytes,
	});
}
export async function download(url: string, name: string) {
	if (!url.startsWith('https://'))
		throw new Error('Expected a secure file link');
	const f = await prepareUpload({ url, filename: name });
	return output(f.bytes, f.contentType, name);
}
const token = z.string().regex(/^[!-~]+$/);
const tus = z.object({
	url: z.string().url(),
	auth_key: token,
	rest_auth_key: token,
});
const signedForm = z.object({
	upload_url: z.string().url(),
	fields: z.record(z.string(), z.string()),
	object_name: z.string(),
	max_bytes: z.number().positive(),
});
async function send(url: URL, init: RequestInit) {
	try {
		const result = await fetch(url.href, {
			...init,
			redirect: 'manual',
			credentials: 'omit',
			signal: AbortSignal.timeout(120000),
		});
		await result.body?.cancel().catch(() => undefined);
		if (!result.ok) throw new Error();
		return result;
	} catch {
		throw new Error(
			'File transfer failed. Check the destination before retrying.',
		);
	}
}
// The untrusted upload grant must pass the TUS schema before any credentials are used.
export async function uploadSite(
	data: unknown,
	file: ResolvedFile,
	path: string,
) {
	const grant = tus.safeParse(data);
	if (!grant.success) throw new Error('Invalid file grant');
	const url = new URL(grant.data.url);
	if (
		url.protocol !== 'https:' ||
		url.username ||
		url.password ||
		url.port ||
		url.search ||
		url.hash ||
		!/^srv\d+-files\.hstgr\.io$/.test(url.hostname)
	)
		throw new Error('Invalid upload host');
	const parts = path.split('/');
	if (
		parts.some(
			(v) => !v || v === '.' || v === '..' || /[\\\u0000-\u001f]/.test(v),
		)
	)
		throw new Error('Invalid website file path');
	url.pathname =
		url.pathname.replace(/\/$/, '') +
		'/' +
		parts.map(encodeURIComponent).join('/');
	url.searchParams.set('override', 'true');
	const headers = {
		'X-Auth': grant.data.auth_key,
		'X-Auth-Rest': grant.data.rest_auth_key,
		'Tus-Resumable': '1.0.0',
		'Upload-Offset': '0',
	};
	const start = await send(url, {
		method: 'POST',
		headers: { ...headers, 'Upload-Length': String(file.bytes.length) },
	});
	if (start.status !== 201)
		throw new Error('Unexpected file initialization status');
	const done = await send(url, {
		method: 'PATCH',
		headers: { ...headers, 'Content-Type': 'application/offset+octet-stream' },
		body: new Uint8Array(file.bytes),
	});
	if (
		done.status !== 204 ||
		done.headers.get('Upload-Offset') !== String(file.bytes.length)
	)
		throw new Error('Check the uploaded file before retrying');
	return { path, byteLength: file.bytes.length };
}
// Validate the provider's untyped form grant before uploading the product image.
export async function uploadProduct(data: unknown, file: ResolvedFile) {
	const grant = signedForm.safeParse(data);
	if (!grant.success) throw new Error('Invalid image grant');
	const url = new URL(grant.data.upload_url);
	if (
		url.origin !== 'https://storage.googleapis.com' ||
		url.username ||
		url.password ||
		url.hash ||
		!url.pathname.startsWith('/ecommerce-quarantine-')
	)
		throw new Error('Invalid image host');
	if (file.bytes.length > grant.data.max_bytes)
		throw new RangeError('Image exceeds the provider limit');
	const form = new FormData();
	for (const [key, value] of Object.entries(grant.data.fields))
		form.append(key, value);
	form.append(
		'file',
		new Blob([new Uint8Array(file.bytes)], { type: file.contentType }),
		file.filename,
	);
	await send(url, { method: 'POST', body: form });
	return { object_name: grant.data.object_name };
}
