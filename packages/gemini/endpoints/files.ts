import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import type { GeminiEndpoints } from '..';
import { fileIdOf, makeGeminiRequest, uploadGeminiFile } from '../client';
import type { GeminiFile } from '../schema/files';
import type { ListFilesResponse } from './types';
import { GeminiEndpointInputSchemas } from './types';

/** Google takes 2 GB. This is what one call can hold in memory here. */
export const UPLOAD_MAX_BYTES = 100 * 1024 * 1024;

export const upload: GeminiEndpoints['uploadFile'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.uploadFile.parse(args);
	const file = await resolveFileInput(input.file, {
		maxBytes: UPLOAD_MAX_BYTES,
	});
	const displayName = input.displayName ?? file.filename;
	const { file: uploaded } = await uploadGeminiFile<{ file: GeminiFile }>(
		{
			file: file.file,
			contentType: file.contentType,
			byteLength: file.bytes.byteLength,
		},
		displayName,
		ctx.key,
	);

	await logEventFromContext(
		ctx,
		'gemini.files.upload',
		{ displayName, name: uploaded.name },
		'completed',
	);
	return uploaded;
};

export const list: GeminiEndpoints['listFiles'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.listFiles.parse(args);
	const response = await makeGeminiRequest<Partial<ListFilesResponse>>(
		'/files',
		ctx.key,
		{ query: { pageSize: input.pageSize, pageToken: input.pageToken } },
	);

	await logEventFromContext(
		ctx,
		'gemini.files.list',
		{ ...input },
		'completed',
	);
	// Google answers {} when there are no files.
	return { ...response, files: response.files ?? [] };
};

export const get: GeminiEndpoints['getFile'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.getFile.parse(args);
	const response = await makeGeminiRequest<GeminiFile>(
		`/files/${fileIdOf(input.name)}`,
		ctx.key,
	);

	await logEventFromContext(ctx, 'gemini.files.get', { ...input }, 'completed');
	return response;
};

export const deleteFile: GeminiEndpoints['deleteFile'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.deleteFile.parse(args);
	const name = `files/${fileIdOf(input.name)}`;
	await makeGeminiRequest<unknown>(`/${name}`, ctx.key, { method: 'DELETE' });

	await logEventFromContext(ctx, 'gemini.files.delete', { name }, 'completed');
	return { name, deleted: true };
};
