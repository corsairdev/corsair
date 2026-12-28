import { createCorsair } from 'corsair/core';
import { addevent } from './index';

const key = process.env.ADDEVENT_API_KEY;
const enabled = key;
if (!enabled)
	process.stderr.write(
		'Skipping the AddEvent live check. Set ADDEVENT_API_KEY to run it.\n',
	);
(enabled ? it : it.skip)(
	'reads from a real account',
	async () => {
		const app = createCorsair({ plugins: [addevent({ key })] });
		expect(
			await app.addevent.api.calendars.list({ page_size: 1 }),
		).toBeDefined();
	},
	65_000,
);
