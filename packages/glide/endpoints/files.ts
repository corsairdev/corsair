import type { CorsairEndpoint } from 'corsair/core';
import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { retryAfter, send } from '../client';
import type { GlideContext } from '../index';
import type { Route } from './routes';

const MAX_FILE = 25 * 1024 * 1024;
const failed = (status: number, text: string, wait?: number) =>
	new ApiError(
		{ method: 'POST', url: 'files.upload' },
		{
			status,
			ok: false,
			statusText: 'Request failed',
			url: 'files.upload',
			body: {},
		},
		text,
		{ retryAfter: wait },
	);
const id = z.string().regex(/^[\w-]{1,200}$/);
const input = z.strictObject({
	appID: id.describe(
		'The app the file is for. It is in the address of the app editor.',
	),
	file: FileInputSchema.describe('Up to 25 MB.'),
});
const session = z.object({
	data: z.object({
		uploadID: id,
		uploadLocation: z.url({ protocol: /^https$/ }),
	}),
});
const output = z.looseObject({ data: z.looseObject({ url: z.string() }) });
export const fileSchemas = { 'files.upload': { input, output } };
export const fileMeta = {
	'files.upload': {
		description:
			'Upload a file or an image to a Glide app and get its address. Anyone with the address can open the file. Save it in a row: Glide deletes files that no table uses within 30 days.',
		// The file is public from then on.
		riskLevel: 'destructive' as const,
	},
};
const route = (path: string): Route => ({
	method: 'POST',
	path,
	query: [],
	riskLevel: 'destructive',
	description: '',
});

export const uploadFile: CorsairEndpoint<
	GlideContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const name = 'files.upload';
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Glide files.upload input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { appID } = parsed.data;
	const { file } = await resolveFileInput(parsed.data.file, {
		maxBytes: MAX_FILE,
		httpsOnly: true,
	});
	const contentType = file.type || 'application/octet-stream';
	const started = session.safeParse(
		await send(
			ctx.key,
			name,
			{ appID, body: { contentType, fileName: file.name } },
			route('/apps/{appID}/uploads'),
		),
	);
	if (!started.success)
		throw new Error('Glide gave no address to upload the file to.');
	const { uploadID, uploadLocation } = started.data.data;
	// The address is signed for this one file. Our token does not go there.
	const stored = await fetch(uploadLocation, {
		method: 'PUT',
		headers: { 'Content-Type': contentType },
		body: file,
		redirect: 'manual',
		signal: AbortSignal.timeout(60_000),
	}).catch(() => undefined);
	if (!stored?.ok) {
		const text = 'Glide did not get the content of the file. Upload it again.';
		if (!stored) throw new Error(text);
		// The status and the wait stay, without the signed address. Our own sign-in
		// has nothing to do with a 401 here.
		throw failed(
			stored.status === 401 ? 403 : stored.status,
			text,
			retryAfter(stored.headers),
		);
	}
	const lost =
		'Glide may have published the file, but gave no address for it (upload ' +
		uploadID +
		'). Check the outcome before retrying. Glide deletes a file that no table uses within 30 days.';
	const done = output.safeParse(
		await send(
			ctx.key,
			name,
			{ appID, uploadID },
			route('/apps/{appID}/uploads/{uploadID}/complete'),
		).catch((error) => {
			// A refusal says enough. After anything else the file may be public.
			if (!(error instanceof ApiError)) return undefined;
			if (error.status < 500 && error.status !== 408) throw error;
			throw failed(error.status, lost, error.retryAfter);
		}),
	);
	if (done.success) return done.data;
	throw new Error(lost);
};
