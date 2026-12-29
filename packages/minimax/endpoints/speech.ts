import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import type { MinimaxEndpoints } from '..';
import { makeMinimaxRequest } from '../client';
import type {
	SpeechCreateAsyncTaskOutput,
	SpeechQueryAsyncTaskOutput,
	SpeechTranscribeOutput,
	T2aOutput,
} from './types';
import {
	MinimaxEndpointInputSchemas,
	MinimaxEndpointOutputSchemas,
} from './types';

export const t2a: MinimaxEndpoints['speechT2a'] = async (ctx, input) => {
	const parsedInput = MinimaxEndpointInputSchemas.speechT2a.parse(input);

	const response = await makeMinimaxRequest<T2aOutput>('/v1/t2a_v2', ctx.key, {
		method: 'POST',
		body: parsedInput,
	});

	const parsed = MinimaxEndpointOutputSchemas.speechT2a.parse(response);

	// The text is user content; only the model and its length are logged.
	await logEventFromContext(
		ctx,
		'minimax.speech.t2a',
		{ model: parsedInput.model, characters: parsedInput.text.length },
		'completed',
	);

	return parsed;
};

export const createAsyncTask: MinimaxEndpoints['speechCreateAsyncTask'] =
	async (ctx, input) => {
		const parsedInput =
			MinimaxEndpointInputSchemas.speechCreateAsyncTask.parse(input);

		const response = await makeMinimaxRequest<SpeechCreateAsyncTaskOutput>(
			'/v1/t2a_async_v2',
			ctx.key,
			{ method: 'POST', body: parsedInput },
		);

		const parsed =
			MinimaxEndpointOutputSchemas.speechCreateAsyncTask.parse(response);

		await logEventFromContext(
			ctx,
			'minimax.speech.createAsyncTask',
			{
				model: parsedInput.model,
				characters: parsedInput.text?.length ?? 0,
				hasFileInput: parsedInput.text_file_id !== undefined,
			},
			'completed',
		);

		return parsed;
	};

export const queryAsyncTask: MinimaxEndpoints['speechQueryAsyncTask'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		MinimaxEndpointInputSchemas.speechQueryAsyncTask.parse(input);

	const response = await makeMinimaxRequest<SpeechQueryAsyncTaskOutput>(
		'/v1/query/t2a_async_query_v2',
		ctx.key,
		{ method: 'GET', query: { task_id: parsedInput.task_id } },
	);

	const parsed =
		MinimaxEndpointOutputSchemas.speechQueryAsyncTask.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.speech.queryAsyncTask',
		{ status: parsed.status },
		'completed',
	);

	return parsed;
};

/** 500 seconds of CD-quality stereo WAV is 88 MB. MiniMax states no size, only the length. */
const MAX_RECORDING_BYTES = 100 * 1024 * 1024;

export const transcribe: MinimaxEndpoints['speechTranscribe'] = async (
	ctx,
	input,
) => {
	const { model, file, response_format, timestamp_level, language } =
		MinimaxEndpointInputSchemas.speechTranscribe.parse(input);
	const recording = await resolveFileInput(file, {
		maxBytes: MAX_RECORDING_BYTES,
		fallbackName: 'audio',
		timeoutMs: 120_000,
	});

	const response = await makeMinimaxRequest<SpeechTranscribeOutput | string>(
		'/v1/speech_to_text',
		ctx.key,
		{
			method: 'POST',
			formData: {
				model: model ?? 'asr-1.0',
				file: recording.file,
				response_format,
				timestamp_level,
			},
			headers: language ? { language } : undefined,
			timeoutMs: 300_000,
		},
	);

	// srt and vtt come back as plain text.
	const parsed = MinimaxEndpointOutputSchemas.speechTranscribe.parse(
		typeof response === 'string' ? { text: response } : response,
	);

	await logEventFromContext(
		ctx,
		'minimax.speech.transcribe',
		{ duration: parsed.duration },
		'completed',
	);

	return parsed;
};
