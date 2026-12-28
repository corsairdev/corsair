import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { ListenBrainzContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<
		ListenBrainzContext,
		z.input<I>,
		z.output<r.Page<O>>
	>;
};

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	schema: O,
	description: string,
	route: (input: z.output<I>) => Request,
	riskLevel: Risk = 'read',
): Route<I, O> {
	const output = r.page(schema);
	const endpoint: Route<I, O>['endpoint'] = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw inputError('ListenBrainz', input, parsed.error);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				'Invalid ListenBrainz response. Verify the result before retrying a change.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

const text = z.string().trim().min(1);
const user = text
	.regex(/^[^/\\?#\u0000-\u001f]+$/)
	.refine((value) => value !== '.' && value !== '..');
const index = z.int().nonnegative(),
	stamp = index;
const mbid = z.uuid(),
	mbids = mbid.array().min(1).max(100);
const count = z.int().positive().max(100).optional(),
	paging = { count, offset: index.optional() };
const range = z
	.enum([
		'this_week',
		'this_month',
		'this_year',
		'week',
		'month',
		'quarter',
		'year',
		'half_yearly',
		'all_time',
	])
	.optional();
const choice = z.union([z.literal(1), z.literal(-1)]);
const metadata = z.strictObject({
	artist_name: text,
	track_name: text,
	release_name: text.optional(),
	additional_info: z
		.strictObject({
			recording_mbid: mbid.optional(),
			release_mbid: mbid.optional(),
			artist_mbids: mbids.optional(),
			duration_ms: index.optional(),
			tracknumber: z.union([text, index]).optional(),
			music_service: text.optional(),
			submission_client: text.optional(),
			submission_client_version: text.optional(),
			media_player: text.optional(),
			media_player_version: text.optional(),
			origin_url: z.httpUrl().optional(),
			tags: text.array().optional(),
			isrc: text.optional(),
		})
		.optional(),
});
const playing = z.strictObject({ track_metadata: metadata }),
	listen = playing.extend({ listened_at: stamp });
const identifier = z
	.string()
	.regex(
		/^https:\/\/musicbrainz\.org\/recording\/[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i,
	);
const tracks = z
	.array(z.strictObject({ identifier: z.array(identifier).length(1) }))
	.min(1)
	.max(100);
const entries = z.strictObject({ playlist: z.strictObject({ track: tracks }) });

const operations = {
	'account.verify': operation(
		z.strictObject({}),
		r.identity,
		'Verify the connected listener without returning the token.',
		() => ({ path: 'validate-token', auth: true }),
		'read',
	),
	'users.search': operation(
		z.strictObject({ search_term: text }),
		r.users,
		'Search for listeners by MusicBrainz username.',
		({ ...query }) => ({ path: 'search/users/', query }),
		'read',
	),
	'listens.list': operation(
		z
			.strictObject({
				user,
				count,
				min_ts: stamp.optional(),
				max_ts: stamp.optional(),
			})
			.refine(
				(input) => input.min_ts === undefined || input.max_ts === undefined,
			),
		r.listens,
		'Read a listener’s history in descending order. Supply either time bound in Unix seconds.',
		({ user, ...query }) => ({ path: `user/${segment(user)}/listens`, query }),
		'read',
	),
	'listens.count': operation(
		z.strictObject({ user }),
		r.count,
		'Read a listener’s total number of submitted listens.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/listen-count`,
			query,
		}),
		'read',
	),
	'listens.playingNow': operation(
		z.strictObject({ user }),
		r.listens,
		'Read the current track, if present.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playing-now`,
			query,
		}),
		'read',
	),
	'listens.latestImport': operation(
		z.strictObject({ user_name: user }),
		r.latest,
		'Read the timestamp of the latest imported listen.',
		({ ...query }) => ({ path: 'latest-import', query }),
		'read',
	),
	'listens.updateImport': operation(
		z.strictObject({ data: z.strictObject({ ts: stamp }) }),
		r.ok,
		'Record the timestamp of the newest imported listen.',
		({ data, ...query }) => ({
			path: 'latest-import',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'listens.submit': operation(
		z.strictObject({
			data: z.strictObject({
				listen_type: z.literal('single'),
				payload: listen.array().min(1).max(1),
			}),
		}),
		r.ok,
		'Submit a completed listen.',
		({ data, ...query }) => ({
			path: 'submit-listens',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'listens.importListens': operation(
		z.strictObject({
			data: z.strictObject({
				listen_type: z.literal('import'),
				payload: listen.array().min(1).max(100),
			}),
		}),
		r.ok,
		'Import a batch of past listens with their original timestamps.',
		({ data, ...query }) => ({
			path: 'submit-listens',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'listens.playing': operation(
		z.strictObject({
			data: z.strictObject({
				listen_type: z.literal('playing_now'),
				payload: playing.array().min(1).max(1),
			}),
		}),
		r.ok,
		'Mark a track as currently playing without adding a listen.',
		({ data, ...query }) => ({
			path: 'submit-listens',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'listens.clearPlaying': operation(
		z.strictObject({}),
		r.ok,
		'Clear the currently playing track.',
		() => ({ path: 'playing-now/delete', method: 'POST', auth: true }),
		'destructive',
	),
	'listens.delete': operation(
		z.strictObject({
			data: z.strictObject({ listened_at: stamp, recording_msid: mbid }),
		}),
		r.ok,
		'Delete a specific listen by time and recording MSID.',
		({ data, ...query }) => ({
			path: 'delete-listen',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'users.following': operation(
		z.strictObject({ user }),
		r.following,
		'Read a user’s following list.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/following`,
			query,
		}),
		'read',
	),
	'users.followers': operation(
		z.strictObject({ user }),
		r.followers,
		'Read a user’s followers list.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/followers`,
			query,
		}),
		'read',
	),
	'users.follow': operation(
		z.strictObject({ user }),
		r.ok,
		'Follow a listener.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/follow`,
			query,
			method: 'POST',
			auth: true,
		}),
		'destructive',
	),
	'users.unfollow': operation(
		z.strictObject({ user }),
		r.ok,
		'Unfollow a listener.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/unfollow`,
			query,
			method: 'POST',
			auth: true,
		}),
		'destructive',
	),
	'users.similar': operation(
		z.strictObject({ user }),
		r.similarUsers,
		'Find listeners with similar taste.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/similar-users`,
			query,
		}),
		'read',
	),
	'users.compare': operation(
		z.strictObject({ user, other: user }),
		r.similarity.or(r.empty),
		'Compare two users in the precomputed similarity index.',
		({ user, other, ...query }) => ({
			path: `user/${segment(user)}/similar-to/${segment(other)}`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'users.services': operation(
		z.strictObject({ user }),
		r.services,
		'Read your connected music services.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/services`,
			query,
			auth: true,
		}),
		'read',
	),
	'playlists.list': operation(
		z.strictObject({ user, ...paging, tag: z.array(text).optional() }),
		r.playlists,
		'Read playlists owned by a user.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playlists`,
			query,
		}),
		'read',
	),
	'playlists.createdFor': operation(
		z.strictObject({ user, ...paging }),
		r.playlists,
		'Read playlists made for a user.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playlists/createdfor`,
			query,
		}),
		'read',
	),
	'playlists.collaborations': operation(
		z.strictObject({ user, ...paging }),
		r.playlists,
		'Read playlists a user collaborates on.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playlists/collaborator`,
			query,
		}),
		'read',
	),
	'playlists.recommendations': operation(
		z.strictObject({ user }),
		r.playlists,
		'Read playlists recommended to a user.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playlists/recommendations`,
			query,
		}),
		'read',
	),
	'playlists.searchUser': operation(
		z.strictObject({
			user,
			...paging,
			query: text,
			include_global: z.boolean().optional(),
			type: z.enum(['collaborative', 'owned']).optional(),
		}),
		r.playlists,
		'Read playlists matching a title for a user.',
		({ user, ...query }) => ({
			path: `user/${segment(user)}/playlists/search`,
			query,
		}),
		'read',
	),
	'playlists.search': operation(
		z.strictObject({ query: text.min(3), ...paging }),
		r.playlists,
		'Search public playlist names and descriptions.',
		({ ...query }) => ({ path: 'playlist/search', query }),
		'read',
	),
	'playlists.get': operation(
		z.strictObject({ playlistId: mbid }),
		r.playlist,
		'Read a playlist and its recordings in JSPF format.',
		({ playlistId, ...query }) => ({
			path: `playlist/${segment(playlistId)}`,
			query,
		}),
		'read',
	),
	'playlists.create': operation(
		z.strictObject({
			data: z.strictObject({
				playlist: z.strictObject({ title: text, track: tracks.optional() }),
			}),
		}),
		r.created,
		'Create a named playlist with optional recording identifiers.',
		({ data, ...query }) => ({
			path: 'playlist/create',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'playlists.copy': operation(
		z.strictObject({ playlistId: mbid }),
		r.created,
		'Copy a playlist into your account.',
		({ playlistId, ...query }) => ({
			path: `playlist/${segment(playlistId)}/copy`,
			query,
			method: 'POST',
			auth: true,
		}),
		'write',
	),
	'playlists.append': operation(
		z.strictObject({ playlistId: mbid, data: entries }),
		r.ok,
		'Append recordings to a playlist.',
		({ playlistId, data, ...query }) => ({
			path: `playlist/${segment(playlistId)}/item/add`,
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'playlists.insert': operation(
		z.strictObject({ playlistId: mbid, offset: index, data: entries }),
		r.ok,
		'Insert recordings at a specific playlist position.',
		({ playlistId, offset, data, ...query }) => ({
			path: `playlist/${segment(playlistId)}/item/add/${segment(offset)}`,
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'playlists.move': operation(
		z.strictObject({
			playlistId: mbid,
			data: z.strictObject({
				mbid,
				from: index,
				to: index,
				count: z.int().positive(),
			}),
		}),
		r.ok,
		'Move one or more adjacent tracks.',
		({ playlistId, data, ...query }) => ({
			path: `playlist/${segment(playlistId)}/item/move`,
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'write',
	),
	'playlists.remove': operation(
		z.strictObject({
			playlistId: mbid,
			data: z.strictObject({ index, count: z.int().positive() }),
		}),
		r.ok,
		'Delete a range of tracks from your playlist.',
		({ playlistId, data, ...query }) => ({
			path: `playlist/${segment(playlistId)}/item/delete`,
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'playlists.delete': operation(
		z.strictObject({ playlistId: mbid }),
		r.ok,
		'Permanently delete your playlist.',
		({ playlistId, ...query }) => ({
			path: `playlist/${segment(playlistId)}/delete`,
			query,
			method: 'POST',
			auth: true,
		}),
		'destructive',
	),
	'statistics.artists': operation(
		z.strictObject({ user, range, ...paging }),
		r.artists.or(r.empty),
		'Read a listener’s artists for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/artists`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.recordings': operation(
		z.strictObject({ user, range, ...paging }),
		r.recordings.or(r.empty),
		'Read a listener’s recordings for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/recordings`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.releases': operation(
		z.strictObject({ user, range, ...paging }),
		r.releases.or(r.empty),
		'Read a listener’s releases for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/releases`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.releaseGroups': operation(
		z.strictObject({ user, range, ...paging }),
		r.releaseGroups.or(r.empty),
		'Read a listener’s release groups for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/release-groups`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.activity': operation(
		z.strictObject({ user, range }),
		r.activity.or(r.empty),
		'Read a listener’s listening activity for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/listening-activity`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.eraActivity': operation(
		z.strictObject({ user, range }),
		r.eraActivity.or(r.empty),
		'Read a listener’s era activity for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/era-activity`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.artistMap': operation(
		z.strictObject({ user, range }),
		r.artistMap.or(r.empty),
		'Read a listener’s artist map for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/artist-map`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.artistActivity': operation(
		z.strictObject({ user, range }),
		r.artistActivity.or(r.empty),
		'Read a listener’s artist activity for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/artist-activity`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.evolution': operation(
		z.strictObject({ user, range }),
		r.evolution.or(r.empty),
		'Read a listener’s artist evolution activity for a time range.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/artist-evolution-activity`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.artists': operation(
		z.strictObject({ range, ...paging }),
		r.artists.or(r.empty),
		'Read sitewide artists for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/artists',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.recordings': operation(
		z.strictObject({ range, ...paging }),
		r.recordings.or(r.empty),
		'Read sitewide recordings for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/recordings',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.releases': operation(
		z.strictObject({ range, ...paging }),
		r.releases.or(r.empty),
		'Read sitewide releases for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/releases',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.releaseGroups': operation(
		z.strictObject({ range, ...paging }),
		r.releaseGroups.or(r.empty),
		'Read sitewide release groups for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/release-groups',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.activity': operation(
		z.strictObject({ range }),
		r.activity.or(r.empty),
		'Read sitewide listening activity for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/listening-activity',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.eraActivity': operation(
		z.strictObject({ range }),
		r.eraActivity.or(r.empty),
		'Read sitewide era activity for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/era-activity',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.artistMap': operation(
		z.strictObject({ range }),
		r.artistMap.or(r.empty),
		'Read sitewide artist map for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/artist-map',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.artistActivity': operation(
		z.strictObject({ range }),
		r.artistActivity.or(r.empty),
		'Read sitewide artist activity for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/artist-activity',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'charts.evolution': operation(
		z.strictObject({ range }),
		r.evolution.or(r.empty),
		'Read sitewide artist evolution activity for a time range.',
		({ ...query }) => ({
			path: 'stats/sitewide/artist-evolution-activity',
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.hourly': operation(
		z.strictObject({ user, range }),
		r.daily.or(r.empty),
		'Read an hourly listening profile for each day of the week.',
		({ user, ...query }) => ({
			path: `stats/user/${segment(user)}/daily-activity`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.artistListeners': operation(
		z.strictObject({ mbid, range }),
		r.listeners.or(r.empty),
		'Read the most active listeners for a artist.',
		({ mbid, ...query }) => ({
			path: `stats/artist/${segment(mbid)}/listeners`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'statistics.releaseGroupListeners': operation(
		z.strictObject({ mbid, range }),
		r.listeners.or(r.empty),
		'Read the most active listeners for a release-group.',
		({ mbid, ...query }) => ({
			path: `stats/release-group/${segment(mbid)}/listeners`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'feedback.user': operation(
		z.strictObject({
			user,
			metadata: z.boolean().optional(),
			score: choice.optional(),
			...paging,
		}),
		r.feedback,
		'Read love or hate feedback for a user.',
		({ user, ...query }) => ({
			path: `feedback/user/${segment(user)}/get-feedback`,
			query,
		}),
		'read',
	),
	'feedback.recording': operation(
		z.strictObject({ mbid, score: choice.optional(), ...paging }),
		r.feedback,
		'Read love or hate feedback for a recording.',
		({ mbid, ...query }) => ({
			path: `feedback/recording/${segment(mbid)}/get-feedback-mbid`,
			query,
		}),
		'read',
	),
	'feedback.submission': operation(
		z.strictObject({ msid: mbid, score: choice.optional(), ...paging }),
		r.feedback,
		'Read love or hate feedback for a submission.',
		({ msid, ...query }) => ({
			path: `feedback/recording/${segment(msid)}/get-feedback`,
			query,
		}),
		'read',
	),
	'feedback.forRecordings': operation(
		z.strictObject({ user, recording_mbids: mbids }),
		r.feedback,
		'Look up feedback for a batch of MusicBrainz recordings.',
		({ user, ...query }) => ({
			path: `feedback/user/${segment(user)}/get-feedback-for-recordings`,
			query,
		}),
		'read',
	),
	'feedback.submit': operation(
		z.strictObject({
			data: z
				.strictObject({
					recording_mbid: mbid.optional(),
					recording_msid: mbid.optional(),
					score: z.union([choice, z.literal(0)]),
				})
				.refine((d) => !!(d.recording_mbid || d.recording_msid)),
		}),
		r.ok,
		'Set feedback to 1 for love, -1 for hate or 0 to clear.',
		({ data, ...query }) => ({
			path: 'feedback/recording-feedback',
			query,
			method: 'POST',
			body: data,
			auth: true,
		}),
		'destructive',
	),
	'recommendations.recordings': operation(
		z.strictObject({ user, ...paging }),
		r.recommendations.or(r.empty),
		'Read generated recording recommendations and scores.',
		({ user, ...query }) => ({
			path: `cf/recommendation/user/${segment(user)}/recording`,
			query,
			allowEmpty: true,
		}),
		'read',
	),
	'recommendations.feedback': operation(
		z.strictObject({ user, ...paging, rating: text.optional() }),
		r.recommendationFeedback,
		'Read a user’s recommendation feedback.',
		({ user, ...query }) => ({
			path: `recommendation/feedback/user/${segment(user)}`,
			query,
		}),
		'read',
	),
	'popularity.artists': operation(
		z.strictObject({ data: z.strictObject({ artist_mbids: mbids }) }),
		r.artistsCounts,
		'Compare listener and listen counts for artist IDs.',
		({ data, ...query }) => ({
			path: 'popularity/artist',
			query,
			method: 'POST',
			body: data,
		}),
		'read',
	),
	'popularity.recordings': operation(
		z.strictObject({ data: z.strictObject({ recording_mbids: mbids }) }),
		r.recordingsCounts,
		'Compare listener and listen counts for recording IDs.',
		({ data, ...query }) => ({
			path: 'popularity/recording',
			query,
			method: 'POST',
			body: data,
		}),
		'read',
	),
	'popularity.releases': operation(
		z.strictObject({ data: z.strictObject({ release_mbids: mbids }) }),
		r.releasesCounts,
		'Compare listener and listen counts for release IDs.',
		({ data, ...query }) => ({
			path: 'popularity/release',
			query,
			method: 'POST',
			body: data,
		}),
		'read',
	),
	'popularity.releaseGroups': operation(
		z.strictObject({ data: z.strictObject({ release_group_mbids: mbids }) }),
		r.releaseGroupsCounts,
		'Compare listener and listen counts for release-group IDs.',
		({ data, ...query }) => ({
			path: 'popularity/release-group',
			query,
			method: 'POST',
			body: data,
		}),
		'read',
	),
	'popularity.topRecordings': operation(
		z.strictObject({ artistId: mbid }),
		r.top.array(),
		'Read an artist’s most played recordings.',
		({ artistId, ...query }) => ({
			path: `popularity/top-recordings-for-artist/${segment(artistId)}`,
			query,
			auth: true,
		}),
		'read',
	),
	'metadata.lookup': operation(
		z.strictObject({
			artist_name: text,
			recording_name: text,
			release_name: text.optional(),
			metadata: z.boolean().optional(),
		}),
		r.lookup,
		'Match a track name and artist to a MusicBrainz recording. An empty object means no match.',
		({ ...query }) => ({ path: 'metadata/lookup/', query, auth: true }),
		'read',
	),
	'metadata.artists': operation(
		z.strictObject({ artist_mbids: mbids, inc: z.array(text).optional() }),
		r.artistMetadata.array(),
		'Read artist metadata by MusicBrainz ID.',
		({ ...query }) => ({ path: 'metadata/artist/', query }),
		'read',
	),
	'metadata.recordings': operation(
		z.strictObject({ recording_mbids: mbids, inc: z.array(text).optional() }),
		r.metadata,
		'Look up recording metadata keyed by MusicBrainz ID.',
		({ ...query }) => ({ path: 'metadata/recording/', query }),
		'read',
	),
	'metadata.releaseGroups': operation(
		z.strictObject({
			release_group_mbids: mbids,
			inc: z.array(text).optional(),
		}),
		r.metadata,
		'Look up release group metadata keyed by MusicBrainz ID.',
		({ ...query }) => ({ path: 'metadata/release_group/', query }),
		'read',
	),
};
export const listenbrainzEndpoints = {
	account: { verify: operations['account.verify'].endpoint },
	users: {
		search: operations['users.search'].endpoint,
		following: operations['users.following'].endpoint,
		followers: operations['users.followers'].endpoint,
		follow: operations['users.follow'].endpoint,
		unfollow: operations['users.unfollow'].endpoint,
		similar: operations['users.similar'].endpoint,
		compare: operations['users.compare'].endpoint,
		services: operations['users.services'].endpoint,
	},
	listens: {
		list: operations['listens.list'].endpoint,
		count: operations['listens.count'].endpoint,
		playingNow: operations['listens.playingNow'].endpoint,
		latestImport: operations['listens.latestImport'].endpoint,
		updateImport: operations['listens.updateImport'].endpoint,
		submit: operations['listens.submit'].endpoint,
		importListens: operations['listens.importListens'].endpoint,
		playing: operations['listens.playing'].endpoint,
		clearPlaying: operations['listens.clearPlaying'].endpoint,
		delete: operations['listens.delete'].endpoint,
	},
	playlists: {
		list: operations['playlists.list'].endpoint,
		createdFor: operations['playlists.createdFor'].endpoint,
		collaborations: operations['playlists.collaborations'].endpoint,
		recommendations: operations['playlists.recommendations'].endpoint,
		searchUser: operations['playlists.searchUser'].endpoint,
		search: operations['playlists.search'].endpoint,
		get: operations['playlists.get'].endpoint,
		create: operations['playlists.create'].endpoint,
		copy: operations['playlists.copy'].endpoint,
		append: operations['playlists.append'].endpoint,
		insert: operations['playlists.insert'].endpoint,
		move: operations['playlists.move'].endpoint,
		remove: operations['playlists.remove'].endpoint,
		delete: operations['playlists.delete'].endpoint,
	},
	statistics: {
		artists: operations['statistics.artists'].endpoint,
		recordings: operations['statistics.recordings'].endpoint,
		releases: operations['statistics.releases'].endpoint,
		releaseGroups: operations['statistics.releaseGroups'].endpoint,
		activity: operations['statistics.activity'].endpoint,
		eraActivity: operations['statistics.eraActivity'].endpoint,
		artistMap: operations['statistics.artistMap'].endpoint,
		artistActivity: operations['statistics.artistActivity'].endpoint,
		evolution: operations['statistics.evolution'].endpoint,
		hourly: operations['statistics.hourly'].endpoint,
		artistListeners: operations['statistics.artistListeners'].endpoint,
		releaseGroupListeners:
			operations['statistics.releaseGroupListeners'].endpoint,
	},
	charts: {
		artists: operations['charts.artists'].endpoint,
		recordings: operations['charts.recordings'].endpoint,
		releases: operations['charts.releases'].endpoint,
		releaseGroups: operations['charts.releaseGroups'].endpoint,
		activity: operations['charts.activity'].endpoint,
		eraActivity: operations['charts.eraActivity'].endpoint,
		artistMap: operations['charts.artistMap'].endpoint,
		artistActivity: operations['charts.artistActivity'].endpoint,
		evolution: operations['charts.evolution'].endpoint,
	},
	feedback: {
		user: operations['feedback.user'].endpoint,
		recording: operations['feedback.recording'].endpoint,
		submission: operations['feedback.submission'].endpoint,
		forRecordings: operations['feedback.forRecordings'].endpoint,
		submit: operations['feedback.submit'].endpoint,
	},
	recommendations: {
		recordings: operations['recommendations.recordings'].endpoint,
		feedback: operations['recommendations.feedback'].endpoint,
	},
	popularity: {
		artists: operations['popularity.artists'].endpoint,
		recordings: operations['popularity.recordings'].endpoint,
		releases: operations['popularity.releases'].endpoint,
		releaseGroups: operations['popularity.releaseGroups'].endpoint,
		topRecordings: operations['popularity.topRecordings'].endpoint,
	},
	metadata: {
		lookup: operations['metadata.lookup'].endpoint,
		artists: operations['metadata.artists'].endpoint,
		recordings: operations['metadata.recordings'].endpoint,
		releaseGroups: operations['metadata.releaseGroups'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const listenbrainzEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const listenbrainzEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const listenbrainzEndpointInputSchemas = project('input');
export const listenbrainzEndpointOutputSchemas = project('output');
