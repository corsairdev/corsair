import { createCorsair } from 'corsair/core';
import { jumpseller } from './index';

const login = process.env.JUMPSELLER_LOGIN;
const key = process.env.JUMPSELLER_API_KEY;
const enabled = login && key;
if (!enabled)
	process.stderr.write(
		'Skipping the Jumpseller live check. Set JUMPSELLER_LOGIN, JUMPSELLER_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [jumpseller({ login, key })] });
		expect(await app.jumpseller.api.store.listLanguages({})).toBeDefined();
	},
	65_000,
);
