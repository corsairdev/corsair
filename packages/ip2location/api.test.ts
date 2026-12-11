import { makeIp2locationRequest } from './client';
import { LookupResponseSchema } from './endpoints/types';

const KEY = process.env.IP2LOCATION_API_KEY;
const describeLive = KEY ? describe : describe.skip;

if (!KEY) {
	console.warn(
		'IP2LOCATION_API_KEY is not set; the live IP2Location.io suite is skipped',
	);
}

describeLive('IP2Location.io live', () => {
	it('looks up 8.8.8.8 with a key', async () => {
		const response = await makeIp2locationRequest<unknown>(KEY as string, {
			ip: '8.8.8.8',
		});
		const parsed = LookupResponseSchema.parse(response);
		expect(parsed.ip).toBe('8.8.8.8');
		expect(parsed.country_code).toBe('US');
	});

	it('looks up 8.8.8.8 without a key', async () => {
		const response = await makeIp2locationRequest<unknown>('', {
			ip: '8.8.8.8',
		});
		const parsed = LookupResponseSchema.parse(response);
		expect(parsed.ip).toBe('8.8.8.8');
	});
});
