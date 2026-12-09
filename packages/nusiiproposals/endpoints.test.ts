import * as core from 'corsair/core';
import { ApiError } from 'corsair/http';
import { makeNusiiProposalsRequest } from './client';
import {
	accountMe,
	clientCreate,
	clientDelete,
	clientGet,
	clientsList,
	clientUpdate,
	currenciesList,
	lineItemCreate,
	lineItemDelete,
	lineItemGet,
	lineItemsList,
	lineItemUpdate,
	localesList,
	pdfPageSizesList,
	proposalActivitiesList,
	proposalActivityGet,
	proposalArchive,
	proposalCreate,
	proposalDelete,
	proposalGet,
	proposalSend,
	proposalsList,
	proposalUpdate,
	sectionCreate,
	sectionDelete,
	sectionGet,
	sectionLineItemUpdate,
	sectionsList,
	sectionUpdate,
	taxCreate,
	taxDelete,
	taxesList,
	taxUpdate,
	templateGet,
	templatesList,
	themesList,
	usersList,
} from './endpoints/api';
import type { NusiiProposalsContext } from './index';

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => ({ makeNusiiProposalsRequest: jest.fn() }));

const mockedRequest = jest.mocked(makeNusiiProposalsRequest);

function buildContext(): NusiiProposalsContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: 'test-api-key',
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve('test-api-key'),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
}

const ctx = buildContext();

const clientPageResponse = {
	data: [
		{
			id: '12',
			type: 'clients',
			attributes: {
				email: 'private@example.com',
				name: 'Alex',
				surname: null,
				full_name: 'Alex',
				business: null,
				web: null,
				currency: 'USD',
				locale: 'en',
				time_zone: null,
				pdf_page_size: 'A4',
				notes: null,
				client_role: null,
				telephone: null,
				address: null,
				city: null,
				postcode: null,
				country: null,
				state: null,
				created_at: '2026-12-01T00:00:00Z',
			},
		},
	],
	meta: {
		current_page: 1,
		next_page: null,
		prev_page: null,
		total_pages: 1,
		total_count: 1,
	},
};

type ExpectedRequest = {
	method: 'GET' | 'POST' | 'PUT' | 'DELETE';
	path: string;
	body?: object;
	query?: Record<
		string,
		string | number | boolean | Array<string | number> | undefined
	>;
};

// Route assertions do not inspect endpoint responses, so their result stays unknown.
async function assertRequest(
	call: () => Promise<unknown>,
	expected: ExpectedRequest,
): Promise<void> {
	mockedRequest.mockReset();
	mockedRequest.mockRejectedValue(new Error('stop after request assertion'));
	await expect(call()).rejects.toThrow('stop after request assertion');
	expect(mockedRequest).toHaveBeenCalledTimes(1);
	const request = mockedRequest.mock.calls[0];
	expect(request?.[0]).toBe(expected.path);
	expect(request?.[1]).toBe(ctx.key);
	expect(request?.[2]?.method).toBe(expected.method);
	if (expected.body === undefined) {
		expect(request?.[2]?.body).toBeUndefined();
	} else {
		expect(request?.[2]?.body).toEqual(expected.body);
	}
	if (expected.query !== undefined) {
		expect(request?.[2]?.query).toMatchObject(expected.query);
	}
}

describe('Nusii endpoint routes', () => {
	it('GET account profile', () =>
		assertRequest(() => accountMe(ctx, {}), {
			method: 'GET',
			path: '/account/me',
		}));

	it('lists clients with search filters and pagination', () =>
		assertRequest(() => clientsList(ctx, { query: 'Acme', page: 2, per: 10 }), {
			method: 'GET',
			path: '/clients',
			query: { query: 'Acme', page: 2, per: 10 },
		}));
	it('gets a client using its path ID', () =>
		assertRequest(() => clientGet(ctx, { id: 12 }), {
			method: 'GET',
			path: '/clients/12',
		}));
	it('creates a client using the documented resource wrapper', () =>
		assertRequest(
			() => clientCreate(ctx, { email: 'alex@example.com', name: 'Alex' }),
			{
				method: 'POST',
				path: '/clients',
				body: { client: { email: 'alex@example.com', name: 'Alex' } },
			},
		));
	it('updates a client using its path ID and resource wrapper', () =>
		assertRequest(
			() => clientUpdate(ctx, { id: 12, client: { name: 'Alexandra' } }),
			{
				method: 'PUT',
				path: '/clients/12',
				body: { client: { name: 'Alexandra' } },
			},
		));
	it('deletes a client using its path ID', () =>
		assertRequest(() => clientDelete(ctx, { id: 12 }), {
			method: 'DELETE',
			path: '/clients/12',
		}));

	it('lists currencies', () =>
		assertRequest(() => currenciesList(ctx, {}), {
			method: 'GET',
			path: '/currencies',
		}));
	it('lists locales', () =>
		assertRequest(() => localesList(ctx, {}), {
			method: 'GET',
			path: '/locales',
		}));
	it('lists PDF page sizes', () =>
		assertRequest(() => pdfPageSizesList(ctx, {}), {
			method: 'GET',
			path: '/pdf_page_sizes',
		}));

	it('lists proposals with documented filters and page controls', () =>
		assertRequest(
			() =>
				proposalsList(ctx, {
					status: 'draft',
					expires_at_after: '2026-01-01',
					recipient_emails: 'alex@example.com',
					page: 1,
					per: 25,
				}),
			{
				method: 'GET',
				path: '/proposals',
				query: {
					status: 'draft',
					expires_at_after: '2026-01-01',
					recipient_emails: 'alex@example.com',
					page: 1,
					per: 25,
				},
			},
		));
	it('gets a proposal using its path ID', () =>
		assertRequest(() => proposalGet(ctx, { id: 126 }), {
			method: 'GET',
			path: '/proposals/126',
		}));
	it('creates a proposal with its documented resource wrapper', () =>
		assertRequest(
			() => proposalCreate(ctx, { title: 'Website redesign', client_id: 12 }),
			{
				method: 'POST',
				path: '/proposals',
				body: { proposal: { title: 'Website redesign', client_id: 12 } },
			},
		));
	it('updates proposal fields without changing the route wrapper', () =>
		assertRequest(
			() =>
				proposalUpdate(ctx, { id: 126, proposal: { title: 'Updated title' } }),
			{
				method: 'PUT',
				path: '/proposals/126',
				body: { title: 'Updated title' },
			},
		));
	it('archives a proposal with an empty body', () =>
		assertRequest(() => proposalArchive(ctx, { id: 126 }), {
			method: 'PUT',
			path: '/proposals/126/archive',
		}));
	it('deletes a proposal using its path ID', () =>
		assertRequest(() => proposalDelete(ctx, { id: 126 }), {
			method: 'DELETE',
			path: '/proposals/126',
		}));
	it('sends an email to the documented recipient', () =>
		assertRequest(
			() =>
				proposalSend(ctx, {
					id: 126,
					email: 'alex@example.com',
					subject: 'Your proposal',
				}),
			{
				method: 'PUT',
				path: '/proposals/126/send_proposal',
				body: { email: 'alex@example.com', subject: 'Your proposal' },
			},
		));

	it('lists proposal taxes', () =>
		assertRequest(() => taxesList(ctx, { proposal_id: 126 }), {
			method: 'GET',
			path: '/proposals/126/taxations',
		}));
	it('creates a proposal tax using its documented fields', () =>
		assertRequest(
			() => taxCreate(ctx, { proposal_id: 126, name: 'VAT', percentage: '21' }),
			{
				method: 'POST',
				path: '/proposals/126/taxations',
				body: { name: 'VAT', percentage: '21' },
			},
		));
	it('updates a proposal tax', () =>
		assertRequest(
			() =>
				taxUpdate(ctx, {
					proposal_id: 126,
					id: 456,
					taxation: { name: 'VAT', percentage: '20' },
				}),
			{
				method: 'PUT',
				path: '/proposals/126/taxations/456',
				body: { name: 'VAT', percentage: '20' },
			},
		));
	it('deletes a proposal tax', () =>
		assertRequest(() => taxDelete(ctx, { proposal_id: 126, id: 456 }), {
			method: 'DELETE',
			path: '/proposals/126/taxations/456',
		}));

	it('lists proposal sections with filters and pagination', () =>
		assertRequest(
			() => sectionsList(ctx, { proposal_id: 126, page: 1, per: 25 }),
			{
				method: 'GET',
				path: '/sections',
				query: { proposal_id: '126', page: 1, per: 25 },
			},
		));
	it('gets a section', () =>
		assertRequest(() => sectionGet(ctx, { id: 164 }), {
			method: 'GET',
			path: '/sections/164',
		}));
	it('creates a section using the documented wrapper', () =>
		assertRequest(
			() =>
				sectionCreate(ctx, {
					proposal_id: 126,
					title: 'Overview',
					section_type: 'text',
				}),
			{
				method: 'POST',
				path: '/sections',
				body: {
					section: {
						proposal_id: 126,
						title: 'Overview',
						section_type: 'text',
					},
				},
			},
		));
	it('updates a section using its documented wrapper', () =>
		assertRequest(
			() => sectionUpdate(ctx, { id: 164, section: { title: 'Services' } }),
			{
				method: 'PUT',
				path: '/sections/164',
				body: { section: { title: 'Services' } },
			},
		));
	it('deletes a section', () =>
		assertRequest(() => sectionDelete(ctx, { id: 164 }), {
			method: 'DELETE',
			path: '/sections/164',
		}));

	it('lists line items under a section', () =>
		assertRequest(() => lineItemsList(ctx, { section_id: 458 }), {
			method: 'GET',
			path: '/sections/458/line_items',
		}));
	it('gets a line item and forwards the optional section filter', () =>
		assertRequest(() => lineItemGet(ctx, { id: 76, section_id: 458 }), {
			method: 'GET',
			path: '/line_items/76',
			query: { section_id: '458' },
		}));
	it('creates a line item with amount in cents', () =>
		assertRequest(
			() =>
				lineItemCreate(ctx, {
					section_id: 458,
					name: 'Design work',
					amount: 125000,
				}),
			{
				method: 'POST',
				path: '/sections/458/line_items',
				body: { line_item: { name: 'Design work', amount: 125000 } },
			},
		));
	it('updates a line item through the top-level route', () =>
		assertRequest(
			() => lineItemUpdate(ctx, { id: 76, line_item: { amount: 130000 } }),
			{
				method: 'PUT',
				path: '/line_items/76',
				body: { line_item: { amount: 130000 } },
			},
		));
	it('updates a line item through the section-scoped route', () =>
		assertRequest(
			() =>
				sectionLineItemUpdate(ctx, {
					section_id: 458,
					id: 76,
					line_item: { amount: 130000 },
				}),
			{
				method: 'PUT',
				path: '/sections/458/line_items/76',
				body: { line_item: { amount: 130000 } },
			},
		));
	it('deletes a line item', () =>
		assertRequest(() => lineItemDelete(ctx, { id: 76 }), {
			method: 'DELETE',
			path: '/line_items/76',
		}));

	it('lists templates with paging and the public-template filter', () =>
		assertRequest(
			() => templatesList(ctx, { page: 1, per: 25, public_templates: true }),
			{
				method: 'GET',
				path: '/templates',
				query: { page: 1, per: 25, public_templates: true },
			},
		));
	it('gets a template', () =>
		assertRequest(() => templateGet(ctx, { id: 12 }), {
			method: 'GET',
			path: '/templates/12',
		}));
	it('lists proposal activities with filters', () =>
		assertRequest(
			() =>
				proposalActivitiesList(ctx, {
					proposal_id: 126,
					client_id: 12,
					page: 1,
					per: 25,
				}),
			{
				method: 'GET',
				path: '/proposal_activities',
				query: { proposal_id: '126', client_id: '12', page: 1, per: 25 },
			},
		));
	it('gets a proposal activity', () =>
		assertRequest(() => proposalActivityGet(ctx, { id: 259 }), {
			method: 'GET',
			path: '/proposal_activities/259',
		}));
	it('lists users with page controls', () =>
		assertRequest(() => usersList(ctx, { page: 2, per: 10 }), {
			method: 'GET',
			path: '/users',
			query: { page: 2, per: 10 },
		}));
	it('lists themes', () =>
		assertRequest(() => themesList(ctx, {}), {
			method: 'GET',
			path: '/themes',
		}));
});

describe('Nusii endpoint privacy', () => {
	it('logs no request body or client address when an operation succeeds', async () => {
		mockedRequest.mockReset();
		mockedRequest.mockResolvedValue(clientPageResponse);
		const logEvent = jest.mocked(core.logEventFromContext);
		logEvent.mockReset();

		await clientsList(ctx, { email: 'private@example.com' });

		expect(logEvent).toHaveBeenCalledTimes(1);
		expect(logEvent).toHaveBeenCalledWith(
			ctx,
			'nusiiproposals.clients.list',
			{},
			'completed',
		);
		const logged = logEvent.mock.calls;
		expect(JSON.stringify(logged)).not.toContain('private@example.com');
	});

	it('decodes a raw JSON:API response before validating and returns its envelope', async () => {
		mockedRequest.mockReset();
		mockedRequest.mockResolvedValue(JSON.stringify(clientPageResponse));

		await expect(clientsList(ctx, {})).resolves.toEqual(clientPageResponse);
	});

	it('rejects malformed raw JSON:API response text without exposing its contents', async () => {
		mockedRequest.mockReset();
		mockedRequest.mockResolvedValue('{"data":');

		await expect(clientsList(ctx, {})).rejects.toThrow(
			'Nusii API response did not match its documented schema',
		);
	});

	it('preserves HTTP transport errors instead of parsing them as response data', async () => {
		mockedRequest.mockReset();
		const apiError = new ApiError(
			{ method: 'GET', url: '/api/v2/clients' },
			{
				url: 'https://app.nusii.com/api/v2/clients',
				ok: false,
				status: 500,
				statusText: 'Internal Server Error',
				body: 'provider error details',
			},
			'Nusii API request failed with HTTP 500',
		);
		mockedRequest.mockRejectedValue(apiError);

		await expect(clientsList(ctx, {})).rejects.toBe(apiError);
	});

	it('rejects invalid input before the network call', async () => {
		mockedRequest.mockReset();
		await expect(
			clientCreate(ctx, { email: 'bad-email', name: 'Alex' }),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
	});
});
