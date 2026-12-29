import { createCorsair } from 'corsair/core';
import { lichess } from './index';

const key = process.env.LICHESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Lichess credential checks. Set LICHESS_TOKEN to enable.\n',
	);
(key ? it : it.skip)(
	'checks the connected account without changing data',
	async () => {
		const api = createCorsair({ plugins: [lichess({ key })] }).lichess.api;
		expect((await api.account.me({})).result.id.length).toBeGreaterThan(0);
	},
	90000,
);

const run = process.env.LICHESS_PUBLIC_TESTS === '1';
if (!run)
	process.stderr.write(
		'Skipping public Lichess reads. Set LICHESS_PUBLIC_TESTS=1 to enable.\n',
	);
(run ? it : it.skip)(
	'reads live public Lichess resources through Corsair',
	async () => {
		const api = createCorsair({ plugins: [lichess()] }).lichess.api;
		const username = 'thibault';
		expect((await api.players.get({ username })).result.id).toBe(username);
		await api.players.ratings({ username });
		await api.players.performance({ username, perf: 'rapid' });
		await api.players.top({ nb: 3, perfType: 'blitz' });
		await api.teams.get({ teamId: 'lichess-swiss' });
		await api.teams.popular({ page: 1 });
		await api.fide.get({ playerId: 35009192 });
		await api.arenas.schedule({});
	},
	120000,
);
