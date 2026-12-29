import { ApiError } from 'corsair/http';
import { makeYoutubeRequest } from '../client';
import type { YoutubeEndpointInputs, YoutubeEndpointOutputs } from './types';

type VideoUpdate = YoutubeEndpointInputs['videosUpdate'];
type Video = NonNullable<YoutubeEndpointOutputs['videosGet']['items']>[number];

/**
 * A request refused before anything is sent. An ApiError with a 4xx, because
 * core then gives the owner's approval back and callers see the words.
 */
function refusal(
	message: string,
	status: 400 | 404 = 400,
	statusText = 'Bad Request',
): ApiError {
	return new ApiError(
		{ method: 'PUT', url: '/videos' },
		{
			url: '/videos',
			ok: false,
			status,
			statusText,
			body: { error: { code: status, message } },
		},
		message,
	);
}

const isPast = (time: string) => Date.parse(time) <= Date.now();

/**
 * YouTube publishes at once when the time is in the past, which a wrong time
 * zone or a late approval can cause, so that is refused here.
 */
export function checkSchedule(publishAt: string, privacyStatus?: string): void {
	if (privacyStatus !== 'private') {
		throw refusal(
			'A scheduled video has to be private until publishAt, when YouTube makes it public. Set its privacy status to private.',
		);
	}
	if (isPast(publishAt)) {
		throw refusal(
			`publishAt ${publishAt} is in the past, and YouTube would publish the video at once. Give a later time.`,
		);
	}
}

/**
 * The parts to send for an update. YouTube clears what a sent part leaves out,
 * so each part carries the video's current values, and a part with no change
 * is not sent.
 */
export async function videoChanges(
	ctx: { key: string },
	input: VideoUpdate,
): Promise<{ current: Video; changes: Pick<Video, 'snippet' | 'status'> }> {
	const snippet = {
		...(input.title !== undefined && { title: input.title }),
		...(input.description !== undefined && { description: input.description }),
		...(input.tags !== undefined && { tags: input.tags }),
		...(input.categoryId !== undefined && { categoryId: input.categoryId }),
	};
	const changesSnippet = Object.keys(snippet).length > 0;
	const changesStatus =
		input.privacy_status !== undefined ||
		input.publishAt !== undefined ||
		input.containsSyntheticMedia !== undefined;
	if (!changesSnippet && !changesStatus) {
		throw refusal('Give at least one field to change.');
	}

	const found = await makeYoutubeRequest<YoutubeEndpointOutputs['videosGet']>(
		'/videos',
		ctx.key,
		{ method: 'GET', query: { id: input.video_id, part: 'snippet,status' } },
	);
	const current = found.items?.[0];
	if (!current) {
		throw refusal(
			`YouTube has no video ${input.video_id} that this account can see.`,
			404,
			'Not Found',
		);
	}

	const changes: Pick<Video, 'snippet' | 'status'> = {};
	if (changesSnippet) {
		const now = current.snippet;
		changes.snippet = {
			title: now?.title,
			description: now?.description,
			tags: now?.tags,
			categoryId: now?.categoryId,
			defaultLanguage: now?.defaultLanguage,
			defaultAudioLanguage: now?.defaultAudioLanguage,
			...snippet,
		};
	}
	if (changesStatus) {
		const now = current.status;
		const privacyStatus = input.privacy_status ?? now?.privacyStatus;
		if (input.publishAt) checkSchedule(input.publishAt, privacyStatus);
		// A schedule stays unless the call replaces it, cancels it with null, or
		// makes the video public or unlisted. One that has passed is not sent again.
		const kept =
			input.publishAt === undefined &&
			privacyStatus === 'private' &&
			now?.publishAt &&
			!isPast(now.publishAt)
				? now.publishAt
				: undefined;
		// YouTube keeps selfDeclaredMadeForKids and containsSyntheticMedia when
		// they are left out, and does not return the second one to read.
		changes.status = {
			privacyStatus,
			publishAt: input.publishAt ?? kept,
			license: now?.license,
			embeddable: now?.embeddable,
			publicStatsViewable: now?.publicStatsViewable,
			containsSyntheticMedia: input.containsSyntheticMedia,
		};
	}
	return { current, changes };
}
