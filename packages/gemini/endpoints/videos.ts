import { logEventFromContext } from 'corsair/core';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { GeminiEndpoints } from '..';
import {
	downloadGeminiFile,
	fileIdOf,
	GeminiAPIError,
	makeGeminiRequest,
} from '../client';
import type { GeminiFile } from '../schema/files';
import type { Interaction } from '../schema/interactions';
import { INLINE_IMAGE_MAX_BYTES } from './images';
import { interactionOutput, interactionText } from './text-utils';
import type { GetVideosOperationResponse, WaitForVideoResponse } from './types';
import { GeminiEndpointInputSchemas } from './types';

/** Reading a finished video back carries its bytes, so it gets longer than a lookup. */
const READ_VIDEO_TIMEOUT_MS = 120_000;

/**
 * Most bytes of a video returned inline to a caller without a host. A host that
 * keeps files (setFileSink) caps it at its own limit and gets a `fileId` instead.
 */
const VIDEO_MAX_BYTES = 100_000_000;

const videoOf = (interaction: Interaction) =>
	interactionOutput(interaction, 'video')
		.filter((content) => content.data || content.uri)
		.at(-1);

/**
 * Where a generation stands, as one value a job can be followed by. Completed
 * counts as SUCCEEDED only with a video to return: a refused prompt completes
 * with an explanation in text instead. Nothing resumes the other statuses here,
 * so they are FAILED.
 */
export function videoState(
	interaction: Interaction,
): GetVideosOperationResponse['state'] {
	if (interaction.status === 'in_progress') return 'RUNNING';
	return interaction.status === 'completed' && videoOf(interaction)
		? 'SUCCEEDED'
		: 'FAILED';
}

/** The interaction without its steps, which hold the whole video in base64. */
function summary(
	interaction: Interaction,
	interactionId: string,
): GetVideosOperationResponse {
	const { status, model, errors, usage, created, updated } = interaction;
	return {
		interactionId,
		state: videoState(interaction),
		status,
		model,
		text: interactionText(interaction),
		errors,
		usage,
		created,
		updated,
	};
}

const readInteraction = (id: string, key: string) =>
	makeGeminiRequest<Interaction>(`/interactions/${id}`, key, {
		timeoutMs: READ_VIDEO_TIMEOUT_MS,
	});

export const generateVideos: GeminiEndpoints['generateVideos'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateVideos.parse(args);
	const images = await Promise.all(
		(input.images ?? []).map(async (image) => {
			const file = await resolveFileInput(image, {
				maxBytes: INLINE_IMAGE_MAX_BYTES,
				fallbackName: 'image',
			});
			return {
				type: 'image',
				mime_type: file.contentType,
				data: Buffer.from(file.bytes).toString('base64'),
			};
		}),
	);

	const response = await makeGeminiRequest<Interaction>(
		'/interactions',
		ctx.key,
		{
			method: 'POST',
			body: {
				model: input.model.replace(/^models\//, ''),
				input: [
					...(input.videoUri ? [{ type: 'video', uri: input.videoUri }] : []),
					...images,
					{ type: 'text', text: input.prompt },
				],
				previous_interaction_id: input.previousInteractionId,
				// A render takes longer than a hosted call may, so it runs at Google
				// and is read back by id. That needs the interaction stored.
				background: true,
				store: true,
				response_format: {
					type: 'video',
					delivery: 'uri',
					aspect_ratio: input.aspectRatio,
					resolution: input.resolution,
					duration: input.durationSeconds
						? `${input.durationSeconds}s`
						: undefined,
				},
				generation_config: input.task
					? { video_config: { task: input.task } }
					: undefined,
			},
		},
	);
	if (!response.id) {
		throw new GeminiAPIError('Gemini returned no interaction id');
	}

	await logEventFromContext(
		ctx,
		'gemini.videos.generateVideos',
		{ model: input.model, prompt: input.prompt, interactionId: response.id },
		'completed',
	);
	return summary(response, response.id);
};

export const getVideosOperation: GeminiEndpoints['getVideosOperation'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.getVideosOperation.parse(args);
	const result = summary(
		await readInteraction(input.interactionId, ctx.key),
		input.interactionId,
	);

	// A failed generation still answers HTTP 200.
	await logEventFromContext(
		ctx,
		'gemini.videos.getVideosOperation',
		{ ...input },
		result.state === 'FAILED' ? 'failed' : 'completed',
	);
	return result;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The video's bytes. Reading an interaction back gives them inline today, even
 * for `delivery: uri`; a uri points at a file that is ready once ACTIVE.
 * Undefined when the time ran out first.
 */
async function readVideo(
	video: NonNullable<ReturnType<typeof videoOf>>,
	key: string,
	pollIntervalMs: number,
	deadline: number,
): Promise<{ bytes: Uint8Array; mimeType: string } | undefined> {
	const mimeType = video.mime_type ?? 'video/mp4';
	if (video.data) {
		return {
			bytes: new Uint8Array(Buffer.from(video.data, 'base64')),
			mimeType,
		};
	}
	const id = fileIdOf(video.uri ?? '');
	for (;;) {
		const file = await makeGeminiRequest<GeminiFile>(`/files/${id}`, key);
		if (file.state === 'ACTIVE') break;
		if (file.state === 'FAILED') {
			throw new GeminiAPIError('Gemini could not finish the video file');
		}
		if (Date.now() + pollIntervalMs > deadline) return undefined;
		await sleep(pollIntervalMs);
	}
	const file = await downloadGeminiFile(id, key);
	return { bytes: file.bytes, mimeType: file.contentType ?? mimeType };
}

export const waitForVideo: GeminiEndpoints['waitForVideo'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.waitForVideo.parse(args);
	const { interactionId, pollIntervalMs } = input;
	const deadline = Date.now() + input.timeoutMs;

	let interaction = await readInteraction(interactionId, ctx.key);
	while (
		videoState(interaction) === 'RUNNING' &&
		Date.now() + pollIntervalMs <= deadline
	) {
		await sleep(pollIntervalMs);
		interaction = await readInteraction(interactionId, ctx.key);
	}

	const state = videoState(interaction);
	let result: WaitForVideoResponse;
	if (state === 'SUCCEEDED') {
		const video = videoOf(interaction);
		const read =
			video && (await readVideo(video, ctx.key, pollIntervalMs, deadline));
		result = read
			? {
					interactionId,
					done: true,
					data: {
						video_file: {
							mimeType: read.mimeType,
							...toFileOutput(read.bytes, read.mimeType, {
								filename: 'video.mp4',
								maxBytes: VIDEO_MAX_BYTES,
							}),
						},
					},
				}
			: { interactionId, done: false };
	} else if (state === 'FAILED') {
		const failure = interaction.errors?.[0];
		result = {
			interactionId,
			done: true,
			error: {
				code: failure?.code ?? interaction.status,
				message:
					failure?.message ??
					interactionText(interaction) ??
					`Gemini ended without a video (${interaction.status})`,
			},
		};
	} else {
		result = { interactionId, done: false };
	}

	await logEventFromContext(
		ctx,
		'gemini.videos.waitForVideo',
		{ ...input },
		result.error ? 'failed' : result.done ? 'completed' : 'pending',
	);
	return result;
};
