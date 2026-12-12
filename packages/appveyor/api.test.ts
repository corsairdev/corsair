import { createCorsair } from 'corsair/core';
import { appveyor } from './index';

const key = process.env.APPVEYOR_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping AppVeyor live tests. Set APPVEYOR_API_KEY to enable them.\n',
	);
(key ? describe : describe.skip)('AppVeyor live API', () => {
	it('lists CI projects', async () => {
		const corsair = createCorsair({ plugins: [appveyor({ key })] });
		expect(await corsair.appveyor.api.projects.list({})).toEqual(
			expect.any(Array),
		);
	});
});
