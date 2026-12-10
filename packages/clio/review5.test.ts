// Review-6 findings applied to Clio: Rails list keys (Y112), whole-word secret keys and the
// letter/digit guard (Y78, Y106), numeric strings in answers (Y13), request formats (Y103) and
// empty 2xx answers (Y105).
import { createClioOperation } from './endpoints';
import type { ClioContext } from './index';

function context(): ClioContext {
	return {
		key: 'clio-test-token-58ae21',
		options: {},
		keys: { get_region: async () => null },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ClioContext;
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

function answer(
	status: number,
	body: unknown,
	contentType = 'application/json; charset=utf-8',
) {
	const urls: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		urls.push(String(input));
		return new Response(
			body === undefined
				? null
				: typeof body === 'string'
					? body
					: JSON.stringify(body),
			{ status, headers: { 'content-type': contentType } },
		);
	});
	return urls;
}

afterEach(() => jest.restoreAllMocks());

describe('lists go out as Rails list keys (Y112)', () => {
	it('sends excluded ids as exclude_ids[]=a&exclude_ids[]=b', async () => {
		const urls = answer(200, { data: [], meta: { paging: {}, records: 0 } });
		await createClioOperation('contacts.list')(context(), {
			exclude_ids: [11, 12],
		});
		expect(urls[0]).toContain('exclude_ids%5B%5D=11&exclude_ids%5B%5D=12');
	});
});

describe('the scrub keeps short codes and punctuation readable (Y78, Y106)', () => {
	it('keeps a two-letter type code and a dashes-only name', async () => {
		answer(422, {
			error: {
				type: 'ValidationError',
				message: 'Code TX for --- is already used',
			},
		});
		const error = await failure(
			createClioOperation('practiceAreas.create')(context(), {
				data: { name: '---', code: 'TX' },
			} as never),
		);
		expect(error.message).toBe(
			'Clio 422: Code TX for --- is already used (ValidationError)',
		);
	});
});

describe('answers take numbers as decimal strings (Y13)', () => {
	it('parses a quantity Clio sends as a string', async () => {
		answer(200, { data: { id: 7, quantity: '1.5' } });
		await expect(
			createClioOperation('activities.get')(context(), {
				id: 7,
				fields: 'id,quantity',
			}),
		).resolves.toMatchObject({ data: { quantity: '1.5' } });
	});
});

describe('request strings keep the spec format (Y103)', () => {
	it('refuses an updated_since that is not a date-time, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createClioOperation('matters.list')(context(), {
				updated_since: 'yesterday',
			}),
		);
		expect(error.message).toContain(
			'updated_since: Invalid input: expected an ISO 8601 date-time (2026-12-10T09:30:00Z)',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});
});

describe('an empty 2xx answer is success (Y105)', () => {
	it('on a read', async () => {
		answer(200, '');
		await expect(
			createClioOperation('matters.list')(context(), {}),
		).resolves.toEqual({ success: true });
	});

	it('on a write', async () => {
		answer(200, '', 'text/plain');
		await expect(
			createClioOperation('contacts.update')(context(), {
				id: 42,
				data: { name: 'Harbor Law LLP' },
			}),
		).resolves.toEqual({ success: true });
	});
});
