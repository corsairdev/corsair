// BATCH-Y Y97 and Y98 on Gusto's rebuilt errors. Y97: the vendor's own support address and domain
// stay readable even when the call sent the same text (a website of `<domain>`, a company name that is
// part of it); a longer sent value that holds the address still goes whole. Y98: a number is scrubbed
// only where the caller sent it as an identifier (an id or uuid field, a path value); amounts, counts and
// coordinates stay, so "40,000" no longer comes back as "[REDACTED],000". Build-only: the reasons are a
// plain `message` body on the vendor's documented error route.
import { ApiError } from 'corsair/http';
import {
	GUSTO_API_BASE,
	GUSTO_SUPPORT_DOMAINS,
	withoutRequestData,
} from './client';

const KEY = 'gusto-test-token-97e0bb';

type Case = {
	request: ConstructorParameters<typeof ApiError>[0];
	status: number;
	// `unknown` because the error body is the vendor's free-form JSON.
	body: unknown;
	expected: string;
	freeText: string;
};

// Gusto's Unprocessable-Entity-Error-Object shape on PUT /v1/home_addresses/{home_address_uuid}:
// the state `OR` and country `US` were sent and are also words of the reason; the street is free text.
const COLLIDING: Case = {
	request: {
		method: 'PUT',
		url: '/v1/home_addresses/{home_address_uuid}',
		path: { home_address_uuid: '5f6a7b8c-9d0e-4f1a-8b2c-3d4e5f6a7b8c' },
		body: {
			version: '56d00c178bc7393b2a206ed6a86afcb4',
			street_1: '742 Evergreen Terrace',
			city: 'Springfield',
			state: 'OR',
			zip: '97477',
			country: 'US',
		},
	},
	status: 422,
	body: {
		errors: [
			{
				error_key: 'street_1',
				category: 'invalid_attribute_value',
				message:
					'Street 742 Evergreen Terrace is not a deliverable US address in OR',
			},
		],
	},
	expected:
		'Gusto 422: street_1: Street [REDACTED] is not a deliverable US address in OR (invalid_attribute_value)',
	freeText: 'Evergreen',
};

function rebuilt(
	sent: Partial<ConstructorParameters<typeof ApiError>[0]>,
	message: string,
): ApiError {
	const request = {
		method: COLLIDING.request.method,
		url: COLLIDING.request.url,
		...sent,
	};
	return withoutRequestData(
		new ApiError(
			request,
			{
				url: `${GUSTO_API_BASE}${request.url}`,
				ok: false,
				status: COLLIDING.status,
				statusText: 'x',
				body: { message },
			},
			'x',
		),
		KEY,
	);
}

const DOMAIN = GUSTO_SUPPORT_DOMAINS[0] ?? '';
const SUPPORT = `support@${DOMAIN}`;
const NAME = DOMAIN.split('.')[0] ?? '';

describe("the vendor's support address stays (Y97)", () => {
	const reason = `Write to ${SUPPORT} or see help.${DOMAIN}/api to turn this on.`;

	it('keeps the address and the domain when the call sent them', () => {
		const error = rebuilt(
			{ body: { website: DOMAIN, company_name: NAME, contact: SUPPORT } },
			reason,
		);
		expect(error.message).toContain(reason);
		expect(error.message).not.toContain('[REDACTED]');
	});

	it('still removes a sent note that holds the address, whole', () => {
		const note = `Ask ${SUPPORT} to move Lena Vogel to the night shift`;
		const error = rebuilt({ body: { note } }, `Note "${note}" is too long.`);
		expect(error.message).toContain('Note "[REDACTED]" is too long.');
		expect(error.message).not.toContain('Lena Vogel');
	});
});

describe('numbers are scrubbed only where they name something (Y98)', () => {
	const reason =
		'Amount 40 is below the 40,000 minimum; rate 40000.00 needs approval at 40.7128,-74.006 for 12 hours; worker 4821 and 4822 not found.';

	it('keeps amounts, counts and coordinates the call sent', () => {
		const error = rebuilt(
			{
				body: {
					amount: 40,
					rate: '40000.00',
					hours: 12,
					latitude: 40.7128,
					longitude: -74.006,
					worker_id: 4821,
					employee_uuid: '4822',
				},
				query: { limit: 25000 },
			},
			reason,
		);
		expect(error.message).toContain(
			'Amount 40 is below the 40,000 minimum; rate 40000.00 needs approval at 40.7128,-74.006 for 12 hours; worker [REDACTED] and [REDACTED] not found.',
		);
	});

	it('scrubs a number sent as a path value', () => {
		const error = rebuilt({ path: { id: '4821' } }, 'Record 4821 not found.');
		expect(error.message).toContain('Record [REDACTED] not found.');
	});
});
