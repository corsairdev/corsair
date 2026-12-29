import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { musicbrainz } from './index';

const run = process.env.MUSICBRAINZ_PUBLIC_TESTS === '1';
if (!run)
	process.stderr.write(
		'Skipping public MusicBrainz reads. Set MUSICBRAINZ_PUBLIC_TESTS=1 to enable.\n',
	);
const api = createCorsair({ plugins: [musicbrainz()] }).musicbrainz.api;
const mbid = '5b11f4ce-a62d-471e-81fc-a69a8278c7da';

// The live server signals transient overload with HTTP 503 and Retry-After.
// Retry only these read-only smoke checks and keep the provider's delay.
async function read<T>(action: () => Promise<T>): Promise<T> {
	for (let attempt = 0; ; attempt++) {
		try {
			return await action();
		} catch (error) {
			if (!(error instanceof ApiError) || error.status !== 503 || attempt >= 2)
				throw error;
			await new Promise((resolve) =>
				setTimeout(
					resolve,
					Math.max(4000 * (attempt + 1), error.retryAfter ?? 0),
				),
			);
		}
	}
}
(run ? it : it.skip)(
	'reads artist and release metadata from MusicBrainz through Corsair',
	async () => {
		const artist = await read(() =>
			api.artists.get({ mbid, inc: ['aliases', 'url-rels'] }),
		);
		expect(artist.result.id).toBe(mbid);
		const groups = await read(() =>
			api.releaseGroups.browse({ by: 'artist', mbid, limit: 2 }),
		);
		expect(groups.result['release-groups'].length).toBeGreaterThan(0);
		await read(() =>
			api.releases.browse({
				by: 'artist',
				mbid,
				limit: 2,
				inc: ['artist-credits', 'media'],
			}),
		);
		expect(
			(await read(() => api.genres.list({ limit: 2 }))).result.genres.length,
		).toBe(2);
	},
	120000,
);
(run ? it : it.skip)(
	'resolves standard identifiers from the MusicBrainz reference examples',
	async () => {
		const works = await read(() => api.codes.iswc({ iswc: 'T-101.690.320-9' }));
		expect(works.result.works.length).toBeGreaterThan(0);
		await read(() => api.codes.isrc({ isrc: 'JPB600760301' }));
		await read(() =>
			api.codes.disc({ discId: 'I5l9cCSFccLKFEKS.7wqSZAorPU-' }),
		);
	},
	90000,
);
const search = process.env.MUSICBRAINZ_SEARCH_TESTS === '1';
if (!search)
	process.stderr.write(
		'Skipping MusicBrainz search index. Set MUSICBRAINZ_SEARCH_TESTS=1 to enable.\n',
	);
(search ? it : it.skip)(
	'queries the artist and recording search index',
	async () => {
		const artists = await read(() =>
			api.artists.search({ query: 'Nirvana', limit: 2 }),
		);
		expect(artists.result.artists.length).toBeGreaterThan(0);
		await read(() =>
			api.recordings.search({ query: 'isrc:JPB600760301', limit: 1 }),
		);
	},
	90000,
);

const authenticated =
	process.env.MUSICBRAINZ_AUTH_TESTS === '1' &&
	process.env.MUSICBRAINZ_ACCESS_TOKEN;
if (!authenticated)
	process.stderr.write(
		'Skipping MusicBrainz profile. Set MUSICBRAINZ_AUTH_TESTS=1 and MUSICBRAINZ_ACCESS_TOKEN with profile scope.\n',
	);
(authenticated ? it : it.skip)(
	'verifies the connected MusicBrainz editor without returning profile data in assertions',
	async () => {
		const connected = createCorsair({
			plugins: [musicbrainz({ key: process.env.MUSICBRAINZ_ACCESS_TOKEN })],
		});
		const { result } = await connected.musicbrainz.api.account.me({});
		expect(result.sub.length > 0).toBe(true);
	},
	60000,
);
