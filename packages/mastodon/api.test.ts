import { createCorsair } from 'corsair/core';
import { mastodon } from './index';

const key = process.env.MASTODON_ACCESS_TOKEN;
if (!key)
	process.stderr.write(
		'Skipping Mastodon credential checks. Set MASTODON_ACCESS_TOKEN to enable.\n',
	);
(key ? it : it.skip)(
	'checks the connected account without changing data',
	async () => {
		const api = createCorsair({ plugins: [mastodon({ key })] }).mastodon.api;
		expect((await api.accounts.verify({})).result.id.length).toBeGreaterThan(0);
	},
	90000,
);

const run = process.env.MASTODON_PUBLIC_TESTS === '1';
if (!run)
	process.stderr.write(
		'Skipping public Mastodon reads. Set MASTODON_PUBLIC_TESTS=1 to enable.\n',
	);
(run ? it : it.skip)(
	'reads live public Mastodon resources through Corsair',
	async () => {
		const api = createCorsair({ plugins: [mastodon()] }).mastodon.api;
		expect((await api.server.instance({})).result.domain).toBe(
			'mastodon.social',
		);
		expect((await api.server.rules({})).result.length).toBeGreaterThan(0);
		const account = await api.accounts.lookup({ acct: 'Mastodon' });
		expect((await api.accounts.get({ id: account.result.id })).result.id).toBe(
			account.result.id,
		);
		await api.accounts.statuses({ id: account.result.id, limit: 2 });
		await api.trends.tags({ limit: 2 });
		await api.trends.statuses({ limit: 2 });
		await api.server.emojis({});
	},
	120000,
);
