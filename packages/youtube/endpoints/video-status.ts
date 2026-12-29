import { makeYoutubeRequest } from '../client';
import { found, refusal } from './refusal';
import type { YoutubeEndpointInputs, YoutubeEndpointOutputs } from './types';

type VideoUpdate = YoutubeEndpointInputs['videosUpdate'];
type Video = NonNullable<YoutubeEndpointOutputs['videosGet']['items']>[number];
type VideoParts = {
	snippet: NonNullable<Video['snippet']>;
	status: NonNullable<Video['status']>;
	paidProductPlacementDetails: NonNullable<
		Video['paidProductPlacementDetails']
	>;
};
/** What a video can be given at upload and later, but for its privacy and schedule. */
export type VideoSettings = Omit<
	VideoUpdate,
	'video_id' | 'privacy_status' | 'publishAt'
>;

/** Leaves out what the caller did not give, so it can't overwrite a current value. */
function given<T extends object>(fields: T): T {
	return Object.fromEntries(
		Object.entries(fields).filter(([, value]) => value !== undefined),
		// Every key left is one of T's, and the keys taken out held undefined.
	) as T;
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

/** The settings that upload and update take, in the parts YouTube keeps them in. */
export function videoParts(input: VideoSettings): VideoParts {
	return {
		snippet: given({
			title: input.title,
			description: input.description,
			tags: input.tags,
			categoryId: input.categoryId,
			defaultLanguage: input.defaultLanguage,
			defaultAudioLanguage: input.defaultAudioLanguage,
		}),
		status: given({
			license: input.license,
			embeddable: input.embeddable,
			publicStatsViewable: input.publicStatsViewable,
			selfDeclaredMadeForKids: input.selfDeclaredMadeForKids,
			containsSyntheticMedia: input.containsSyntheticMedia,
		}),
		paidProductPlacementDetails: given({
			hasPaidProductPlacement: input.hasPaidProductPlacement,
		}),
	};
}

/**
 * The parts to send for an update. YouTube clears what a sent part leaves out,
 * so each part carries the video's current values, and a part with no change
 * is not sent.
 */
export async function videoChanges(
	ctx: { key: string },
	input: VideoUpdate,
): Promise<{ current: Video; changes: Partial<VideoParts> }> {
	const { snippet, status, paidProductPlacementDetails } = videoParts(input);
	const changesStatus =
		input.privacy_status !== undefined ||
		input.publishAt !== undefined ||
		Object.keys(status).length > 0;
	const changesSnippet = Object.keys(snippet).length > 0;
	const changesPaid = Object.keys(paidProductPlacementDetails).length > 0;
	if (!changesSnippet && !changesStatus && !changesPaid) {
		throw refusal('Give at least one field to change.');
	}

	const response = await makeYoutubeRequest<
		YoutubeEndpointOutputs['videosGet']
	>('/videos', ctx.key, {
		method: 'GET',
		query: { id: input.video_id, part: 'snippet,status' },
	});
	const current = found(response.items, `video ${input.video_id}`);

	const changes: Partial<VideoParts> = {};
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
			...status,
		};
	}
	if (changesPaid) {
		changes.paidProductPlacementDetails = paidProductPlacementDetails;
	}
	return { current, changes };
}
