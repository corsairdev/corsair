import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { request } from '../client';
import type { MusicBrainzContext } from '../index';
import * as account from './account';
import { inputError } from './input-error';
import * as r from './resources';

type Risk = 'read' | 'write' | 'destructive';
type Route<I extends z.ZodType, O extends z.ZodType> = {
	input: I;
	output: r.Page<O>;
	description: string;
	riskLevel: Risk;
	endpoint: CorsairEndpoint<
		MusicBrainzContext,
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
		if (!parsed.success) throw inputError('MusicBrainz', input, parsed.error);
		const options = route(parsed.data);
		const response = await request(ctx.key, options);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid MusicBrainz response. Check the requested resource and response format.'
					: 'Invalid MusicBrainz response. Check the account before resubmitting.',
			);
		return result.data;
	};
	return { input, output, description, riskLevel, endpoint };
}

function segment(value: string | number) {
	return encodeURIComponent(String(value));
}

const { mbid } = account;
const text = z.string().trim().min(1);
const resource = z.httpUrl().refine((value) => {
	if (!URL.canParse(value)) return false;
	const url = new URL(value);
	return !url.username && !url.password;
});
const page = {
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
const types = z
	.array(
		z.enum([
			'album',
			'single',
			'ep',
			'broadcast',
			'other',
			'audio drama',
			'audiobook',
			'compilation',
			'demo',
			'dj-mix',
			'field recording',
			'interview',
			'live',
			'mixtape/street',
			'remix',
			'soundtrack',
			'spokenword',
		]),
	)
	.min(1)
	.optional();
const filters = {
	type: types,
	status: z
		.array(
			z.enum([
				'official',
				'promotion',
				'bootleg',
				'pseudo-release',
				'withdrawn',
				'cancelled',
			]),
		)
		.min(1)
		.optional(),
};
const rel = z.enum([
	'area-rels',
	'artist-rels',
	'event-rels',
	'genre-rels',
	'instrument-rels',
	'label-rels',
	'place-rels',
	'recording-rels',
	'release-rels',
	'release-group-rels',
	'series-rels',
	'url-rels',
	'work-rels',
]);
const relations = rel.array().min(1).optional();
function include<const T extends [string, ...string[]]>(fields: T) {
	return z.array(z.enum(fields).or(rel)).min(1).optional();
}

const operations = {
	'account.me': operation(
		z.strictObject({}),
		account.profile,
		'Verify the connected MusicBrainz editor.',
		() => ({ path: 'oauth2/userinfo', authenticated: true }),
	),
	'collections.listMine': operation(
		z.strictObject({ editor: text, ...page }),
		account.collectionPage,
		'List the connected editor’s collections including private collections and collaborations.',
		(query) => ({
			path: 'collection',
			authenticated: true,
			query: { ...query, inc: 'user-collections' },
		}),
	),
	'collections.forEntity': operation(
		z.strictObject({ entity: account.memberType, mbid, ...page }),
		account.collectionPage,
		'Find collections containing an entity, including accessible private collections.',
		({ entity, mbid, ...query }) => ({
			path: 'collection',
			authenticated: true,
			query: { ...query, [entity]: mbid, inc: 'user-collections' },
		}),
	),
	'collections.getPrivate': operation(
		z.strictObject({ mbid }),
		account.summary,
		'Look up a collection with the connected editor’s access.',
		({ mbid }) => ({ path: 'collection/' + mbid, authenticated: true }),
	),
	'collections.listEntries': operation(
		z.strictObject({ collection: mbid, entity: account.memberType, ...page }),
		account.contents,
		'Browse the members of an accessible collection by its entity type.',
		({ collection, entity, ...query }) => ({
			path: account.membersPath(collection, entity),
			authenticated: true,
			query,
		}),
	),
	'collections.add': operation(
		account.membership,
		account.receipt,
		'Add up to 400 entities to an existing collection.',
		account.modifyMembership('PUT'),
		'write',
	),
	'collections.remove': operation(
		account.membership,
		account.receipt,
		'Remove up to 400 entities from an existing collection.',
		account.modifyMembership('DELETE'),
		'destructive',
	),
	'ratings.get': operation(
		account.ratingId,
		account.userRating,
		'Read the connected editor’s rating for an entity.',
		({ entity, mbid }) => ({
			path: 'rating',
			authenticated: true,
			query: { entity, id: mbid },
		}),
	),
	'ratings.set': operation(
		account.setRating,
		account.receipt,
		'Set an editor rating from 1 to 100.',
		(target) => account.submitRating(target, target.rating),
		'write',
	),
	'ratings.clear': operation(
		account.clearRating,
		account.receipt,
		'Remove the editor’s rating from an entity.',
		(target) => account.submitRating(target, 0),
		'destructive',
	),
	'tags.get': operation(
		account.tagId,
		account.userTags,
		'Read the editor’s tag names for an entity.',
		({ entity, mbid }) => ({
			path: 'tag',
			authenticated: true,
			query: { entity, id: mbid },
		}),
	),
	'tags.vote': operation(
		account.vote,
		account.receipt,
		'Upvote or downvote specific tags without replacing other votes.',
		(target) => account.submitTags(target, target.votes),
		'write',
	),
	'tags.withdraw': operation(
		account.withdraw,
		account.receipt,
		'Withdraw the editor’s votes for specific tags.',
		(target) =>
			account.submitTags(
				target,
				target.tags.map((name) => ({ name, vote: 'withdraw' })),
			),
		'destructive',
	),
	'areas.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.area,
		'Look up a area by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `area/${segment(mbid)}`, query }),
		'read',
	),
	'areas.search': operation(
		z.strictObject({ query: text, ...page }),
		r.areaSearch,
		'Search areas with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'area', query }),
		'read',
	),
	'areas.browse': operation(
		z.strictObject({
			by: z.enum(['collection']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.areaBrowse,
		'Browse areas linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'area',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'artists.get': operation(
		z.strictObject({
			mbid,
			inc: include([
				'aliases',
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'isrcs',
				'media',
				'ratings',
				'recordings',
				'release-groups',
				'releases',
				'tags',
				'various-artists',
				'works',
			]),
			...filters,
		}),
		r.artist,
		'Look up a artist by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `artist/${segment(mbid)}`, query }),
		'read',
	),
	'artists.search': operation(
		z.strictObject({ query: text, ...page }),
		r.artistSearch,
		'Search artists with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'artist', query }),
		'read',
	),
	'artists.browse': operation(
		z.strictObject({
			by: z.enum([
				'area',
				'collection',
				'recording',
				'release',
				'release-group',
				'work',
			]),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.artistBrowse,
		'Browse artists linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'artist',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'events.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.event,
		'Look up a event by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `event/${segment(mbid)}`, query }),
		'read',
	),
	'events.search': operation(
		z.strictObject({ query: text, ...page }),
		r.eventSearch,
		'Search events with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'event', query }),
		'read',
	),
	'events.browse': operation(
		z.strictObject({
			by: z.enum(['area', 'artist', 'collection', 'event', 'place']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.eventBrowse,
		'Browse events linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'event',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'genres.get': operation(
		z.strictObject({ mbid, inc: include(['annotation', 'genres', 'tags']) }),
		r.genre,
		'Look up a genre by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `genre/${segment(mbid)}`, query }),
		'read',
	),
	'instruments.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.instrument,
		'Look up a instrument by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `instrument/${segment(mbid)}`, query }),
		'read',
	),
	'instruments.search': operation(
		z.strictObject({ query: text, ...page }),
		r.instrumentSearch,
		'Search instruments with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'instrument', query }),
		'read',
	),
	'instruments.browse': operation(
		z.strictObject({
			by: z.enum(['collection']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.instrumentBrowse,
		'Browse instruments linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'instrument',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'labels.get': operation(
		z.strictObject({
			mbid,
			inc: include([
				'aliases',
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'media',
				'ratings',
				'releases',
				'tags',
			]),
			...filters,
		}),
		r.label,
		'Look up a label by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `label/${segment(mbid)}`, query }),
		'read',
	),
	'labels.search': operation(
		z.strictObject({ query: text, ...page }),
		r.labelSearch,
		'Search labels with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'label', query }),
		'read',
	),
	'labels.browse': operation(
		z.strictObject({
			by: z.enum(['area', 'collection', 'release']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.labelBrowse,
		'Browse labels linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'label',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'places.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.place,
		'Look up a place by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `place/${segment(mbid)}`, query }),
		'read',
	),
	'places.search': operation(
		z.strictObject({ query: text, ...page }),
		r.placeSearch,
		'Search places with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'place', query }),
		'read',
	),
	'places.browse': operation(
		z.strictObject({
			by: z.enum(['area', 'collection']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.placeBrowse,
		'Browse places linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'place',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'recordings.get': operation(
		z.strictObject({
			mbid,
			inc: include([
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'isrcs',
				'media',
				'ratings',
				'release-groups',
				'releases',
				'tags',
				'work-level-rels',
			]),
			...filters,
		}),
		r.recording,
		'Look up a recording by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `recording/${segment(mbid)}`, query }),
		'read',
	),
	'recordings.search': operation(
		z.strictObject({ query: text, ...page }),
		r.recordingSearch,
		'Search recordings with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'recording', query }),
		'read',
	),
	'recordings.browse': operation(
		z.strictObject({
			by: z.enum(['artist', 'collection', 'release', 'work']),
			mbid,
			...page,
			inc: include([
				'annotation',
				'artist-credits',
				'genres',
				'isrcs',
				'ratings',
				'tags',
			]),
		}),
		r.recordingBrowse,
		'Browse recordings linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'recording',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'releases.get': operation(
		z.strictObject({
			mbid,
			inc: include([
				'annotation',
				'artist-credits',
				'collections',
				'discids',
				'genres',
				'isrcs',
				'labels',
				'media',
				'recording-level-rels',
				'recordings',
				'release-group-level-rels',
				'release-groups',
				'tags',
				'work-level-rels',
			]),
		}),
		r.release,
		'Look up a release by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `release/${segment(mbid)}`, query }),
		'read',
	),
	'releases.search': operation(
		z.strictObject({ query: text, ...page }),
		r.releaseSearch,
		'Search releases with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'release', query }),
		'read',
	),
	'releases.browse': operation(
		z.strictObject({
			by: z.enum([
				'area',
				'artist',
				'collection',
				'label',
				'track',
				'track_artist',
				'recording',
				'release-group',
			]),
			mbid,
			...page,
			inc: include([
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'isrcs',
				'labels',
				'media',
				'recordings',
				'release-groups',
				'tags',
			]),
			...filters,
		}),
		r.releaseBrowse,
		'Browse releases linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'release',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'releaseGroups.get': operation(
		z.strictObject({
			mbid,
			inc: include([
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'media',
				'ratings',
				'releases',
				'tags',
			]),
			...filters,
		}),
		r.releaseGroup,
		'Look up a release group by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `release-group/${segment(mbid)}`, query }),
		'read',
	),
	'releaseGroups.search': operation(
		z.strictObject({ query: text, ...page }),
		r.releaseGroupSearch,
		'Search release groups with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'release-group', query }),
		'read',
	),
	'releaseGroups.browse': operation(
		z.strictObject({
			by: z.enum(['artist', 'collection', 'release']),
			mbid,
			...page,
			inc: include([
				'annotation',
				'artist-credits',
				'genres',
				'ratings',
				'tags',
			]),
			type: types,
			'release-group-status': z.enum(['website-default', 'all']).optional(),
		}),
		r.releaseGroupBrowse,
		'Browse release groups linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'release-group',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'series.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.series,
		'Look up a series by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `series/${segment(mbid)}`, query }),
		'read',
	),
	'series.search': operation(
		z.strictObject({ query: text, ...page }),
		r.seriesSearch,
		'Search series with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'series', query }),
		'read',
	),
	'series.browse': operation(
		z.strictObject({
			by: z.enum(['collection']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'tags']),
		}),
		r.seriesBrowse,
		'Browse series linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'series',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'works.get': operation(
		z.strictObject({
			mbid,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.work,
		'Look up a work by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `work/${segment(mbid)}`, query }),
		'read',
	),
	'works.search': operation(
		z.strictObject({ query: text, ...page }),
		r.workSearch,
		'Search works with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'work', query }),
		'read',
	),
	'works.browse': operation(
		z.strictObject({
			by: z.enum(['artist', 'collection']),
			mbid,
			...page,
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.workBrowse,
		'Browse works linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'work',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'urls.get': operation(
		z.strictObject({ mbid, inc: relations }),
		r.url,
		'Look up a url by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `url/${segment(mbid)}`, query }),
		'read',
	),
	'urls.search': operation(
		z.strictObject({ query: text, ...page }),
		r.urlSearch,
		'Search urls with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'url', query }),
		'read',
	),
	'annotations.search': operation(
		z.strictObject({ query: text, ...page }),
		r.annotationSearch,
		'Search annotations with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'annotation', query }),
		'read',
	),
	'cdStubs.search': operation(
		z.strictObject({ query: text, ...page }),
		r.cdStubSearch,
		'Search cdstubs with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'cdstub', query }),
		'read',
	),
	'tags.search': operation(
		z.strictObject({ query: text, ...page }),
		r.tagSearch,
		'Search tags with a text or fielded Lucene query.',
		({ ...query }) => ({ path: 'tag', query }),
		'read',
	),
	'collections.get': operation(
		z.strictObject({ mbid }),
		r.collection,
		'Look up a collection by MusicBrainz ID.',
		({ mbid, ...query }) => ({ path: `collection/${segment(mbid)}`, query }),
		'read',
	),
	'collections.browse': operation(
		z.strictObject({
			by: z.enum([
				'area',
				'artist',
				'event',
				'label',
				'place',
				'recording',
				'release',
				'release-group',
				'work',
			]),
			mbid,
			...page,
		}),
		r.collectionBrowse,
		'Browse collections linked to a single related entity. Choose its type in by and its ID in mbid.',
		({ by, mbid, ...page }) => ({
			path: 'collection',
			query: { ...page, [by]: mbid },
		}),
		'read',
	),
	'collections.byEditor': operation(
		z.strictObject({ editor: text, ...page }),
		r.collectionBrowse,
		'Find a MusicBrainz editor’s public collections.',
		({ ...query }) => ({ path: 'collection', query }),
		'read',
	),
	'genres.list': operation(
		z.strictObject({ ...page }),
		r.genreList,
		'List genres alphabetically by name.',
		({ ...query }) => ({ path: 'genre/all', query }),
		'read',
	),
	'urls.byResource': operation(
		z.strictObject({ resource, inc: relations }),
		r.url,
		'Look up a public HTTP or HTTPS URL as a MusicBrainz entity.',
		({ ...query }) => ({ path: 'url', query }),
		'read',
	),
	'urls.lookupMany': operation(
		z.strictObject({
			resource: z.array(resource).min(2).max(100),
			inc: relations,
		}),
		r.urlList,
		'Resolve multiple resource URLs. Unknown URLs are omitted.',
		({ ...query }) => ({ path: 'url', query }),
		'read',
	),
	'codes.isrc': operation(
		z.strictObject({
			isrc: z.string().regex(/^[A-Z]{2}[A-Z0-9]{3}\d{7}$/i),
			inc: include([
				'annotation',
				'artist-credits',
				'discids',
				'genres',
				'isrcs',
				'media',
				'ratings',
				'release-groups',
				'releases',
				'tags',
				'work-level-rels',
			]),
		}),
		r.isrc,
		'Find recordings by International Standard Recording Code.',
		({ isrc, ...query }) => ({ path: `isrc/${segment(isrc)}`, query }),
		'read',
	),
	'codes.iswc': operation(
		z.strictObject({
			iswc: z.string().regex(/^T-?\d{3}\.?\d{3}\.?\d{3}-?\d$/i),
			inc: include(['aliases', 'annotation', 'genres', 'ratings', 'tags']),
		}),
		r.workBrowse,
		'Find works by International Standard Musical Work Code.',
		({ iswc, ...query }) => ({ path: `iswc/${segment(iswc)}`, query }),
		'read',
	),
	'codes.disc': operation(
		z.strictObject({
			limit: z.int().min(1).max(25).optional(),
			offset: page.offset,
			discId: z
				.string()
				.regex(/^[a-zA-Z0-9._-]{27}-$/)
				.refine((id) => /[A-Za-z0-9]/.test(id)),
			inc: include([
				'annotation',
				'artist-credits',
				'collections',
				'discids',
				'genres',
				'isrcs',
				'labels',
				'media',
				'recording-level-rels',
				'recordings',
				'release-group-level-rels',
				'release-groups',
				'tags',
				'work-level-rels',
			]),
		}),
		r.disc,
		'Match a MusicBrainz disc ID to releases. Exclude user-submitted CD stubs.',
		({ discId, ...query }) => ({
			path: 'discid/' + segment(discId),
			query: { ...query, cdstubs: 'no' },
		}),
		'read',
	),
};
export const musicbrainzEndpoints = {
	areas: {
		get: operations['areas.get'].endpoint,
		search: operations['areas.search'].endpoint,
		browse: operations['areas.browse'].endpoint,
	},
	artists: {
		get: operations['artists.get'].endpoint,
		search: operations['artists.search'].endpoint,
		browse: operations['artists.browse'].endpoint,
	},
	events: {
		get: operations['events.get'].endpoint,
		search: operations['events.search'].endpoint,
		browse: operations['events.browse'].endpoint,
	},
	genres: {
		get: operations['genres.get'].endpoint,
		list: operations['genres.list'].endpoint,
	},
	instruments: {
		get: operations['instruments.get'].endpoint,
		search: operations['instruments.search'].endpoint,
		browse: operations['instruments.browse'].endpoint,
	},
	labels: {
		get: operations['labels.get'].endpoint,
		search: operations['labels.search'].endpoint,
		browse: operations['labels.browse'].endpoint,
	},
	places: {
		get: operations['places.get'].endpoint,
		search: operations['places.search'].endpoint,
		browse: operations['places.browse'].endpoint,
	},
	recordings: {
		get: operations['recordings.get'].endpoint,
		search: operations['recordings.search'].endpoint,
		browse: operations['recordings.browse'].endpoint,
	},
	releases: {
		get: operations['releases.get'].endpoint,
		search: operations['releases.search'].endpoint,
		browse: operations['releases.browse'].endpoint,
	},
	releaseGroups: {
		get: operations['releaseGroups.get'].endpoint,
		search: operations['releaseGroups.search'].endpoint,
		browse: operations['releaseGroups.browse'].endpoint,
	},
	series: {
		get: operations['series.get'].endpoint,
		search: operations['series.search'].endpoint,
		browse: operations['series.browse'].endpoint,
	},
	works: {
		get: operations['works.get'].endpoint,
		search: operations['works.search'].endpoint,
		browse: operations['works.browse'].endpoint,
	},
	urls: {
		get: operations['urls.get'].endpoint,
		search: operations['urls.search'].endpoint,
		byResource: operations['urls.byResource'].endpoint,
		lookupMany: operations['urls.lookupMany'].endpoint,
	},
	annotations: { search: operations['annotations.search'].endpoint },
	cdStubs: { search: operations['cdStubs.search'].endpoint },
	account: { me: operations['account.me'].endpoint },
	ratings: {
		get: operations['ratings.get'].endpoint,
		set: operations['ratings.set'].endpoint,
		clear: operations['ratings.clear'].endpoint,
	},
	tags: {
		search: operations['tags.search'].endpoint,
		get: operations['tags.get'].endpoint,
		vote: operations['tags.vote'].endpoint,
		withdraw: operations['tags.withdraw'].endpoint,
	},
	collections: {
		listMine: operations['collections.listMine'].endpoint,
		forEntity: operations['collections.forEntity'].endpoint,
		getPrivate: operations['collections.getPrivate'].endpoint,
		listEntries: operations['collections.listEntries'].endpoint,
		add: operations['collections.add'].endpoint,
		remove: operations['collections.remove'].endpoint,
		get: operations['collections.get'].endpoint,
		browse: operations['collections.browse'].endpoint,
		byEditor: operations['collections.byEditor'].endpoint,
	},
	codes: {
		isrc: operations['codes.isrc'].endpoint,
		iswc: operations['codes.iswc'].endpoint,
		disc: operations['codes.disc'].endpoint,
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
export const musicbrainzEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const musicbrainzEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const musicbrainzEndpointInputSchemas = project('input');
export const musicbrainzEndpointOutputSchemas = project('output');
