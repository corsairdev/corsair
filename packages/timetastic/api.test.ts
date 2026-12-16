import { smoke } from './smoke';

const key = process.env.TIMETASTIC_API_KEY;
if (!key)
	process.stderr.write(
		'Skipping Timetastic live test. Set TIMETASTIC_API_KEY to enable it.\n',
	);
(key ? describe : describe.skip)('Timetastic live API', () => {
	it('reads through a temporary stored account', async () => {
		if (!key) throw new Error('Missing Timetastic test key');
		expect(await smoke(key)).toBeDefined();
	}, 65000);
});
