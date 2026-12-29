import { createCorsair } from 'corsair/core';
import { fieldpulse } from './index';

const key = process.env.FIELDPULSE_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping FieldPulse live read. Set FIELDPULSE_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'checks a real account with the read-only Connect operation',
	async () => {
		const app = createCorsair({ plugins: [fieldpulse({ key })] });
		expect(await app.fieldpulse.api.jobs.list({})).toBeDefined();
	},
	65000,
);
