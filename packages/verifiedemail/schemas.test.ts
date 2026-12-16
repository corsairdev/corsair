import type { z } from 'zod';
import {
	verifiedemailEndpointInputSchemas,
	verifiedemailEndpointOutputSchemas,
	verifiedemailEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.entitlements', () => {
	type Input = z.input<
		(typeof verifiedemailEndpointInputSchemas)['account.entitlements']
	>;
	const input: Input = {};
	const data = {
		entitlements: {
			payAsYouGo: { credits: 123, needed: 10 },
			autoVerify: { credits: 200, needed: 0 },
		},
	};
	expect(
		verifiedemailEndpointSchemas['account.entitlements'].input.parse(input),
	).toEqual(input);
	expect(
		verifiedemailEndpointInputSchemas['account.entitlements'].parse(input),
	).toEqual(input);
	expect(
		verifiedemailEndpointSchemas['account.entitlements'].output.parse(data)
			.entitlements.payAsYouGo.credits,
	).toBe(123);
	expect(
		verifiedemailEndpointOutputSchemas['account.entitlements'].parse(data)
			.entitlements.payAsYouGo.credits,
	).toBe(123);
});
