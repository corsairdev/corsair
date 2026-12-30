import { smoke } from './smoke';

const key = process.env.HOLIDAYAPI_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping HolidayAPI live test. Set HOLIDAYAPI_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('HolidayAPI live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing HolidayAPI test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
