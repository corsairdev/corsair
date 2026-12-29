import { createCorsair } from 'corsair/core';
import { listenbrainz } from './index';

const key = process.env.LISTENBRAINZ_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping ListenBrainz credential checks. Set LISTENBRAINZ_TOKEN to enable.\n',
	);
(key ? it : it.skip)(
	'checks the connected account without changing data',
	async () => {
		const api = createCorsair({ plugins: [listenbrainz({ key })] }).listenbrainz
			.api;
		expect((await api.account.verify({})).result.valid).toBe(true);
		await api.metadata.lookup({
			artist_name: 'Rick Astley',
			recording_name: 'Never Gonna Give You Up',
		});
	},
	90000,
);

const run = process.env.LISTENBRAINZ_PUBLIC_TESTS === '1';
if (!run)
	process.stderr.write(
		'Skipping public ListenBrainz reads. Set LISTENBRAINZ_PUBLIC_TESTS=1 to enable.\n',
	);
(run ? it : it.skip)(
	'reads live public ListenBrainz resources through Corsair',
	async () => {
		const api = createCorsair({ plugins: [listenbrainz()] }).listenbrainz.api;
		const user = 'rob';
		await api.listens.list({ user, count: 2 });
		await api.listens.playingNow({ user });
		await api.listens.count({ user });
		await api.statistics.artists({ user, count: 2, range: 'week' });
		await api.charts.recordings({ count: 2, range: 'week' });
		await api.playlists.list({ user, count: 2 });
		await api.users.search({ search_term: 'rob' });
		await api.feedback.user({ user, count: 2 });
		await api.popularity.artists({
			data: { artist_mbids: ['a74b1b7f-71a5-4011-9441-dc7410c7388a'] },
		});
	},
	120000,
);
