import { createCorsair } from 'corsair/core';
import { acumbamail } from './index';

const key = process.env.ACUMBAMAIL_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Acumbamail live check. Set ACUMBAMAIL_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [acumbamail({ key })] });
		expect(await app.acumbamail.api.lists.list({})).toBeDefined();
	},
	65_000,
);
