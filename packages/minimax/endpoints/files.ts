import { logEventFromContext } from 'corsair/core';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { MinimaxEndpoints } from '..';
import type { MinimaxBinary } from '../client';
import { makeMinimaxRequest } from '../client';
import type {
	FilesDeleteOutput,
	FilesListOutput,
	FilesRetrieveOutput,
	FilesUploadOutput,
} from './types';
import {
	MinimaxEndpointInputSchemas,
	MinimaxEndpointOutputSchemas,
} from './types';

export const list: MinimaxEndpoints['filesList'] = async (ctx, input) => {
	const parsedInput = MinimaxEndpointInputSchemas.filesList.parse(input);

	const response = await makeMinimaxRequest<FilesListOutput>(
		'/v1/files/list',
		ctx.key,
		{ method: 'GET', query: { purpose: parsedInput.purpose } },
	);

	const parsed = MinimaxEndpointOutputSchemas.filesList.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.files.list',
		{ purpose: parsedInput.purpose, count: parsed.files.length },
		'completed',
	);

	return parsed;
};

export const retrieve: MinimaxEndpoints['filesRetrieve'] = async (
	ctx,
	input,
) => {
	const parsedInput = MinimaxEndpointInputSchemas.filesRetrieve.parse(input);

	const response = await makeMinimaxRequest<FilesRetrieveOutput>(
		'/v1/files/retrieve',
		ctx.key,
		{ method: 'GET', query: { file_id: parsedInput.file_id } },
	);

	const parsed = MinimaxEndpointOutputSchemas.filesRetrieve.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.files.retrieve',
		{ fileId: parsedInput.file_id },
		'completed',
	);

	return parsed;
};

export const remove: MinimaxEndpoints['filesDelete'] = async (ctx, input) => {
	const parsedInput = MinimaxEndpointInputSchemas.filesDelete.parse(input);

	const response = await makeMinimaxRequest<FilesDeleteOutput>(
		'/v1/files/delete',
		ctx.key,
		{
			method: 'POST',
			body: { ...parsedInput, file_id: Number(parsedInput.file_id) },
		},
	);

	const parsed = MinimaxEndpointOutputSchemas.filesDelete.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.files.delete',
		{ fileId: parsedInput.file_id, purpose: parsedInput.purpose },
		'completed',
	);

	return parsed;
};

/** The largest file an image or voice action takes. A link works for bigger videos. */
const MAX_FILE_BYTES = 64 * 1024 * 1024;

export const upload: MinimaxEndpoints['filesUpload'] = async (ctx, input) => {
	const { purpose, file } =
		MinimaxEndpointInputSchemas.filesUpload.parse(input);
	const resolved = await resolveFileInput(file, {
		maxBytes: MAX_FILE_BYTES,
		timeoutMs: 120_000,
	});

	const response = await makeMinimaxRequest<FilesUploadOutput>(
		'/v1/files/upload',
		ctx.key,
		{
			method: 'POST',
			formData: { purpose, file: resolved.file },
			timeoutMs: 120_000,
		},
	);

	const parsed = MinimaxEndpointOutputSchemas.filesUpload.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.files.upload',
		{ purpose, fileId: parsed.file.file_id },
		'completed',
	);

	return parsed;
};

export const download: MinimaxEndpoints['filesDownload'] = async (
	ctx,
	input,
) => {
	const { file_id } = MinimaxEndpointInputSchemas.filesDownload.parse(input);

	const { bytes, contentType } = await makeMinimaxRequest<MinimaxBinary>(
		'/v1/files/retrieve_content',
		ctx.key,
		{ query: { file_id }, binary: true, timeoutMs: 120_000 },
	);

	await logEventFromContext(
		ctx,
		'minimax.files.download',
		{ fileId: file_id },
		'completed',
	);

	return MinimaxEndpointOutputSchemas.filesDownload.parse(
		toFileOutput(bytes, contentType ?? undefined, {
			filename: `minimax-${file_id}`,
		}),
	);
};
