import { createHash } from 'node:crypto';
import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { FourthwallContext } from '../index';
import type { Route } from './routes';

const MB = 1024 * 1024;
const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const schemas = {
	digital: z.strictObject({ productId: id, file: FileInputSchema }),
	image: z.strictObject({ file: FileInputSchema }),
	thanks: z.strictObject({ contributionId: id, file: FileInputSchema }),
};
const slot = z.object({ uploadUrl: z.string(), fileUrl: z.string() });
const digitalOutput = z.looseObject({
	fileUrl: z.string(),
	fileName: z.string(),
});
const mediaOutput = z.looseObject({ id, uri: z.string() });
const postImageOutput = z.object({ id });
// A thank-you has more fields, which the vendor lists on thankYous.get.
const thanksOutput = z.looseObject({ id: id.nullish() });

export const fileSchemas = {
	'products.addDigitalFile': {
		input: schemas.digital,
		output: digitalOutput,
	},
	'media.uploadImage': { input: schemas.image, output: mediaOutput },
	'posts.uploadImage': { input: schemas.image, output: postImageOutput },
	'thankYous.send': { input: schemas.thanks, output: thanksOutput },
};
export const fileMeta = {
	'products.addDigitalFile': {
		description:
			'Add a file of up to 25 MB to a digital product. Buyers can download it, and a downloaded file cannot be taken back.',
		riskLevel: 'destructive' as const,
	},
	'media.uploadImage': {
		description:
			'Add a PNG or JPEG of up to 25 MB to the media library. Use its id as artwork in customizations.create and products.create, or its uri as the url in products.addImages. Fourthwall allows 20 of these a minute.',
		riskLevel: 'write' as const,
	},
	'posts.uploadImage': {
		description:
			'Upload an image of up to 15 MB for a membership post, tier or series. Pass the id as imageResourceId or in imageResources.',
		riskLevel: 'write' as const,
	},
	'thankYous.send': {
		description:
			'Send a video or image of up to 25 MB to a supporter as a thank-you for an order, donation or membership. thankYous.listContributions returns the ID.',
		riskLevel: 'destructive' as const,
	},
};
type Name = keyof typeof fileSchemas;
type File_<K extends Name> = CorsairEndpoint<
	FourthwallContext,
	z.input<(typeof fileSchemas)[K]['input']>,
	z.output<(typeof fileSchemas)[K]['output']>
>;

const api = '/open-api/v1.0/';
const route = (
	method: Route['method'],
	path: string,
	riskLevel: Route['riskLevel'] = 'write',
): Route => ({ method, path, query: [], riskLevel, description: 'File step.' });

function parse<T>(
	schema: z.ZodType<T>,
	// Whatever the caller or the vendor sent. The schema decides.
	value: Unchecked,
	message: string,
): T {
	const result = schema.safeParse(value);
	if (result.success) return result.data;
	const at = result.error.issues[0]?.path.map(String).join('.') || 'request';
	throw new Error(message.replace('{at}', at));
}
const badInput = (name: Name) =>
	'Invalid Fourthwall ' + name + ' input at {at}.';
const badReply = (name: Name) =>
	'Fourthwall accepted ' +
	name +
	', but its reply was unexpected at {at}. Check the outcome before retrying.';

// The upload link points at Google Cloud Storage. It is signed already, so the
// shop's credential never goes there, and no other address is accepted.
async function store(
	link: string,
	bytes: Uint8Array,
	headers: Record<string, string>,
) {
	const failed = new Error(
		'The file did not reach Fourthwall storage. Nothing was added, so you can try again.',
	);
	let url: URL | undefined;
	try {
		url = new URL(link);
	} catch {}
	if (
		url?.origin !== 'https://storage.googleapis.com' ||
		url.username ||
		url.password
	)
		throw failed;
	const response = await fetch(url, {
		method: 'PUT',
		headers,
		// Downloaded bytes never sit in shared memory, which is all Blob refuses.
		body: new Blob([bytes as Uint8Array<ArrayBuffer>]),
		redirect: 'manual',
		signal: AbortSignal.timeout(120_000),
	}).catch(() => undefined);
	await response?.body?.cancel().catch(() => {});
	if (!response?.ok) throw failed;
}
const signedHeaders = (contentType: string, size: number) => ({
	'Content-Type': contentType,
	'x-goog-content-length-range': '0,' + size,
});

/** Width and height from the header of a PNG or JPEG. */
export function imageSize(bytes: Uint8Array) {
	const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
	if (bytes.length > 24 && view.getUint32(0) === 0x89504e47)
		return { width: view.getUint32(16), height: view.getUint32(20) };
	if (bytes.length > 4 && view.getUint16(0) === 0xffd8) {
		let at = 2;
		while (at + 9 < bytes.length && bytes[at] === 0xff) {
			const marker = bytes[at + 1]!;
			// Start of frame. C4, C8 and CC are tables, not frames.
			if (
				marker >= 0xc0 &&
				marker <= 0xcf &&
				![0xc4, 0xc8, 0xcc].includes(marker)
			)
				return {
					width: view.getUint16(at + 7),
					height: view.getUint16(at + 5),
				};
			at += 2 + view.getUint16(at + 2);
		}
	}
	throw new Error('This file is not a PNG or JPEG image.');
}

export const addDigitalFile: File_<'products.addDigitalFile'> = async (
	ctx,
	args,
) => {
	const name = 'products.addDigitalFile';
	const input = parse(schemas.digital, args, badInput(name));
	const { bytes, filename, contentType } = await resolveFileInput(input.file, {
		httpsOnly: true,
		maxBytes: 25 * MB,
	});
	const path = api + 'products/{productId}/digital-files';
	const { productId } = input;
	const call = (step: Route, body: object) =>
		withRenewal(ctx, 'write', (key) =>
			send(key, name, { productId, body }, step),
		);
	const target = parse(
		slot,
		await call(route('POST', path + '/upload-url'), {
			fileName: filename,
			contentType,
			size: bytes.byteLength,
		}),
		badReply(name),
	);
	await store(
		target.uploadUrl,
		bytes,
		signedHeaders(contentType, bytes.byteLength),
	);
	const { fileUrl } = target;
	parse(
		z.looseObject({}),
		await call(route('POST', path), { fileUrl, fileName: filename }),
		badReply(name),
	);
	return { fileUrl, fileName: filename };
};

export const uploadMedia: File_<'media.uploadImage'> = async (ctx, args) => {
	const name = 'media.uploadImage';
	const input = parse(schemas.image, args, badInput(name));
	const { bytes, filename, contentType } = await resolveFileInput(input.file, {
		httpsOnly: true,
		maxBytes: 25 * MB,
	});
	const size = imageSize(bytes);
	const call = (path: string, body: object) =>
		withRenewal(ctx, 'write', (key) =>
			send(key, name, { body }, route('POST', api + path)),
		);
	const target = parse(
		slot,
		await call('media/upload-url', {
			fileName: filename,
			contentType,
			size: bytes.byteLength,
		}),
		badReply(name),
	);
	await store(
		target.uploadUrl,
		bytes,
		signedHeaders(contentType, bytes.byteLength),
	);
	return parse(
		mediaOutput,
		await call('media/images', { fileUrl: target.fileUrl, ...size }),
		badReply(name),
	);
};

const reserved = z.object({
	resourceId: id,
	uploadData: z.object({
		url: z.string(),
		signedId: z.string(),
		headers: z.record(z.string(), z.string()),
	}),
});
export const uploadPostImage: File_<'posts.uploadImage'> = async (
	ctx,
	args,
) => {
	const name = 'posts.uploadImage';
	const input = parse(schemas.image, args, badInput(name));
	const { bytes } = await resolveFileInput(input.file, {
		httpsOnly: true,
		maxBytes: 15 * MB,
	});
	imageSize(bytes);
	const path = '/open-api/v1.1/memberships/images';
	const target = parse(
		reserved,
		await withRenewal(ctx, 'write', (key) =>
			send(
				key,
				name,
				{
					body: {
						byteSize: bytes.byteLength,
						checksum: createHash('md5').update(bytes).digest('base64'),
					},
				},
				route('POST', path),
			),
		),
		badReply(name),
	);
	await store(target.uploadData.url, bytes, target.uploadData.headers);
	await withRenewal(ctx, 'write', (key) =>
		send(
			key,
			name,
			{ id: target.resourceId, body: { signedId: target.uploadData.signedId } },
			route('PATCH', path + '/{id}/confirm'),
		),
	);
	return { id: target.resourceId };
};

export const sendThankYou: File_<'thankYous.send'> = async (ctx, args) => {
	const name = 'thankYous.send';
	const input = parse(schemas.thanks, args, badInput(name));
	const { file } = await resolveFileInput(input.file, {
		httpsOnly: true,
		maxBytes: 25 * MB,
	});
	const raw = await withRenewal(ctx, 'destructive', (key) => {
		const body = new FormData();
		body.append('file', file);
		return send(
			key,
			name,
			{ id: input.contributionId, body },
			route('POST', api + 'thank-you-contributions/{id}', 'destructive'),
		);
	});
	return parse(thanksOutput, raw, badReply(name));
};
