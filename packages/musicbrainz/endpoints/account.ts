import { z } from 'zod';
import type { Request } from '../client';
import { collection } from './resources';

export const mbid = z
	.string()
	.regex(/^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i);
const text = z.string().trim().min(1);
const client = text.max(128).regex(/^[a-zA-Z0-9_.-]+-[a-zA-Z0-9_.]+$/);
export const profile = z.object({
	sub: text,
	profile: z
		.url({ protocol: /^https$/, hostname: /^musicbrainz\.org$/ })
		.optional(),
	metabrainz_user_id: z
		.union([z.int().positive(), z.string().regex(/^\d+$/)])
		.optional(),
});
export const receipt = z.object({ message: z.literal('OK') });

// Server entities.json lists the collection member types and their URL forms.
const plurals = {
	area: 'areas',
	artist: 'artists',
	event: 'events',
	genre: 'genres',
	instrument: 'instruments',
	label: 'labels',
	place: 'places',
	recording: 'recordings',
	release: 'releases',
	'release-group': 'release-groups',
	series: 'series',
	work: 'works',
} as const;
export const memberType = z.enum([
	'area',
	'artist',
	'event',
	'genre',
	'instrument',
	'label',
	'place',
	'recording',
	'release',
	'release-group',
	'series',
	'work',
]);
export const membership = z.strictObject({
	client,
	collection: mbid,
	entity: memberType,
	mbids: z
		.array(mbid)
		.min(1)
		.max(400)
		.refine(
			(values) =>
				new Set(values.map((id) => id.toLowerCase())).size === values.length,
		),
});
export function membersPath(id: string, entity: z.output<typeof memberType>) {
	return 'collection/' + id + '/' + plurals[entity];
}
export function modifyMembership(method: 'PUT' | 'DELETE') {
	return ({
		client,
		collection,
		entity,
		mbids,
	}: z.output<typeof membership>): Request => ({
		method,
		authenticated: true,
		path:
			membersPath(collection, entity) +
			'/' +
			mbids.map((id) => id.toLowerCase()).join(';'),
		query: { client },
	});
}
const count = z.union([z.int().nonnegative(), z.string().regex(/^\d+$/)]);
export const summary = z.object({
	...collection.shape,
	'area-count': count.optional(),
	'artist-count': count.optional(),
	'event-count': count.optional(),
	'genre-count': count.optional(),
	'instrument-count': count.optional(),
	'label-count': count.optional(),
	'place-count': count.optional(),
	'recording-count': count.optional(),
	'release-count': count.optional(),
	'release-group-count': count.optional(),
	'series-count': count.optional(),
	'work-count': count.optional(),
});
export const collectionPage = z.object({
	'collection-count': count,
	'collection-offset': count,
	collections: summary.array(),
});
const named = z.object({ id: mbid, name: text }).array().optional();
const titled = z.object({ id: mbid, title: text }).array().optional();
// The collection serializer omits the member array when the requested page is empty.
export const contents = summary.extend({
	areas: named,
	artists: named,
	events: named,
	genres: named,
	instruments: named,
	labels: named,
	places: named,
	recordings: titled,
	releases: titled,
	'release-groups': titled,
	series: named,
	works: titled,
});

const ratedEntity = z.enum([
	'artist',
	'event',
	'label',
	'place',
	'recording',
	'release-group',
	'work',
]);
const taggedEntity = memberType.exclude(['genre']);
export const ratingId = z.strictObject({ entity: ratedEntity, mbid });
export const tagId = z.strictObject({ entity: taggedEntity, mbid });
export const setRating = ratingId.extend({
	client,
	rating: z.int().min(1).max(100),
});
export const clearRating = ratingId.extend({ client });
export const userRating = z.object({
	'user-rating': z.object({
		value: z
			.union([z.int().min(0).max(100), z.string().regex(/^(?:100|[1-9]?\d)$/)])
			.nullable(),
	}),
});
export const userTags = z.object({
	'user-tags': z.array(z.object({ name: text })),
});

// Avoid control characters, noncharacters and isolated surrogates in XML 1.0.
const tag = text.regex(/^[\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]+$/u);
const uniqueTags = (names: string[]) =>
	new Set(names.map((name) => name.toLowerCase())).size === names.length;
export const vote = tagId.extend({
	client,
	votes: z
		.array(
			z.strictObject({
				name: tag.refine((name) => !name.includes(',')),
				vote: z.enum(['upvote', 'downvote']),
			}),
		)
		.min(1)
		.refine((votes) => uniqueTags(votes.map(({ name }) => name))),
});
export const withdraw = tagId.extend({
	client,
	tags: z.array(tag).min(1).refine(uniqueTags),
});

function submit(
	path: 'rating' | 'tag',
	target: z.output<typeof tagId> & { client: string },
	elements: string,
): Request {
	const { client, entity, mbid } = target;
	// The element name is an enum and the attribute is a validated MBID.
	return {
		method: 'POST',
		authenticated: true,
		path,
		query: { client },
		xml:
			'<metadata xmlns="http://musicbrainz.org/ns/mmd-2.0#">' +
			`<${entity}-list><${entity} id="${mbid}">${elements}</${entity}></${entity}-list>` +
			'</metadata>',
	};
}
export function submitRating(
	target: z.output<typeof clearRating>,
	value: number,
) {
	return submit('rating', target, `<user-rating>${value}</user-rating>`);
}
export function submitTags(
	target: z.output<typeof tagId> & { client: string },
	votes: { name: string; vote: 'upvote' | 'downvote' | 'withdraw' }[],
) {
	// Omitting vote invokes legacy replace-all behavior and can erase other votes.
	const tags = votes.map(({ name, vote }) => {
		const value = name
			.replaceAll('&', '&amp;')
			.replaceAll('<', '&lt;')
			.replaceAll('>', '&gt;');
		return `<user-tag vote="${vote}"><name>${value}</name></user-tag>`;
	});
	return submit(
		'tag',
		target,
		'<user-tag-list>' + tags.join('') + '</user-tag-list>',
	);
}
