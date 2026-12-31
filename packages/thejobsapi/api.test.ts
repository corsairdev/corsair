import { makeThejobsapiRequest } from './client';
import {
	JobsSearchResponseSchema,
	StatsGetResponseSchema,
} from './endpoints/types';

// Live calls count against the plan: one request for the stats, and one
// request plus one job for the search. Get a key at
// https://thejobsapi.com/dashboard/keys (14-day free trial, no card).
const KEY = process.env.THEJOBSAPI_KEY;
const describeLive = KEY ? describe : describe.skip;

if (!KEY) {
	console.warn(
		'THEJOBSAPI_KEY is not set; the live The Jobs API suite is skipped',
	);
}

describeLive('The Jobs API live', () => {
	it('reads the stats of one country', async () => {
		// `unknown` until the response schema parses it: untrusted provider JSON.
		const response = await makeThejobsapiRequest<unknown>(
			'/v1/stats',
			KEY as string,
			{ country: 'CA' },
		);
		const parsed = StatsGetResponseSchema.parse(response);
		expect(parsed.country).toBe('CA');
	});

	it('searches one job', async () => {
		// `unknown` until the response schema parses it: untrusted provider JSON.
		const response = await makeThejobsapiRequest<unknown>(
			'/v1/jobs',
			KEY as string,
			{ country: 'US', limit: 1 },
		);
		const parsed = JobsSearchResponseSchema.parse(response);
		expect(parsed.jobs.length).toBeLessThanOrEqual(1);
	});
});
