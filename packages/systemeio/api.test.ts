import { createCorsair } from 'corsair/core';
import { systemeio } from './index';

const key = process.env.SYSTEMEIO_API_KEY;

const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping Systemeio live read. Set SYSTEMEIO_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [systemeio({ key })] });
		expect(await app.systemeio.api.tags.list({})).toBeDefined();
	},
	65000,
);
