// BATCH-Y Y106: a sent value with no letter or digit (a space, `-`, `,`, `""`) never reaches the echo
// scrub. Under an id field, a path value or a secret field the scrub matches values of any length, so a
// blank id used to turn the reason into "[REDACTED]can't[REDACTED]be[REDACTED]blank". A real operation
// sends these values under an id field and a person-name field; the vendor answers its documented error
// shape, and the whole message must come back. Build-only: the reason is written in that shape.
import { createRipplingOperation } from './endpoints';
import type { RipplingContext } from './index';

type BlankCase = {
	/** The operation called. */
	id: string;
	/** Its input with `blank` under an id field and a person-name field. */
	// `unknown` because each operation takes its own input.
	input: (blank: string) => unknown;
	status: number;
	// `unknown` because the error body is the vendor's free-form JSON.
	body: unknown;
	/** The whole message, as it is when nothing blank was sent. */
	expected: string;
};

const context = {
	key: 'rippling-test-token-106c4d',
	options: { authType: 'api_key' },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as RipplingContext;

// PATCH /departments/{id}/: the blank goes in the path id and in `name`; Rippling answers its 400 field
// errors keyed by input name (`{ name: [message] }`).
const BLANK: BlankCase = {
	id: 'departments.update',
	input: (blank) => ({
		id: blank,
		name: blank,
	}),
	status: 400,
	body: {
		name: ['Name can\'t be blank - send a value, or leave it out ("").'],
	},
	expected:
		'Rippling 400: name: Name can\'t be blank - send a value, or leave it out ("").',
};

afterEach(() => jest.restoreAllMocks());

async function failure(blank: string): Promise<Error> {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(BLANK.body), {
				status: BLANK.status,
				headers: { 'content-type': 'application/json' },
			}),
	);
	const error = await createRipplingOperation(
		BLANK.id as Parameters<typeof createRipplingOperation>[0],
	)(context, BLANK.input(blank) as never).catch((caught: unknown) => caught);
	if (!(error instanceof Error)) throw new Error(`${BLANK.id} did not fail`);
	return error;
}

describe('a sent value with no letter or digit never reaches the echo scrub (Y106)', () => {
	it.each([' ', '   ', '-', ',', '""', ' - ', '()', '—', '!?'])(
		'keeps the whole reason when %j is sent under an id field and a name field',
		async (blank) => {
			expect((await failure(blank)).message).toBe(BLANK.expected);
		},
	);
});
