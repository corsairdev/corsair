import type { CorsairEndpoint } from 'corsair/core';
import { ApiError, FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { retryAfter, sendAuthorized } from '../client';
import type { SharetribeContext } from '../index';
import type { Route } from './routes';
import { sharetribeEndpointOutputSchemas as outputs } from './types';

// Sharetribe takes images up to 20 MB, and files up to 1 GB.
const MAX_IMAGE = 20 * 1024 * 1024;
const MAX_FILE = 25 * 1024 * 1024;
const imageInput = z.strictObject({
	file: FileInputSchema.describe(
		'A JPG, a PNG or a GIF that does not move, up to 20 MB.',
	),
});
const fileInput = z.strictObject({
	ownerId: z.uuid().describe('The user who will own the file.'),
	file: FileInputSchema.describe('Up to 25 MB.'),
});
const image = z.looseObject({
	data: z.looseObject({ id: z.string(), type: z.string() }),
});
const uploadUrl = z.object({
	data: z.object({
		attributes: z.object({
			url: z.url({ protocol: /^https$/ }),
			method: z.enum(['PUT', 'POST']),
			headers: z.record(z.string(), z.string()).nullish(),
		}),
	}),
});
export const fileSchemas = {
	'images.upload': { input: imageInput, output: image },
	'files.upload': {
		input: fileInput,
		output: outputs['files.list'].shape.data.element,
	},
};
const route = (path: string): Route => ({
	method: 'POST',
	path,
	query: [],
	riskLevel: 'write',
	description: '',
});
export const fileMeta = {
	'images.upload': {
		description:
			'Upload an image and get its ID for a listing or a profile. Sharetribe deletes it after an hour if nothing uses it.',
		riskLevel: 'write' as const,
	},
	'files.upload': {
		description:
			'Upload a file for a user and get its ID, to attach it to a listing or the user within an hour. Sharetribe checks it for malware first, so it can be used once files.list shows the state available.',
		riskLevel: 'write' as const,
	},
};
function check<T>(name: string, schema: z.ZodType<T>, args: object): T {
	const parsed = schema.safeParse(args);
	if (parsed.success) return parsed.data;
	throw new Error(
		'Invalid Sharetribe ' +
			name +
			' input at ' +
			(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
			'.',
	);
}

export const uploadImage: CorsairEndpoint<
	SharetribeContext,
	z.input<typeof imageInput>,
	z.output<typeof image>
> = async (ctx, args) => {
	const name = 'images.upload';
	const input = check(name, imageInput, args);
	const { file } = await resolveFileInput(input.file, {
		maxBytes: MAX_IMAGE,
		httpsOnly: true,
	});
	// A form can be read once, so a second try gets its own.
	const body = () => {
		const form = new FormData();
		form.append('image', file);
		return form;
	};
	const reply = image.safeParse(
		await sendAuthorized(
			ctx,
			name,
			{ body },
			route('/images/upload?expand=true'),
		),
	);
	if (reply.success) return reply.data;
	throw new Error(
		'Sharetribe accepted images.upload, but its reply was unexpected. Check the outcome before retrying.',
	);
};

export const uploadFile: CorsairEndpoint<
	SharetribeContext,
	z.input<typeof fileInput>,
	z.output<(typeof fileSchemas)['files.upload']['output']>
> = async (ctx, args) => {
	const name = 'files.upload';
	const input = check(name, fileInput, args);
	const { file } = await resolveFileInput(input.file, {
		maxBytes: MAX_FILE,
		httpsOnly: true,
	});
	const made = z.object({ data: fileSchemas[name].output }).safeParse(
		await sendAuthorized(
			ctx,
			name,
			{
				body: {
					ownerId: input.ownerId,
					name: file.name,
					mimeType: file.type.split(';')[0] || 'application/octet-stream',
					size: file.size,
				},
			},
			route('/files/create?expand=true'),
		),
	);
	if (!made.success)
		throw new Error(
			'Sharetribe accepted files.upload, but its reply was unexpected. Check the outcome before retrying.',
		);
	const { data } = made.data;
	const target = uploadUrl.safeParse(
		await sendAuthorized(
			ctx,
			name,
			{ body: { fileId: data.id } },
			route('/file_uploads/create?expand=true'),
		).catch((error) => {
			if (!(error instanceof ApiError)) return undefined;
			// The status decides what happens next, so it stays.
			throw new ApiError(
				error.request,
				{
					status: error.status,
					ok: false,
					statusText: 'Request failed',
					url: name,
					body: {},
				},
				error.message + ' File ' + data.id + ' was made, but is empty.',
				{ retryAfter: error.retryAfter },
			);
		}),
	);
	if (!target.success)
		throw new Error(
			'Sharetribe made file ' +
				data.id +
				' but gave no address to upload it to.',
		);
	const { url, method, headers } = target.data.data.attributes;
	// The address is signed for this one file. Our token does not go there.
	const stored = await fetch(url, {
		method,
		headers: headers ?? {},
		body: file,
		redirect: 'manual',
		signal: AbortSignal.timeout(60_000),
	}).catch(() => undefined);
	if (!stored?.ok) {
		const text =
			'Sharetribe made file ' +
			data.id +
			' but did not get its content. Upload it again. Sharetribe removes the empty one itself.';
		if (!stored) throw new Error(text);
		// The status and the wait stay, without the signed address. Our own sign-in
		// has nothing to do with a 401 here.
		const status = stored.status === 401 ? 403 : stored.status;
		throw new ApiError(
			{ method: 'PUT', url: name },
			{ status, ok: false, statusText: 'Request failed', url: name, body: {} },
			text + ' The storage answered ' + stored.status + '.',
			{ retryAfter: retryAfter(stored.headers) },
		);
	}
	return data;
};
