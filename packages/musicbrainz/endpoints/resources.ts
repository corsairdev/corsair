import { z } from 'zod';
export function page<O extends z.ZodType>(result: O) {
	return z.object({ result });
}
export type Page<O extends z.ZodType> = ReturnType<typeof page<O>>;

const str = z.string(),
	id = str.min(1),
	number = z.union([z.number(), str.regex(/^-?\d+(?:\.\d+)?$/)]),
	obj = z.looseObject;
const credit = obj({
	name: str.optional(),
	joinphrase: str.optional(),
	artist: obj({ id, name: str, 'sort-name': str.nullish() }),
});
const ref = obj({ id, name: str.optional(), title: str.optional() });
const relation = obj({
	type: str,
	'target-type': str.nullish(),
	direction: str.optional(),
	attributes: str.array().optional(),
	artist: ref.nullish(),
	recording: ref.nullish(),
	work: ref.nullish(),
	url: obj({ id, resource: str }).nullish(),
});
const common = {
	id,
	score: number.optional(),
	disambiguation: str.nullish(),
	type: str.nullish(),
	'type-id': str.nullish(),
	annotation: str.nullish(),
	aliases: obj({ name: str, locale: str.nullish() }).array().nullish(),
	tags: obj({ name: str, count: number.optional() }).array().nullish(),
	genres: obj({ id, name: str, count: number.optional() }).array().nullish(),
	rating: obj({
		value: number.nullable(),
		'votes-count': number.optional(),
	}).nullish(),
	relations: relation.array().nullish(),
	'life-span': obj({
		begin: str.nullish(),
		end: str.nullish(),
		ended: z.boolean().nullish(),
	}).nullish(),
};
const named = { ...common, name: str, 'sort-name': str.nullish() };
const musical = {
	...common,
	title: str,
	'artist-credit': credit.array().nullish(),
	'first-release-date': str.nullish(),
};
export const area = obj({
	...named,
	'iso-3166-1-codes': str.array().nullish(),
});
export const artist = obj({
	...named,
	country: str.nullish(),
	gender: str.nullish(),
	area: ref.nullish(),
	recordings: ref.array().nullish(),
	releases: ref.array().nullish(),
	'release-groups': ref.array().nullish(),
	works: ref.array().nullish(),
});
export const event = obj({
	...named,
	cancelled: z.boolean().nullish(),
	time: str.nullish(),
	setlist: str.nullish(),
});
export const instrument = obj({ ...named, description: str.nullish() });
export const genre = obj(named);
export const series = obj(named);
export const label = obj({
	...named,
	'label-code': number.nullish(),
	area: ref.nullish(),
	country: str.nullish(),
	releases: ref.array().nullish(),
});
export const place = obj({
	...named,
	area: ref.nullish(),
	address: str.nullish(),
});
export const recording = obj({
	...musical,
	length: number.nullish(),
	video: z.boolean().nullish(),
	isrcs: z
		.union([str, obj({ id })])
		.array()
		.nullish(),
	releases: ref.array().nullish(),
});
const track = obj({
	id,
	number: str,
	position: number,
	length: number.nullish(),
	title: str.nullish(),
	recording: ref.nullish(),
});
const medium = obj({
	format: str.nullish(),
	position: number.optional(),
	title: str.nullish(),
	'track-count': number.optional(),
	tracks: track.array().nullish(),
	discs: obj({ id, sectors: number.optional() }).array().nullish(),
});
export const release = obj({
	...musical,
	status: str.nullish(),
	barcode: str.nullish(),
	date: str.nullish(),
	country: str.nullish(),
	media: medium.array().nullish(),
	'release-group': ref.nullish(),
	'label-info': obj({ label: ref.nullish(), 'catalog-number': str.nullish() })
		.array()
		.nullish(),
});
export const releaseGroup = obj({
	...musical,
	'primary-type': str.nullish(),
	'secondary-types': str.array().nullish(),
	releases: ref.array().nullish(),
});
export const work = obj({
	...common,
	title: str,
	iswcs: str.array().nullish(),
	languages: str.array().nullish(),
});
export const collection = obj({
	id,
	name: str,
	editor: str,
	'entity-type': str.optional(),
	type: str.nullish(),
	'release-count': number.optional(),
});
export const url = obj({ ...common, resource: str });
export const annotation = obj({
	entity: id,
	name: str,
	type: str,
	text: str,
	score: number.optional(),
});
export const cdStub = obj({
	id,
	title: str,
	artist: str.nullish(),
	barcode: str.nullish(),
	score: number.optional(),
});
export const tag = obj({ name: str, score: number.optional() });
const search = { created: str.optional(), count: number, offset: number };
export const genreList = obj({
	'genre-count': number,
	'genre-offset': number,
	genres: genre.array(),
});
export const urlList = obj({
	'url-count': number,
	'url-offset': number,
	urls: url.array(),
});
export const isrc = obj({ isrc: str, recordings: recording.array() });
export const disc = obj({
	id,
	sectors: number.optional(),
	releases: release.array(),
});
export const areaSearch = obj({ ...search, areas: area.array() });
export const areaBrowse = obj({
	'area-count': number,
	'area-offset': number,
	areas: area.array(),
});
export const artistSearch = obj({ ...search, artists: artist.array() });
export const artistBrowse = obj({
	'artist-count': number,
	'artist-offset': number,
	artists: artist.array(),
});
export const eventSearch = obj({ ...search, events: event.array() });
export const eventBrowse = obj({
	'event-count': number,
	'event-offset': number,
	events: event.array(),
});
export const instrumentSearch = obj({
	...search,
	instruments: instrument.array(),
});
export const instrumentBrowse = obj({
	'instrument-count': number,
	'instrument-offset': number,
	instruments: instrument.array(),
});
export const labelSearch = obj({ ...search, labels: label.array() });
export const labelBrowse = obj({
	'label-count': number,
	'label-offset': number,
	labels: label.array(),
});
export const placeSearch = obj({ ...search, places: place.array() });
export const placeBrowse = obj({
	'place-count': number,
	'place-offset': number,
	places: place.array(),
});
export const recordingSearch = obj({
	...search,
	recordings: recording.array(),
});
export const recordingBrowse = obj({
	'recording-count': number,
	'recording-offset': number,
	recordings: recording.array(),
});
export const releaseSearch = obj({ ...search, releases: release.array() });
export const releaseBrowse = obj({
	'release-count': number,
	'release-offset': number,
	releases: release.array(),
});
export const releaseGroupSearch = obj({
	...search,
	'release-groups': releaseGroup.array(),
});
export const releaseGroupBrowse = obj({
	'release-group-count': number,
	'release-group-offset': number,
	'release-groups': releaseGroup.array(),
});
export const seriesSearch = obj({ ...search, series: series.array() });
export const seriesBrowse = obj({
	'series-count': number,
	'series-offset': number,
	series: series.array(),
});
export const workSearch = obj({ ...search, works: work.array() });
export const workBrowse = obj({
	'work-count': number,
	'work-offset': number,
	works: work.array(),
});
export const urlSearch = obj({ ...search, urls: url.array() });
export const annotationSearch = obj({
	...search,
	annotations: annotation.array(),
});
export const cdStubSearch = obj({ ...search, cdstubs: cdStub.array() });
export const tagSearch = obj({ ...search, tags: tag.array() });
export const collectionBrowse = obj({
	'collection-count': number,
	'collection-offset': number,
	collections: collection.array(),
});
