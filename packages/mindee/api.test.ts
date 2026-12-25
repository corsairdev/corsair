import { createCorsair } from 'corsair/core';
import { mindee } from './index';

const key = process.env.MINDEE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Mindee live check. Set MINDEE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [mindee({ key })] });
		expect(await app.mindee.api.models.list({ per_page: 1 })).toBeDefined();
	},
	65_000,
);
