// Procore's documented error bodies and what reaches the caller (Y10, Y30, Y51).
// Bodies word for word from Procore's reference: Create Billing Period (404, 422),
// Create Owner Invoice (400), Create/Update Requisition (400, 403), the REST v2
// error schema (developers.procore.com/documentation/error-reference: `{ error:
// { code, message, details: [{ reason_code, message, source }] } }`; the
// reference gives the shape, the values here are ours), and a no-key probe of
// GET /rest/v1.0/me (12-10: 401 `{"error":"Invalid Token"}`). Build-only: no
// live account answered the others.
import { ApiError } from 'corsair/http';
import { createProcoreOperation } from './endpoints';
import type { ProcoreContext } from './index';

const context = {
	key: 'procore-test-token-7d2a41',
	options: {},
	keys: { get_company_id: async () => '8' },
	db: {},
	$getAccountId: async () => '',
	// `unknown` because a test context fills only the fields the endpoints read.
} as unknown as ProcoreContext;

// `unknown` because each case answers its own documented JSON body.
function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(
		async () =>
			new Response(JSON.stringify(body), {
				status,
				headers: { 'content-type': 'application/json' },
			}),
	);
}

afterEach(() => jest.restoreAllMocks());

// `unknown` because the inputs differ per operation.
async function failure(id: string, input: unknown): Promise<ApiError> {
	const error = await createProcoreOperation(
		id as Parameters<typeof createProcoreOperation>[0],
	)(context, input as never).catch((caught: unknown) => caught);
	if (!(error instanceof ApiError)) throw new Error(`${id} did not fail`);
	return error;
}

const BILLING_PERIOD = {
	project_id: 6778,
	billing_period: {
		start_date: '2021-07-01',
		end_date: '2021-07-31',
		due_date: '2021-08-10',
		status: 'open',
	},
};

describe("Procore's documented errors", () => {
	it.each([
		[
			'401 without a valid token (probed)',
			'me.get',
			{},
			401,
			{ error: 'Invalid Token' },
			'Procore 401: Invalid Token',
		],
		[
			'404 Item not found',
			'billingPeriods.create',
			BILLING_PERIOD,
			404,
			{ message: 'Item not found' },
			'Procore 404: Item not found',
		],
		[
			'422 Rails validation map',
			'billingPeriods.create',
			BILLING_PERIOD,
			422,
			{ errors: { due_date: [["can't be blank"]] } },
			"Procore 422: due_date: can't be blank",
		],
		[
			'403 status change blocked by a workflow',
			'requisitionsSubcontractorInvoices.update',
			{ id: 42, project_id: 6778, requisition: { invoice_number: 'INV-7' } },
			403,
			{
				errors: {
					status:
						'The status of this invoice cannot be changed because there is a workflow enabled for this project.',
				},
			},
			'Procore 403: status: The status of this invoice cannot be changed because there is a workflow enabled for this project.',
		],
	])('%s', async (_name, id, input, status, body, message) => {
		answer(status, body);
		const error = await failure(id, input);
		expect(error.status).toBe(status);
		expect(error.message).toBe(message);
	});

	it('keeps a text `errors` reason (400, owner invoice on an unapproved contract)', async () => {
		answer(400, {
			errors:
				'Invoices cannot be added to this Contract because it is not approved.',
		});
		const error = await failure(
			'paymentApplicationsOwnerInvoices.createForPrimeContract',
			{
				prime_contract_id: 31,
				project_id: 6778,
				payment_application: {
					invoice_number: 'INV-7',
					billing_date: '2021-07-31',
				},
			},
		);
		expect(error.message).toBe(
			'Procore 400: Invoices cannot be added to this Contract because it is not approved.',
		);
	});

	it('names nested line item errors (400, over-billed requisition)', async () => {
		answer(400, {
			errors: {
				contract: [
					'This invoice could not be saved because the contract total is over billed. Please adjust your billing amounts.',
				],
				line_items: [
					{
						errors: [
							'This invoice could not be saved because a line item was over billed. Please adjust your billing amount.',
						],
						line_item_change_order_detail_id: 77,
					},
				],
			},
		});
		const error = await failure('requisitionsSubcontractorInvoices.update', {
			id: 42,
			project_id: 6778,
			requisition: { invoice_number: 'INV-7' },
		});
		expect(error.message).toBe(
			'Procore 400: contract: This invoice could not be saved because the contract total is over billed. Please adjust your billing amounts.; line_items: This invoice could not be saved because a line item was over billed. Please adjust your billing amount.',
		);
	});

	it('keeps the REST v2 error code and each detail with its source and reason code', async () => {
		answer(422, {
			error: {
				code: 'UNPROCESSABLE_ENTITY',
				message: 'The request could not be processed',
				details: [
					{
						reason_code: 'INVALID_PARAMETER',
						message: 'per_page must be less than or equal to 100',
						source: 'per_page',
					},
				],
			},
		});
		const error = await failure('submittals.list', {
			company_id: '8',
			project_id: '6778',
			per_page: 10,
		});
		expect(error.message).toBe(
			'Procore 422: The request could not be processed (UNPROCESSABLE_ENTITY); per_page: per_page must be less than or equal to 100 (INVALID_PARAMETER)',
		);
		expect(error.body).toMatchObject({
			error: { code: 'UNPROCESSABLE_ENTITY' },
		});
	});

	it('keeps the v1 reason next to the message', async () => {
		answer(403, {
			code: 403,
			message: 'App is not connected to this company',
			reason: 'app_not_installed',
		});
		const error = await failure('me.get', {});
		expect(error.message).toBe(
			'Procore 403: App is not connected to this company (app_not_installed; 403)',
		);
	});
});
