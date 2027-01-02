import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import { makeLooplingRequest, readInput } from '../client';
import type { LooplingEndpoints } from '../index';
import {
	LooplingEndpointInputSchemas,
	LooplingEndpointOutputSchemas,
} from './types';

const MAX_IMAGE_BYTES = 20 * 1024 * 1024;

export const upload: LooplingEndpoints['filesUpload'] = async (
	ctx,
	rawInput,
) => {
	const input = readInput(LooplingEndpointInputSchemas.filesUpload, rawInput);
	const { file } = await resolveFileInput(input.file, {
		maxBytes: MAX_IMAGE_BYTES,
	});
	const uploaded = LooplingEndpointOutputSchemas.filesUpload.parse(
		await makeLooplingRequest('/files', ctx.key, {
			method: 'POST',
			formData: { file },
		}),
	);
	await logEventFromContext(
		ctx,
		'loopling.files.upload',
		{ id: uploaded.id, bytes: uploaded.bytes },
		'completed',
	);
	return uploaded;
};
