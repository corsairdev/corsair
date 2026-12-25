import { createCorsair } from 'corsair/core';
import { fathomanalytics } from './index';

const key = process.env.FATHOMANALYTICS_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the Fathom Analytics live check. Set FATHOMANALYTICS_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [fathomanalytics({ key })] });
		expect(await app.fathomanalytics.api.account.getToken({})).toBeDefined();
	},
	65_000,
);
