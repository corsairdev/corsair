import type { z } from 'zod';
import {
	typecastEndpointInputSchemas,
	typecastEndpointOutputSchemas,
	typecastEndpointSchemas,
} from './index';

it('retains operation-specific schema types for account.subscription', () => {
	type Input = z.input<
		(typeof typecastEndpointInputSchemas)['account.subscription']
	>;
	const input: Input = {};
	const data = {
		plan: 'free',
		credits: { plan_credits: 100, used_credits: 20 },
		limits: { concurrency_limit: 1 },
		professional_clone_generations: {},
	};
	expect(
		typecastEndpointSchemas['account.subscription'].input.parse(input),
	).toEqual(input);
	expect(
		typecastEndpointInputSchemas['account.subscription'].parse(input),
	).toEqual(input);
	expect(
		typecastEndpointSchemas['account.subscription'].output.parse(data).credits
			.used_credits,
	).toBe(20);
	expect(
		typecastEndpointOutputSchemas['account.subscription'].parse(data).credits
			.used_credits,
	).toBe(20);
});
