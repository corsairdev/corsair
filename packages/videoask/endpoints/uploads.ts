import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { VideoaskContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import { videoaskEndpointOutputSchemas as outputs } from './types';

const MB = 1024 * 1024;
const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const organization_id = id.optional();
const answers = {
	allowed_answer_media_types: z
		.array(z.enum(['video', 'audio', 'text']))
		.optional(),
	poll_options: z.array(z.string()).optional(),
	allow_multiple_selection: z.boolean().optional(),
	title: z.string().optional(),
};
const image = z.object({ image_id: id });
// Taken from the vendor's upload reply. The storage service checks the fields.
const form = z.object({
	url: z.string(),
	fields: z.record(z.string(), z.string()),
});

export const uploadSchemas = {
	'questions.createFromFile': {
		input: z.strictObject({
			form_id: id,
			file: FileInputSchema,
			...answers,
			organization_id,
		}),
		output: outputs['questions.create'],
	},
	'questions.replaceMedia': {
		input: z.strictObject({
			question_id: id,
			file: FileInputSchema,
			organization_id,
		}),
		output: outputs['questions.update'],
	},
	'brands.uploadImage': {
		input: z.strictObject({ file: FileInputSchema, organization_id }),
		output: image,
	},
};
type Uploads = typeof uploadSchemas;
type UploadId = keyof Uploads;
type Upload<K extends UploadId> = CorsairEndpoint<
	VideoaskContext,
	z.input<Uploads[K]['input']>,
	z.output<Uploads[K]['output']>
>;
export const uploadMeta = {
	'questions.createFromFile': {
		description:
			'Add a step to a videoask from a video, audio or image file, up to 25 MB. Give answer types for an open question, or poll_options for a poll.',
		riskLevel: 'write',
	},
	'questions.replaceMedia': {
		description:
			'Replace the video, audio or image of a step with a file, up to 25 MB. The old one is no longer shown and respondents see the new one.',
		riskLevel: 'destructive',
	},
	'brands.uploadImage': {
		description:
			'Upload a PNG or JPEG logo or favicon, up to 5 MB. Pass the image_id to brands.create or brands.update.',
		riskLevel: 'write',
	},
} as const;

function read<K extends UploadId>(
	name: K,
	// Whatever the caller passed. The schema decides.
	args: Unchecked,
): z.output<Uploads[K]['input']> {
	const input = uploadSchemas[name].input.safeParse(args);
	if (!input.success)
		throw new Error(
			'Invalid VideoAsk ' +
				name +
				' input at ' +
				(input.error.issues[0]?.path.join('.') || 'request') +
				'.',
		);
	// The schema chosen by this name checked the value. Indexing by it widened the type.
	return input.data as z.output<Uploads[K]['input']>;
}

function mediaType(contentType: string) {
	const kind = contentType.split('/')[0]?.toLowerCase();
	if (kind === 'video' || kind === 'audio' || kind === 'image') return kind;
	throw new Error(
		'VideoAsk takes a video, audio or image file. Set contentType if the link does not state one.',
	);
}

// VideoAsk hands out a signed form for its own storage bucket. The account's
// token is never sent there, and no other address is accepted.
async function store(target: z.infer<typeof form>, file: File, made: string) {
	let url: URL | undefined;
	try {
		url = new URL(target.url);
	} catch {}
	const failed = 'The file did not reach VideoAsk storage. ' + made;
	if (
		url?.protocol !== 'https:' ||
		url.port ||
		url.username ||
		!/^videoask-uploads-[a-z]+\.s3(?:-accelerate)?(?:\.[a-z0-9-]+)?\.amazonaws\.com$/.test(
			url.hostname,
		)
	)
		throw new Error(failed);
	const body = new FormData();
	for (const [name, value] of Object.entries(target.fields))
		body.append(name, value);
	body.append('file', file);
	let ok = false;
	try {
		const response = await fetch(url, {
			method: 'POST',
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(120_000),
		});
		ok = response.ok;
		await response.body?.cancel();
	} catch {}
	if (!ok) throw new Error(failed);
}

const badReply = (name: string) =>
	new Error(
		'VideoAsk accepted ' +
			name +
			', but its reply was unexpected. Check the outcome before retrying.',
	);

function uploadForm(raw: Unchecked) {
	const media =
		raw && typeof raw === 'object' && 'media_upload' in raw
			? raw.media_upload
			: undefined;
	return form.safeParse(
		media && typeof media === 'object' && 'presigned_post_params' in media
			? media.presigned_post_params
			: undefined,
	);
}

export const createFromFile: Upload<'questions.createFromFile'> = async (
	ctx,
	args,
) => {
	const name = 'questions.createFromFile';
	const { file, organization_id, ...fields } = read(name, args);
	const { file: blob, contentType } = await resolveFileInput(file, {
		httpsOnly: true,
		maxBytes: 25 * MB,
	});
	const body = {
		...fields,
		media_type: mediaType(contentType),
		media_mime_type: contentType,
	};
	const raw = await withRenewal(ctx, 'write', (key) =>
		send(
			key,
			name,
			{ organization_id, body },
			routes['questions.create'],
			true,
		),
	);
	const question = outputs['questions.create'].safeParse(raw);
	const target = uploadForm(raw);
	if (!question.success) throw badReply(name);
	const { question_id } = question.data;
	const unfinished =
		'Step ' +
		question_id +
		' exists without its media. Send the file again with questions.replaceMedia, not with another questions.createFromFile.';
	if (!target.success) throw new Error(unfinished);
	await store(target.data, blob, unfinished);
	const { media_upload: _, ...result } = question.data;
	// Only the upload form is taken out, and the type marks it optional.
	return result as typeof question.data;
};

export const replaceMedia: Upload<'questions.replaceMedia'> = async (
	ctx,
	args,
) => {
	const name = 'questions.replaceMedia';
	const { file, organization_id, question_id } = read(name, args);
	const { file: blob, contentType } = await resolveFileInput(file, {
		httpsOnly: true,
		maxBytes: 25 * MB,
	});
	const body = {
		media_type: mediaType(contentType),
		media_mime_type: contentType,
	};
	const raw = await withRenewal(ctx, 'destructive', (key) =>
		send(
			key,
			name,
			{ question_id, organization_id, body },
			routes['questions.update'],
			true,
		),
	);
	const question = outputs['questions.update'].safeParse(raw);
	const target = uploadForm(raw);
	if (!question.success || !target.success) throw badReply(name);
	await store(target.data, blob, 'Try questions.replaceMedia again.');
	const { media_upload: _, ...result } = question.data;
	// Only the upload form is taken out, and the type marks it optional.
	return result as typeof question.data;
};

const imageRoute: Route = {
	method: 'POST',
	path: '/images',
	query: [],
	headers: { 'organization-id': 'organization_id' },
	riskLevel: 'write',
	description: 'Reserve an image upload.',
};
export const uploadImage: Upload<'brands.uploadImage'> = async (ctx, args) => {
	const name = 'brands.uploadImage';
	const { file, organization_id } = read(name, args);
	const { file: blob, contentType } = await resolveFileInput(file, {
		httpsOnly: true,
		maxBytes: 5 * MB,
	});
	if (!/^image\/(?:png|jpeg|x-icon|vnd\.microsoft\.icon)$/i.test(contentType))
		throw new Error('A brand logo or favicon must be a PNG, JPEG or ICO file.');
	const raw = await withRenewal(ctx, 'write', (key) =>
		send(
			key,
			name,
			{ organization_id, body: { extension: contentType } },
			imageRoute,
		),
	);
	const made = image.safeParse(raw);
	const target = form.safeParse(
		raw && typeof raw === 'object' && 'presigned_post_params' in raw
			? raw.presigned_post_params
			: undefined,
	);
	if (!made.success || !target.success) throw badReply(name);
	await store(target.data, blob, 'Try brands.uploadImage again.');
	return { image_id: made.data.image_id };
};
