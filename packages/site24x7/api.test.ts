import type { Site24x7Region } from './auth';
import { createSite24x7Operation } from './endpoints';
import type { Site24x7Context } from './index';

const key = process.env.SITE24X7_ACCESS_TOKEN;
const region = process.env.SITE24X7_REGION as Site24x7Region | undefined;

if (!key)
	process.stderr.write(
		'Skipping Site24x7 live tests. Set SITE24X7_ACCESS_TOKEN to enable them.\n',
	);

(key ? describe : describe.skip)('Site24x7 live API', () => {
	it('returns monitor types from the selected region', async () => {
		const ctx = { key, options: { region }, db: {} } as Site24x7Context;
		expect(
			await createSite24x7Operation('monitorTypes.list')(ctx, {}),
		).toMatchObject({
			code: 0,
			data: expect.any(Array),
		});
	});
});
