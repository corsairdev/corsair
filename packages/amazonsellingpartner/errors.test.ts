// Amazon's documented error bodies and what reaches the caller. Every body here is the 4xx
// example or static sandbox answer of that operation in Amazon's models
// (github.com/amzn/selling-partner-api-models@d2f82d9): `{ errors: [{ code, message, details }] }`,
// with the Services API's sandbox answering the bare list. Build-only: no live account answered
// these.
import { ApiError } from 'corsair/http';
import { createAmazonSellingPartnerOperation } from './endpoints';
import type { AmazonSellingPartnerContext } from './index';

const KEY = 'Atza|IwEBIK7c3d9f1a0b2e4';

const context = {
	key: KEY,
	options: { region: 'na' },
	keys: {},
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as AmazonSellingPartnerContext;

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

let calls: string[] = [];

// `unknown` because each case answers its own documented JSON body.
function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		calls.push(String(input));
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});
	});
}

beforeEach(() => {
	calls = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function failure(id: string, input?: unknown): Promise<ApiError> {
	const error = await createAmazonSellingPartnerOperation(
		id as Parameters<typeof createAmazonSellingPartnerOperation>[0],
	)(context, (input ?? docs.apiExamples[id]?.args ?? {}) as never).catch(
		(caught: unknown) => caught,
	);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

describe("Amazon's documented errors", () => {
	it.each([
		[
			'actionItems.getActionItem',
			400,
			{
				errors: [
					{
						code: 'InvalidInput',
						message: 'The action item identifier is not valid.',
						details: 'The action item identifier is not valid.',
					},
				],
			},
			// The details repeat the message, so they appear once.
			'Amazon SP-API 400: The action item identifier is not valid. (InvalidInput)',
		],
		[
			'awd.createInbound',
			400,
			{
				errors: [
					{
						code: 'BAD_REQUEST',
						message:
							'Invalid value (`TEST`) passed for `DistributionPackageType`. Valid values are: `CASE`, `PALLET`',
						details: 'This exception is thrown when client inputs are invalid.',
					},
				],
			},
			'Amazon SP-API 400: Invalid value (`TEST`) passed for `DistributionPackageType`. Valid values are: `CASE`, `PALLET` (BAD_REQUEST: This exception is thrown when client inputs are invalid.)',
		],
		[
			// A numeric code repeats the status, so only the details follow.
			'feeds.getFeeds',
			400,
			{
				errors: [
					{
						code: '400',
						message: 'Invalid input',
						details: 'Dates were not provided',
					},
				],
			},
			'Amazon SP-API 400: Invalid input (Dates were not provided)',
		],
		[
			'tracking.getShipmentTracking',
			401,
			{
				errors: [
					{
						code: 'INVALID_AUTHENTICATION_TOKEN',
						message: 'Authentication token is missing or invalid.',
						details:
							'Please provide the valid Authentication token and try again. If the issue persists, please verify your credentials and refer to the API developer guide for troubleshooting.',
					},
				],
			},
			'Amazon SP-API 401: Authentication token is missing or invalid. (INVALID_AUTHENTICATION_TOKEN: Please provide the valid Authentication token and try again. If the issue persists, please verify your credentials and refer to the API developer guide for troubleshooting.)',
		],
		[
			'tracking.getShipmentTracking',
			403,
			{
				errors: [
					{
						code: 'ACCESS_DENIED',
						message:
							"You don't have access to the requested resource or the credentials are invalid.",
						details:
							'Please ensure that you have the required access on the developer portal and try again with valid credentials.',
					},
				],
			},
			"Amazon SP-API 403: You don't have access to the requested resource or the credentials are invalid. (ACCESS_DENIED: Please ensure that you have the required access on the developer portal and try again with valid credentials.)",
		],
		[
			'fbaInboundEligibility.getItemEligibilityPreview',
			401,
			{
				errors: [
					{
						code: 'Unauthorized',
						message: 'Access to requested resource is denied.',
					},
				],
			},
			'Amazon SP-API 401: Access to requested resource is denied. (Unauthorized)',
		],
	])(
		'%s keeps the code, message and details of its documented %i',
		async (id, status, body, message) => {
			answer(status, body);
			const error = await failure(id);
			expect(error.status).toBe(status);
			expect(error.message).toBe(message);
			expect(error.body).toEqual(body);
		},
	);

	it("reads the Services API's bare error list and scrubs the id the call sent", async () => {
		const job = 'invalidJobId-9cb9bc29-3d7d-5e49-5709-efb693d34468';
		answer(422, [
			{
				code: 'InvalidInput',
				message: `No job exist with jobId : ${job}`,
				details: '',
			},
		]);
		const error = await failure('services.setAppointmentFulfillmentData', {
			...docs.apiExamples['services.setAppointmentFulfillmentData']?.args,
			serviceJobId: job,
		});
		expect(error.status).toBe(422);
		expect(error.message).toBe(
			'Amazon SP-API 422: No job exist with jobId : [REDACTED] (InvalidInput)',
		);
		expect(JSON.stringify(error)).not.toContain(job);
	});

	it('reports a refused Restricted Data Token request and stops there', async () => {
		answer(400, {
			errors: [
				{
					code: 'InvalidRequest',
					message: 'Request is missing or has invalid parameters',
					details: 'Resource not provided.',
				},
			],
		});
		const error = await failure('vendorDfOrders.getOrder');
		expect(error.status).toBe(400);
		expect(error.message).toBe(
			'Amazon SP-API 400: Request is missing or has invalid parameters (InvalidRequest: Resource not provided.)',
		);
		// Only the token request went out: the restricted call never runs without its RDT.
		expect(calls).toEqual([
			'https://sellingpartnerapi-na.amazon.com/tokens/2021-03-01/restrictedDataToken',
		]);
	});

	it('names the quota error and its Retry-After hint', async () => {
		jest.useFakeTimers();
		try {
			answer(429, {
				errors: [
					{
						code: 'QuotaExceeded',
						message: 'You have exceeded your rate limit for this operation.',
						details:
							'Retry after the number of seconds specified in the Retry-After header.',
					},
				],
			});
			const pending = failure('financeRemittance.getRemittance');
			await jest.runAllTimersAsync();
			const error = await pending;
			expect(error.status).toBe(429);
			expect(error.message).toBe(
				'Amazon SP-API 429: You have exceeded your rate limit for this operation. (QuotaExceeded: Retry after the number of seconds specified in the Retry-After header.); retry after 1 s',
			);
			// The first try and three retries (1 + 2 + 4 s, under the minute in all).
			expect(calls).toHaveLength(4);
		} finally {
			jest.useRealTimers();
		}
	});
});
