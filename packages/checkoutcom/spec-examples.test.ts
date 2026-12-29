import examples from './__fixtures__/spec-response-examples.json';
import { getCheckoutComOutputSchema } from './endpoints/openapi-schema';

// Y13: the 2xx examples Checkout.com's reference renders for each operation
// (the spec's own response examples, or the one its property examples make),
// taken from the spec by the generator, parsed with each output schema.
const entries = Object.entries(
	examples as Record<
		string,
		{ explicit: boolean; status: number; body: unknown }
	>,
);

describe('documented response examples', () => {
	it('has one for every operation that documents a JSON answer', () => {
		expect(entries.length).toBe(74);
	});

	it.each(entries)('%s parses with its output schema', (id, example) => {
		const parsed = getCheckoutComOutputSchema(id).safeParse(example.body);
		expect(parsed.error?.issues ?? []).toEqual([]);
	});
});
