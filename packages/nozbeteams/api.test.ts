import { makeNozbeTeamsRequest } from './client';
import { TeamSchema } from './endpoints/types';

const apiKey = process.env.NOZBETEAMS_API_KEY;

if (!apiKey) {
	console.warn(
		'NOZBETEAMS_API_KEY is unset; skipping the read-only Nozbe Teams live smoke test.',
	);
}

const liveDescribe = apiKey ? describe : describe.skip;

liveDescribe('Nozbe Teams live API smoke', () => {
	it('reads one accessible team without printing credentials', async () => {
		const response = await makeNozbeTeamsRequest('/teams', apiKey ?? '', {
			method: 'GET',
			query: { limit: 1 },
		});
		expect(TeamSchema.array().parse(response)).toBeDefined();
	});
});
