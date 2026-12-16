// Live tests are excluded from the default Jest run and require an explicit
// IPDATACO_API_KEY. They use public sample identifiers and never print the key.
import { makeIpdataCoRequest } from './client';
import {
	AsnLookupResponseSchema,
	IpLookupResponseSchema,
} from './endpoints/types';

const LIVE_KEY = process.env.IPDATACO_API_KEY ?? '';
const describeLive = LIVE_KEY.length > 0 ? describe : describe.skip;

if (LIVE_KEY.length === 0) {
	console.warn('Skipping IPdata.co live tests: IPDATACO_API_KEY is not set.');
}

describeLive('IPdata.co live API (env-gated)', () => {
	it('looks up a public sample IP through the documented OpenAPI route', async () => {
		// Provider JSON is untrusted until the output schema validates it.
		const response: unknown = await makeIpdataCoRequest<unknown>(
			'/v1/{ip}/',
			LIVE_KEY,
			{ path: { ip: '8.8.8.8' }, query: { fields: 'ip,country_code' } },
		);
		const parsed = IpLookupResponseSchema.parse(response);
		expect(parsed.ip).toBe('8.8.8.8');
		expect(parsed.country_code).toBeDefined();
	});

	it('looks up a public sample ASN through the documented OpenAPI route', async () => {
		// Provider JSON is untrusted until the output schema validates it.
		const response: unknown = await makeIpdataCoRequest<unknown>(
			'/v1/{asn}/',
			LIVE_KEY,
			{ path: { asn: 'AS15169' } },
		);
		const parsed = AsnLookupResponseSchema.parse(response);
		expect(parsed.name).toBeDefined();
		expect(parsed.domain).toBeDefined();
	});
});
