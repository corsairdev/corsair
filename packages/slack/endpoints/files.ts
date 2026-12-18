import { logEventFromContext } from 'corsair/core';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import { z } from 'zod';

// Matches core's DOWNLOAD_MAX_BYTES (async-core/public-download.ts), which corsair/http does not export.
const DOWNLOAD_MAX_BYTES = 25 * 1024 * 1024;

import {
	downloadSlackFile,
	makeSlackFormRequest,
	makeSlackRequest,
	SlackAPIError,
	sendSlackUploadBytes,
} from '../client';
import type { SlackBoundEndpoints, SlackEndpoints } from '../index';
import type { SlackEndpointOutputs } from './types';
import { SlackEndpointOutputSchemas } from './types';
import { userKey } from './user-key';

export const get: SlackEndpoints['filesGet'] = async (ctx, input) => {
	const result = await makeSlackRequest<SlackEndpointOutputs['filesGet']>(
		'files.info',
		ctx.key,
		{
			method: 'GET',
			query: input,
		},
	);

	if (result.ok && result.file && ctx.db.files) {
		try {
			await ctx.db.files.upsertByEntityId(result.file.id, {
				...result.file,
			});
		} catch (error) {
			console.warn('Failed to save file to database:', error);
		}
	}

	await logEventFromContext(ctx, 'slack.files.get', { ...input }, 'completed');
	return result;
};

export const list: SlackEndpoints['filesList'] = async (ctx, input) => {
	const result = await makeSlackRequest<SlackEndpointOutputs['filesList']>(
		'files.list',
		ctx.key,
		{
			method: 'GET',
			query: input,
		},
	);

	if (result.ok && result.files && ctx.db.files) {
		try {
			for (const file of result.files) {
				if (file.id) {
					await ctx.db.files.upsertByEntityId(file.id, {
						...file,
					});
				}
			}
		} catch (error) {
			console.warn('Failed to save files to database:', error);
		}
	}

	await logEventFromContext(ctx, 'slack.files.list', { ...input }, 'completed');
	return result;
};

// makeSlackFormRequest only checks ok; these check the fields the upload
// goes on to use.
const UploadTargetSchema = z
	.object({ upload_url: z.string().min(1), file_id: z.string().min(1) })
	.loose();
const CompletedUploadSchema = SlackEndpointOutputSchemas.filesUpload.extend({
	files: z
		.array(
			z.object({ id: z.string().min(1), title: z.string().optional() }).loose(),
		)
		.min(1),
});

function parseSlackReply<T extends z.ZodType>(
	schema: T,
	reply: unknown,
	method: string,
): z.infer<T> {
	const parsed = schema.safeParse(reply);
	if (!parsed.success) {
		throw new SlackAPIError(
			`Slack's ${method} answered in an unexpected shape, so the upload stopped.`,
			'unexpected_response',
		);
	}
	return parsed.data;
}

// Slack retired files.upload (it answers method_deprecated), so an upload is
// three calls: ask for an upload URL, send the bytes there, then complete it,
// which shares the file where asked.
// https://docs.slack.dev/messaging/working-with-files#uploading_files
export const upload: SlackEndpoints['filesUpload'] = async (ctx, input) => {
	const { file, content, channels, initial_comment, thread_ts } = input;
	if (file === undefined && content === undefined) {
		throw new SlackAPIError(
			'files.upload needs file (a URL or base64) or content (text).',
			'invalid_arguments',
		);
	}

	const resolved =
		file !== undefined
			? await resolveFileInput(file, {
					fallbackName: input.filename ?? 'file',
					maxBytes: DOWNLOAD_MAX_BYTES,
				})
			: {
					bytes: new TextEncoder().encode(content),
					filename: input.filename ?? 'snippet.txt',
					contentType: 'text/plain',
				};
	const filename = input.filename ?? resolved.filename;
	if (resolved.bytes.byteLength === 0) {
		throw new SlackAPIError(
			'The file is empty. Slack does not accept empty uploads.',
			'invalid_arguments',
		);
	}

	const target = parseSlackReply(
		UploadTargetSchema,
		await makeSlackFormRequest<unknown>('files.getUploadURLExternal', ctx.key, {
			filename,
			length: resolved.bytes.byteLength,
			alt_txt: input.alt_txt,
			snippet_type: input.filetype,
		}),
		'files.getUploadURLExternal',
	);

	await sendSlackUploadBytes(
		target.upload_url,
		resolved.bytes,
		resolved.contentType,
	);

	// One channel goes as channel_id, which thread_ts needs; several as channels.
	const ids = (channels ?? '')
		.split(',')
		.map((id) => id.trim())
		.filter(Boolean);
	const result = parseSlackReply(
		CompletedUploadSchema,
		await makeSlackFormRequest<unknown>(
			'files.completeUploadExternal',
			ctx.key,
			{
				files: [{ id: target.file_id, title: input.title ?? filename }],
				channel_id: ids.length === 1 ? ids[0] : undefined,
				channels: ids.length > 1 ? ids.join(',') : undefined,
				initial_comment,
				thread_ts,
			},
		),
		'files.completeUploadExternal',
	);

	// completeUploadExternal returns only ids and titles; files.info fills in
	// the rest and saves it. The upload already succeeded, so a failed read
	// (a token without files:read) leaves the short record.
	const fileId = result.files[0]?.id ?? target.file_id;
	let full = result.file;
	try {
		const endpoints = ctx.endpoints as SlackBoundEndpoints;
		full = (await endpoints.files.get({ file: fileId })).file ?? full;
	} catch (error) {
		console.warn('Uploaded Slack file, but could not read it back:', error);
	}

	// Ids and sizes only: the comment, title, alt text and file name are the
	// person's own text and stay out of the event log.
	await logEventFromContext(
		ctx,
		'slack.files.upload',
		{
			file_id: fileId,
			channels: ids.join(','),
			thread_ts,
			bytes: resolved.bytes.byteLength,
		},
		'completed',
	);
	return {
		...result,
		file: full ?? { id: fileId, title: input.title ?? filename },
	};
};

// Slack: send the token only to a Slack file host; a remote file's url_private
// is app-supplied and can point anywhere.
// https://docs.slack.dev/reference/objects/file-object
function isSlackFileUrl(url: string): boolean {
	try {
		const { protocol, hostname } = new URL(url);
		return protocol === 'https:' && hostname === 'files.slack.com';
	} catch {
		return false;
	}
}

export const download: SlackEndpoints['filesDownload'] = async (ctx, input) => {
	const token = await userKey(ctx);
	const info = await makeSlackRequest<SlackEndpointOutputs['filesGet']>(
		'files.info',
		token,
		{ method: 'GET', query: { file: input.file } },
	);
	const file = info.file;
	const url = file?.url_private_download ?? file?.url_private;
	const external = file?.is_external === true || file?.mode === 'external';
	if (!file || !url || external || !isSlackFileUrl(url)) {
		throw new SlackAPIError(
			`File ${input.file} is not hosted by Slack or has no private download URL, so it cannot be downloaded.`,
			'file_not_downloadable',
		);
	}

	// request() buffers the whole body, so the size files.info reports is the only
	// guard before the allocation.
	if (typeof file.size === 'number' && file.size > DOWNLOAD_MAX_BYTES) {
		throw new SlackAPIError(
			`File ${input.file} is ${file.size} bytes, over the ${DOWNLOAD_MAX_BYTES}-byte download limit.`,
			'file_too_large',
		);
	}

	const { bytes, contentType } = await downloadSlackFile(url, token, {
		id: input.file,
		mimetype: file.mimetype,
	});

	await logEventFromContext(
		ctx,
		'slack.files.download',
		{ ...input },
		'completed',
	);
	return toFileOutput(bytes, contentType ?? file.mimetype, {
		...(file.name ? { filename: file.name } : {}),
	});
};
