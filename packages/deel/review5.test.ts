// BATCH-Y Y49 addenda, Y78 and Y79 on Deel's own error text: a sent value that is also a word in
// the reason (a short code, a country) leaves the reason whole, the vendor's support address stays,
// and secret field names go by whole name segments. Build-only: the reason below is the vendor's
// documented error shape with words chosen to collide.
import { ApiError } from 'corsair/http';
import {
	DEEL_API_BASE,
	DEEL_SUPPORT_DOMAINS,
	isSecretFieldName,
	withoutRequestData,
} from './client';

const KEY = 'deel-test-token-4d7a0e';

type Case = {
	request: ConstructorParameters<typeof ApiError>[0];
	status: number;
	// `unknown` because the error body is the vendor's free-form JSON.
	body: unknown;
	expected: string;
	freeText: string;
};

// Deel's `{ request, errors: [{ message, path }] }` shape on POST /contracts: the country `US` and
// state `CA` were sent and are also words of the reason; the job title is free text.
const COLLIDING: Case = {
	request: {
		method: 'POST',
		url: '/contracts',
		body: {
			data: {
				title: 'Night Shift Payroll Lead',
				country_code: 'US',
				state_code: 'CA',
			},
		},
	},
	status: 400,
	body: {
		request: { method: 'POST', status: 400, code: 'VALIDATION_ERROR' },
		errors: [
			{
				message:
					'Title Night Shift Payroll Lead is not allowed for a US contract in CA',
				path: 'data.title',
			},
		],
	},
	expected:
		'Deel 400: data.title: Title [REDACTED] is not allowed for a US contract in CA (VALIDATION_ERROR)',
	freeText: 'Night Shift',
};

function rebuilt(c: Case): ApiError {
	return withoutRequestData(
		new ApiError(
			c.request,
			{
				url: `${DEEL_API_BASE}${c.request.url}`,
				ok: false,
				status: c.status,
				statusText: 'x',
				body: c.body,
			},
			'x',
		),
		KEY,
	);
}

describe('the echo scrub leaves the reason whole (Y79)', () => {
	it('keeps every word of the reason except the sent free text', () => {
		const error = rebuilt(COLLIDING);
		expect(error.message).toBe(COLLIDING.expected);
		expect(JSON.stringify(error)).not.toContain(COLLIDING.freeText);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it("keeps Deel's support address and drops anyone else's", () => {
		const own = `support@${DEEL_SUPPORT_DOMAINS[0]}`;
		expect(own).toBe('support@deel.com');
		const error = rebuilt({
			...COLLIDING,
			body: replaceText(COLLIDING.body, `write to ${own} or ops.lead@acme.co`),
		});
		expect(error.message).toContain(`write to ${own} or [email]`);
	});
});

describe('secret field names go by whole name segments (Y78)', () => {
	it.each([
		'api_key',
		'apiKey',
		'access_token',
		'refresh_token',
		'client_secret',
		'otp_code',
		'verification_code',
		'routing_number',
		'account_number',
		'phone_number',
		'password',
		'pin',
		'ssn',
		'email',
		'key',
		'token',
	])('%s is a secret or contact field', (name) => {
		expect(isSecretFieldName(name)).toBe(true);
	});

	it.each([
		'max_tokens',
		'page_number',
		'pageNumber',
		'country_code',
		'currency_code',
		'zip_code',
		'keyword',
		'category_key',
		'error_key',
		'tokens',
		'monkey',
		'passive',
		'home_address',
		'note',
		'constructor',
	])('%s is an ordinary field', (name) => {
		expect(isSecretFieldName(name)).toBe(false);
	});
});

/**
 * The case body with its reason (each text holding the free text, whatever
 * field or list it sits in) swapped for `text`.
 */
// `unknown` because the error body is the vendor's free-form JSON.
function replaceText(body: unknown, text: string): unknown {
	if (typeof body === 'string') {
		return body.includes(COLLIDING.freeText) ? text : body;
	}
	if (Array.isArray(body)) return body.map((item) => replaceText(item, text));
	if (body && typeof body === 'object') {
		return Object.fromEntries(
			Object.entries(body).map(([name, value]) => [
				name,
				replaceText(value, text),
			]),
		);
	}
	return body;
}
