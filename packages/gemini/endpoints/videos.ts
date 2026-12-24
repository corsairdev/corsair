import { logEventFromContext } from 'corsair/core';
import { ApiError, toFileOutput } from 'corsair/http';
import type { GeminiEndpoints } from '..';
import {
	downloadGeminiFile,
	fileIdOf,
	GeminiAPIError,
	makeGeminiRequest,
} from '../client';
import { checkManagedModel, isManaged, ownKeyOnly } from '../managed';
import type { GeminiFile } from '../schema/files';
import type { Interaction } from '../schema/interactions';
import { resolveImage } from './image-input';
import { interactionOutput, interactionText } from './text-utils';
import type { GetVideosOperationResponse, WaitForVideoResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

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
	return GeminiEndpointOutputSchemas.getVideosOperation.parse({
		interactionId,
		state: videoState(interaction),
		status,
		model,
		text: interactionText(interaction),
		errors,
		usage,
		created,
		updated,
	});
}

const readInteraction = (
	id: string,
	key: string,
	timeoutMs = READ_VIDEO_TIMEOUT_MS,
) => makeGeminiRequest<Interaction>(`/interactions/${id}`, key, { timeoutMs });

export const generateVideos: GeminiEndpoints['generateVideos'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateVideos.parse(args);
	checkManagedModel(ctx, 'videos.generateVideos', input.model);
	if (input.previousInteractionId || input.videoUri) {
		ownKeyOnly(ctx, 'editing or extending a video');
	}
	if (input.resolution === '4k') ownKeyOnly(ctx, 'a 4K video');
	const images = await Promise.all((input.images ?? []).map(resolveImage));
	// Hub holds credits for the seconds asked for, or for Google's own 10. Say 10
	// ourselves on Corsair's key, so a change at Google can't outgrow the hold.
	const seconds = input.durationSeconds ?? (isManaged(ctx) ? 10 : undefined);

	const response = await makeGeminiRequest<Interaction>(
		'/interactions',
		ctx.key,
		{
			method: 'POST',
			body: {
				model: input.model.replace(/^models\//, ''),
				input: [
					...(input.videoUri ? [{ type: 'video', uri: input.videoUri }] : []),
					...images.map(({ mimeType, data }) => ({
						type: 'image',
						mime_type: mimeType,
						data,
					})),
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
					duration: seconds ? `${seconds}s` : undefined,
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

/** A request's time limit has to be above 0, even when none is left. */
const atLeast1 = (ms: number) => Math.max(1, ms);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The video's bytes, from the interaction or from the file its uri points at,
 * which is ready once ACTIVE. Undefined when the time ran out first, and the
 * reason when the file can never be had: waiting again would not help.
 */
async function readVideo(
	video: NonNullable<ReturnType<typeof videoOf>>,
	key: string,
	pollIntervalMs: number,
	left: () => number,
): Promise<
	{ bytes: Uint8Array; mimeType: string } | { gone: string } | undefined
> {
	const mimeType = video.mime_type ?? 'video/mp4';
	if (video.data) {
		return {
			bytes: new Uint8Array(Buffer.from(video.data, 'base64')),
			mimeType,
		};
	}
	const id = fileIdOf(video.uri ?? '');
	if (left() <= 0) return undefined;
	for (;;) {
		const file = await makeGeminiRequest<GeminiFile>(`/files/${id}`, key, {
			timeoutMs: atLeast1(left()),
		});
		if (file.state === 'ACTIVE') break;
		if (file.state === 'FAILED') {
			return { gone: 'Gemini could not finish the video file' };
		}
		if (pollIntervalMs > left()) return undefined;
		await sleep(pollIntervalMs);
	}
	const file = await downloadGeminiFile(id, key, atLeast1(left()));
	return { bytes: file.bytes, mimeType: file.contentType ?? mimeType };
}

/** One wait, up to `left()` milliseconds. Throws a timeout when a request ran into it. */
async function waitOnce(
	interactionId: string,
	key: string,
	pollIntervalMs: number,
	left: () => number,
): Promise<WaitForVideoResponse | { bytes: Uint8Array; mimeType: string }> {
	let interaction = await readInteraction(interactionId, key, atLeast1(left()));
	while (videoState(interaction) === 'RUNNING' && pollIntervalMs <= left()) {
		await sleep(pollIntervalMs);
		interaction = await readInteraction(interactionId, key, atLeast1(left()));
	}

	const state = videoState(interaction);
	if (state === 'RUNNING') return { interactionId, done: false };
	if (state === 'FAILED') {
		const failure = interaction.errors?.[0];
		return {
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
	}
	const video = videoOf(interaction);
	const read =
		video &&
		(await readVideo(video, key, pollIntervalMs, left).catch((error) => {
			// Google answers 403, not 404, for a file that isn't there.
			if (error instanceof ApiError && [403, 404].includes(error.status)) {
				return {
					gone: 'The video file is no longer at Google, which keeps it for 48 hours. Generate it again',
				};
			}
			throw error;
		}));
	if (!read) return { interactionId, done: false };
	if ('gone' in read) {
		return {
			interactionId,
			done: true,
			error: { code: 'FILE_UNAVAILABLE', message: read.gone },
		};
	}
	return read;
}

export const waitForVideo: GeminiEndpoints['waitForVideo'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.waitForVideo.parse(args);
	const { interactionId, pollIntervalMs } = input;
	const deadline = Date.now() + input.timeoutMs;
	const left = () => deadline - Date.now();

	// The render goes on at Google when the time is up: the same id can be waited
	// for again. The clock decides, not the requests, because core pauses before
	// it retries a 429, and a reply cut off halfway fails as bad JSON.
	const pending = { interactionId, done: false };
	let timer: ReturnType<typeof setTimeout> | undefined;
	const timeUp = new Promise<typeof pending>((resolve) => {
		timer = setTimeout(() => resolve(pending), left());
	});
	const waited = await Promise.race([
		waitOnce(interactionId, ctx.key, pollIntervalMs, left).catch((error) => {
			if (error instanceof GeminiAPIError && Date.now() >= deadline)
				return pending;
			throw error;
		}),
		timeUp,
	]).finally(() => clearTimeout(timer));

	// Made into a file only here, so a download that ends too late isn't kept by
	// the host with nobody to give it to.
	const result: WaitForVideoResponse =
		'bytes' in waited
			? {
					interactionId,
					done: true,
					data: {
						video_file: {
							mimeType: waited.mimeType,
							...toFileOutput(waited.bytes, waited.mimeType, {
								filename: 'video.mp4',
								maxBytes: VIDEO_MAX_BYTES,
							}),
						},
					},
				}
			: waited;

	await logEventFromContext(
		ctx,
		'gemini.videos.waitForVideo',
		{ ...input },
		result.error ? 'failed' : result.done ? 'completed' : 'pending',
	);
	return GeminiEndpointOutputSchemas.waitForVideo.parse(result);
};
