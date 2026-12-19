import { createCorsair } from 'corsair/core';
import { trakt } from './index';

const key = process.env.TRAKT_CLIENT_ID;
if (!key)
	process.stderr.write(
		'Skipping Trakt credential checks. Set TRAKT_CLIENT_ID to enable.\n',
	);
(key ? it : it.skip)(
	'checks the connected account without changing data',
	async () => {
		const api = createCorsair({
			plugins: [trakt({ key, accessToken: process.env.TRAKT_ACCESS_TOKEN })],
		}).trakt.api;
		expect(
			(await api.catalog.genres({ type: 'movies' })).result.length,
		).toBeGreaterThan(0);
		await api.movies.trending({ page: 1, limit: 1 });
		if (process.env.TRAKT_ACCESS_TOKEN) await api.users.me({});
		else
			process.stderr.write(
				'Skipping private Trakt read. Set TRAKT_ACCESS_TOKEN with TRAKT_CLIENT_ID.\n',
			);
	},
	90000,
);
