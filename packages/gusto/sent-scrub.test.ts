// The echo scrub after CodeRabbit's deel findings (kit review18): an address the call sent stays caller
// data even on Gusto's own domain, while Gusto's support address stays readable. (The kit's other two
// review18 changes, secret-named headers and record numbers, change nothing Gusto is sent: no Gusto op
// sets a secret header, and its one sent `*_number` field, `phone_number`, is already a secret name.)
// Gusto answers its documented 422 `{ errors: [{ error_key, category, message }] }` shape. Build-only:
// the reason is written in that shape.
import { createGustoOperation } from './endpoints';
import type { GustoContext } from './index';

const context = {
	key: 'gusto-test-token-r18c2e',
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as GustoContext;

afterEach(() => jest.restoreAllMocks());

async function failure(
	id: string,
	input: unknown,
	message: string,
	errorKey: string,
): Promise<Error> {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(
				JSON.stringify({
					errors: [
						{
							error_key: errorKey,
							category: 'invalid_attribute_value',
							message,
						},
					],
				}),
				{ status: 422, headers: { 'content-type': 'application/json' } },
			),
	);
	const error = await createGustoOperation(
		id as Parameters<typeof createGustoOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof Error)) throw new Error(`${id} did not fail`);
	return error;
}

describe('the echo scrub (review18)', () => {
	it("scrubs an address the call sent on Gusto's own domain and keeps Gusto's support address", async () => {
		const error = await failure(
			'employees.create',
			{
				company_id: '42b5333b-ee39-493a-bf7e-f41f2bd67848',
				first_name: 'Linda',
				last_name: 'Kautzer',
				email: 'linda.kautzer@gusto.com',
			},
			'Email linda.kautzer@gusto.com is already used by another employee; write to developer@gusto.com to merge them',
			'email',
		);
		expect(error.message).toBe(
			'Gusto 422: email: Email [email] is already used by another employee; write to developer@gusto.com to merge them (invalid_attribute_value)',
		);
		expect(JSON.stringify(error)).not.toContain('linda.kautzer');
	});
});
