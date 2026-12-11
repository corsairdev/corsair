// BATCH-Y Y106: a sent value with no letter or digit (a space, `-`, `,`, `""`) never reaches the echo
// scrub. Under an id field, a path value or a secret field the scrub matches values of any length, so a
// blank id used to turn the reason into "[REDACTED]can't[REDACTED]be[REDACTED]blank". A real operation
// sends these values under an id field and a person-name field; the vendor answers its documented error
// shape, and the whole message must come back. Build-only: the reason is written in that shape.
import { createDeelOperation } from './endpoints';
import type { DeelContext } from './index';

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
	key: 'deel-test-token-5e0c71',
	authType: 'api_key',
	options: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as DeelContext;

// PATCH /ats/candidates/{candidate_id}: the blank goes in the path id and in `data.first_name`; Deel
// answers its 400 `{ request: { code }, errors: [{ message, path }] }` validation shape.
const BLANK: BlankCase = {
	id: 'atsCandidates.update',
	input: (blank) => ({
		candidate_id: blank,
		data: { first_name: blank, last_name: 'Okafor' },
	}),
	status: 400,
	body: {
		request: {
			method: 'PATCH',
			status: 400,
			source: 'rest',
			code: 'VALIDATION_ERROR',
		},
		errors: [
			{
				message:
					'First name can\'t be blank - send a value, or leave it out ("").',
				path: 'data.first_name',
			},
		],
	},
	expected:
		'Deel 400: data.first_name: First name can\'t be blank - send a value, or leave it out (""). (VALIDATION_ERROR)',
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
	const error = await createDeelOperation(
		BLANK.id as Parameters<typeof createDeelOperation>[0],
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
