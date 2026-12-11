// Review-6 rules (BATCH-Y Y92, Y95, Y97, Y98, Y100) on Procore's own routes.
import { createProcoreOperation } from './endpoints';
import type { ProcoreContext } from './index';

function context(): ProcoreContext {
	return {
		key: 'procore-test-token-7d2a41',
		options: {},
		keys: { get_company_id: async () => '8' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ProcoreContext;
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

function answer(status: number, body: unknown) {
	return jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

describe('writes that act on whatever a filter matches need a filter (Y92)', () => {
	it('refuses to unassign attribute items with no filter, before any request', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('codes.unassignAttributeItemsFromWbs')(context(), {
				company_id: '8',
				project_id: '6778',
			}),
		);
		expect(error.message).toBe(
			'Procore codes.unassignAttributeItemsFromWbs needs a filter (filters): without one it acts on every record',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('counts an empty filter list as no filter', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('codes.assignAttributeItemsToWbs')(context(), {
				company_id: '8',
				project_id: '6778',
				attribute_item_ids: ['41'],
				body_filters: { id: [] },
			} as never),
		);
		expect(error.message).toBe(
			'Procore codes.assignAttributeItemsToWbs needs a filter (filters, body_filters): without one it acts on every record',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('refuses to delete contexts by query with no query', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		const error = await failure(
			createProcoreOperation('context.deleteByQueryParameters')(context(), {
				company_id: '8',
				project_id: '6778',
			}),
		);
		expect(error.message).toContain(
			'needs a filter (context_type, context_type_id',
		);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('sends the call once a filter names the WBS codes', async () => {
		const fetchMock = answer(200, {});
		await createProcoreOperation('codes.unassignAttributeItemsFromWbs')(
			context(),
			{
				company_id: '8',
				project_id: '6778',
				filters: { id: ['1201', '1202'] },
			} as never,
		).catch(() => undefined);
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(String(fetchMock.mock.calls[0]?.[0])).toContain(
			'filters%5Bid%5D%5B%5D=1201&filters%5Bid%5D%5B%5D=1202',
		);
	});
});

describe('an allOf member with only `required` folds into the object (Y95)', () => {
	it('refuses {} and an unknown key, and takes the documented shape', () => {
		jest.isolateModules(() => {
			jest.doMock('./procore-manifest.json', () => {
				const actual = jest.requireActual('./procore-manifest.json');
				return {
					...actual,
					operations: [
						...actual.operations,
						{
							id: 'review.allOfRequired',
							method: 'POST',
							path: '/rest/v1.0/review',
							tag: 'Review',
							summary: 'Review',
							request: 'json',
							response: 'json',
							input: {
								type: 'object',
								required: ['project'],
								properties: {
									project: {
										allOf: [
											{
												type: 'object',
												properties: { name: { type: 'string' } },
											},
											{ required: ['name'] },
										],
									},
								},
							},
						},
					],
				};
			});
			const { getProcoreInputSchema } = require('./endpoints/openapi-schema');
			const schema = getProcoreInputSchema('review.allOfRequired');
			expect(schema.safeParse({ project: {} }).success).toBe(false);
			expect(
				schema.safeParse({ project: { name: 'Tower B', nmae: 'Tower C' } })
					.success,
			).toBe(false);
			expect(schema.safeParse({ project: { name: 'Tower B' } }).success).toBe(
				true,
			);
		});
	});
});

describe("Procore's support address is kept before the scrub (Y97)", () => {
	it('keeps apisupport@procore.com when the caller sent the word procore', async () => {
		answer(422, {
			errors: { subject: ['is reserved; contact apisupport@procore.com'] },
		});
		const error = await failure(
			createProcoreOperation('rfis.create')(context(), {
				project_id: 6778,
				rfi: {
					subject: 'procore',
					assignee_ids: [5447],
					rfi_manager_id: 5447,
					question: { body: 'Which mix does the slab on level 3 take?' },
				},
			} as never),
		);
		expect(error.message).toBe(
			'Procore 422: subject: is reserved; contact apisupport@procore.com',
		);
	});

	it("still masks a person's address at procore.com", async () => {
		answer(422, {
			errors: { base: ['jane.doe@procore.com can not be assigned'] },
		});
		const error = await failure(
			createProcoreOperation('rfis.create')(context(), {
				project_id: 6778,
				rfi: {
					subject: 'Slab mix',
					assignee_ids: [5447],
					rfi_manager_id: 5447,
					question: { body: 'Which mix does the slab on level 3 take?' },
				},
			} as never),
		);
		expect(error.message).toBe(
			'Procore 422: base: [email] can not be assigned',
		);
	});
});

describe('coordinates and amounts are not caller identifiers (Y98)', () => {
	it('keeps the coordinates a GPS position sent', async () => {
		answer(422, {
			errors: {
				base: ['Position 37.7749, -122.4194 is outside the project area'],
			},
		});
		const error = await failure(
			createProcoreOperation('gpsPositions.create')(context(), {
				company_id: 8,
				gps_position: {
					latitude: 37.7749,
					longitude: -122.4194,
					timestamp: '2026-12-10T08:00:00Z',
				},
			}),
		);
		expect(error.message).toBe(
			'Procore 422: base: Position 37.7749, -122.4194 is outside the project area',
		);
	});

	it('keeps an amount and scrubs the budget line item id', async () => {
		answer(422, {
			errors: {
				amount: [
					'40000 is more than budget line item 562817 has left (40,000)',
				],
			},
		});
		const error = await failure(
			createProcoreOperation('manualForecastLineItems.create')(context(), {
				project_id: 6778,
				budget_line_item_id: 562817,
				amount: 40000,
			}),
		);
		expect(error.message).toBe(
			'Procore 422: amount: 40000 is more than budget line item [REDACTED] has left (40,000)',
		);
	});
});

describe('personal identifiers are scrubbed at any length (Y100)', () => {
	it("scrubs a short business register identifier from Procore's reason", async () => {
		answer(422, {
			errors: { 'business_register.identifier': ['42 is not a valid EIN'] },
		});
		const error = await failure(
			createProcoreOperation('projectVendors.create')(context(), {
				project_id: 6778,
				vendor: {
					name: 'Harbor Concrete',
					business_register: { type: 'ein', identifier: '42' },
				},
			} as never),
		);
		expect(error.message).toBe(
			'Procore 422: business_register.identifier: [REDACTED] is not a valid EIN',
		);
	});
});
