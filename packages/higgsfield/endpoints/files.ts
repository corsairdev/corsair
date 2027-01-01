import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import {
	HiggsfieldError,
	makeHiggsfieldRequest,
	putToPresignedUrl,
} from '../client';
import type { HiggsfieldEndpoints } from '../index';
import { ownKeyOnly } from '../managed';
import type { FilesCreateUploadUrlResponse, FilesUploadInput } from './types';
import {
	HiggsfieldEndpointInputSchemas,
	HiggsfieldEndpointOutputSchemas,
	UploadContentTypeSchema,
} from './types';

const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
const UPLOADING = 'uploading a file (pass its link to the model instead)';

/**
 * Decodes standard or URL-safe base64, padded or not, after checking the
 * decoded size. Node's decoder silently drops an incomplete last group
 * (`YWJjA` decodes to `abc`), so a length that leaves one spare character, or
 * padding that does not complete the last group, is refused.
 */
function decodeBase64(content: string): Buffer {
	const data = content
		.replace(/^data:[^,]*;base64,/, '')
		.replace(/\s+/g, '')
		.replace(/-/g, '+')
		.replace(/_/g, '/');
	const unpadded = data.replace(/={1,2}$/, '');
	const padded = data.length !== unpadded.length;
	if (
		!/^[A-Za-z0-9+/]*$/.test(unpadded) ||
		unpadded.length % 4 === 1 ||
		(padded && data.length % 4 !== 0)
	) {
		throw new HiggsfieldError(
			'contentBase64 is not valid base64.',
			'invalid_input',
		);
	}
	const size = Math.floor((unpadded.length * 3) / 4);
	if (size === 0) {
		throw new HiggsfieldError(
			'contentBase64 decodes to an empty file.',
			'invalid_input',
		);
	}
	if (size > MAX_UPLOAD_BYTES) {
		throw new HiggsfieldError(
			`The file is ${size} bytes; files.upload takes up to ${MAX_UPLOAD_BYTES}.`,
			'invalid_input',
		);
	}
	return Buffer.from(unpadded, 'base64');
}

async function createUploadUrlFor(
	apiKey: string,
	contentType: string,
): Promise<FilesCreateUploadUrlResponse> {
	return HiggsfieldEndpointOutputSchemas.filesCreateUploadUrl.parse(
		await makeHiggsfieldRequest(apiKey, '/files/generate-upload-url', {
			method: 'POST',
			body: { content_type: contentType },
		}),
	);
}

export const createUploadUrl: HiggsfieldEndpoints['filesCreateUploadUrl'] =
	async (ctx, rawInput) => {
		const input =
			HiggsfieldEndpointInputSchemas.filesCreateUploadUrl.parse(rawInput);
		ownKeyOnly(ctx, UPLOADING);
		const response = await createUploadUrlFor(ctx.key, input.contentType);
		await logEventFromContext(
			ctx,
			'higgsfield.files.createUploadUrl',
			{ contentType: input.contentType },
			'completed',
		);
		return response;
	};

const invalid = (message: string) =>
	new HiggsfieldError(message, 'invalid_input');

// Servers and file names spell these types differently from Higgsfield's list.
const TYPE_ALIASES: Record<string, string> = {
	'audio/wave': 'audio/wav',
	'audio/vnd.wave': 'audio/wav',
	'audio/m4a': 'audio/x-m4a',
	'audio/x-mp3': 'audio/mp3',
};

/** The bytes to send and their type, one Higgsfield takes. */
async function contentOf(input: FilesUploadInput) {
	if (input.file !== undefined && input.contentBase64 !== undefined) {
		throw invalid('Give file or contentBase64, not both.');
	}
	if (input.file !== undefined) {
		const got = await resolveFileInput(input.file, {
			maxBytes: MAX_UPLOAD_BYTES,
		});
		if (got.bytes.byteLength === 0) {
			throw invalid('The file is empty. Nothing was uploaded.');
		}
		const stated = (got.contentType.split(';')[0] ?? '').trim().toLowerCase();
		const type = UploadContentTypeSchema.safeParse(
			input.contentType ?? TYPE_ALIASES[stated] ?? stated,
		);
		if (!type.success) {
			throw invalid(
				`Higgsfield doesn't take ${stated} files. It takes ${UploadContentTypeSchema.options.join(', ')}. If the file is one of these, pass contentType.`,
			);
		}
		return { bytes: got.bytes, contentType: type.data };
	}
	if (input.contentBase64 === undefined) {
		throw invalid(
			'Give the file: a link or fileId as file, or contentBase64 with contentType.',
		);
	}
	if (!input.contentType) throw invalid('contentBase64 needs contentType.');
	return {
		bytes: decodeBase64(input.contentBase64),
		contentType: input.contentType,
	};
}

export const upload: HiggsfieldEndpoints['filesUpload'] = async (
	ctx,
	rawInput,
) => {
	const input = HiggsfieldEndpointInputSchemas.filesUpload.parse(rawInput);
	ownKeyOnly(ctx, UPLOADING);
	const { bytes, contentType } = await contentOf(input);

	const created = await createUploadUrlFor(ctx.key, contentType);
	await putToPresignedUrl(created.upload_url, bytes, {
		'Content-Type': contentType,
		...created.upload_headers,
	});

	const response = HiggsfieldEndpointOutputSchemas.filesUpload.parse({
		public_url: created.public_url,
		content_type: contentType,
		size: bytes.byteLength,
	});
	await logEventFromContext(
		ctx,
		'higgsfield.files.upload',
		{ contentType, size: bytes.byteLength },
		'completed',
	);
	return response;
};
