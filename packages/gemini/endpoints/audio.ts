import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { GeminiEndpoints } from '..';
import { GeminiAPIError, makeGeminiRequest } from '../client';
import type { Interaction } from '../schema/interactions';
import { interactionOutput } from './text-utils';
import type { ListVoicesResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

/** Most bytes of audio returned inline to a caller without a host that keeps files. */
const AUDIO_MAX_BYTES = 100_000_000;

const EXTENSION: Record<string, string> = {
	'audio/wav': 'wav',
	'audio/mp3': 'mp3',
	'audio/ogg_opus': 'ogg',
	'audio/l16': 'pcm',
	'audio/mulaw': 'ulaw',
	'audio/alaw': 'alaw',
};

export const generateSpeech: GeminiEndpoints['generateSpeech'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateSpeech.parse(args);
	const turns = input.turns ?? [{ text: input.text ?? '', style: input.style }];

	const response = await makeGeminiRequest<Interaction>(
		'/interactions',
		ctx.key,
		{
			method: 'POST',
			body: {
				model: input.model.replace(/^models\//, ''),
				store: false,
				input: [
					{
						type: 'user_input',
						content: turns.map(({ text, ...speech }) => ({
							type: 'text',
							text,
							...(Object.values(speech).some(Boolean)
								? { annotations: [{ type: 'speech_metadata', ...speech }] }
								: {}),
						})),
					},
				],
				response_format: {
					type: 'audio',
					mime_type: input.mimeType,
					sample_rate: input.sampleRate,
				},
				generation_config: {
					speech_config: input.speakers
						? { speakers: input.speakers }
						: [{ voice: input.voice }],
				},
			},
		},
	);

	const audio = interactionOutput(response, 'audio').at(-1);
	if (!audio?.data) {
		const reason = response.errors?.[0]?.message;
		throw new GeminiAPIError(
			`Gemini returned no audio (${response.status})${reason ? `: ${reason}` : ''}`,
		);
	}
	const mimeType = audio.mime_type ?? input.mimeType;

	await logEventFromContext(
		ctx,
		'gemini.audio.generateSpeech',
		{ model: input.model, voice: input.voice, turns: turns.length },
		'completed',
	);
	return GeminiEndpointOutputSchemas.generateSpeech.parse({
		...toFileOutput(
			new Uint8Array(Buffer.from(audio.data, 'base64')),
			mimeType,
			{
				filename: `speech.${EXTENSION[input.mimeType] ?? 'audio'}`,
				maxBytes: AUDIO_MAX_BYTES,
			},
		),
		model: response.model,
		usage: response.usage,
	});
};

export const listVoices: GeminiEndpoints['listVoices'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.listVoices.parse(args);
	const response = await makeGeminiRequest<Partial<ListVoicesResponse>>(
		'/voices',
		ctx.key,
		{ query: input },
	);

	await logEventFromContext(
		ctx,
		'gemini.audio.listVoices',
		{ ...input },
		'completed',
	);
	// Google answers {} when no voice matches.
	return GeminiEndpointOutputSchemas.listVoices.parse({
		...response,
		voices: response.voices ?? [],
	});
};
