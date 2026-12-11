// BATCH-Y Y91: an empty string the call sent (a blank note, a blank secret, an empty path value) never
// reaches the echo scrub. `''` matches at every index: in the `indexOf` loop it never advances (Node
// runs out of memory), and as a whole word it marks every spot between two non-letters, so a reason
// like "blank. Send" came back as "blank.[REDACTED] Send". The reason must come back exactly as it does
// when nothing was sent. Build-only: the reasons are the vendor's documented error shape and a plain
// `message` body with punctuation pairs (". ", ", ", ": ").
import { ApiError } from 'corsair/http';
import { GUSTO_API_BASE, withoutRequestData } from './client';

const KEY = 'gusto-test-token-91e0aa';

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

const PUNCTUATED = {
	message: 'Field is blank. Send a value, or leave it out: (blank_value).',
};

function rebuilt(
	sent: Partial<ConstructorParameters<typeof ApiError>[0]>,
	// `unknown` because the error body is the vendor's free-form JSON.
	body: unknown = PUNCTUATED,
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
				body,
			},
			'x',
		),
		KEY,
	);
}

const nothingSent = rebuilt({});

describe('an empty sent value never reaches the echo scrub (Y91)', () => {
	it('starts from the reason with nothing redacted', () => {
		expect(nothingSent.message).toContain(
			'Field is blank. Send a value, or leave it out: (blank_value).',
		);
		expect(nothingSent.message).not.toContain('[REDACTED]');
	});

	it.each([
		['secret-named body fields', { api_key: '', password: '', ssn: '' }],
		['ordinary body fields', { note: '', name: '', title: '' }],
	])('keeps the whole reason for "" in %s', (_, body) => {
		expect(rebuilt({ body }).message).toBe(nothingSent.message);
	});

	it('keeps the whole reason for "" in the query and the path', () => {
		const error = rebuilt({
			query: { search: '', access_token: '' },
			path: { id: '' },
		});
		expect(error.message).toBe(nothingSent.message);
	});

	it('keeps the whole reason for "" in a multipart form', () => {
		const form = new FormData();
		form.append('api_key', '');
		form.append('note', '');
		expect(rebuilt({ body: form }).message).toBe(nothingSent.message);
	});

	it("keeps the vendor's own reason whole and still scrubs the values sent next to an empty one", () => {
		const error = rebuilt(
			{ body: { ...(COLLIDING.request.body as object), api_key: '' } },
			COLLIDING.body,
		);
		expect(error.message).toBe(COLLIDING.expected);
	});
});
