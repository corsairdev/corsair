import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	MICROSOFTBOOKINGS_API_BASE,
	makeMicrosoftBookingsRequest,
	microsoftbookingsErrorMessage,
	withoutRequestData,
} from './client';
import { microsoftbookingsEndpointsNested } from './endpoints/catalog';
import {
	microsoftbookingsDefinitions,
	microsoftbookingsOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import type { MicrosoftBookingsOperationOutputs } from './endpoints/operation-types';
import { queryValue } from './endpoints/operations';
import type { MicrosoftBookingsContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const payload =
			body instanceof Uint8Array
				? body
				: body === undefined
					? null
					: typeof body === 'string' && contentType !== 'application/json'
						? body
						: JSON.stringify(body);
		return new Response(payload, {
			status,
			headers: body === undefined ? {} : { 'content-type': contentType },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'microsoft-test-token';

function ctx(options: Record<string, string> = {}): MicrosoftBookingsContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MicrosoftBookingsContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: MicrosoftBookingsContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = microsoftbookingsEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = microsoftbookingsDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(microsoftbookingsOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
			} else if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(MICROSOFTBOOKINGS_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{([^{}]+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			for (const [name, value] of Object.entries(args)) {
				const header = properties[name]?.['x-corsair-header'];
				if (typeof header === 'string')
					expect(calls[0]?.headers[header.toLowerCase()]).toBe(String(value));
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of microsoftbookingsOperations) {
			if (o.method !== 'GET') continue;
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(
			MICROSOFTBOOKINGS_API_BASE,
		);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = microsoftbookingsOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = microsoftbookingsOperations.find(
			(o) => o.response === 'json',
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = microsoftbookingsOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = microsoftbookingsOperations.find(
			(o) => o.request === 'json',
		);
		if (!operation)
			throw new Error('Expected a matching operation in the manifest');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('MicrosoftBookings 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${MICROSOFTBOOKINGS_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${MICROSOFTBOOKINGS_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${MICROSOFTBOOKINGS_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, MICROSOFTBOOKINGS_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeMicrosoftBookingsRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('reads the common error body shapes', () => {
		expect(
			microsoftbookingsErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('MicrosoftBookings 404: gone');
		expect(microsoftbookingsErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'MicrosoftBookings 400: nope',
		);
		expect(
			microsoftbookingsErrorMessage(400, 'Bad', {
				error: { message: 'nested' },
			}),
		).toBe('MicrosoftBookings 400: nested');
		expect(
			microsoftbookingsErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('MicrosoftBookings 422: name: field required');
		expect(
			microsoftbookingsErrorMessage(502, 'Bad Gateway', '<html></html>'),
		).toBe('MicrosoftBookings 502: Bad Gateway');
	});
});

describe('Microsoft Learn Bookings requests', () => {
	it('follows a search result continuation', async () => {
		// bookingbusiness-list, with a continuation appended to the first response.
		const nextLink =
			'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses?query=Adventure&$skiptoken=books%2Bnext';
		const business = {
			id: 'Contosolunchdelivery@contoso.com',
			displayName: 'Contoso lunch delivery',
		};
		reply(200, { value: [business], '@odata.nextLink': nextLink });
		const list = endpointFor('bookingBusinesses.list');
		await expect(list(ctx(), { query: 'Adventure' })).resolves.toEqual({
			value: [business],
			'@odata.nextLink': nextLink,
		});
		reply(200, {
			value: [{ id: 'Fabrikam@contoso.com', displayName: 'Fabrikam' }],
		});
		await expect(list(ctx(), { nextLink })).resolves.toEqual({
			value: [{ id: 'Fabrikam@contoso.com', displayName: 'Fabrikam' }],
		});
		expect(calls.map(({ method, url }) => [method, url])).toEqual([
			[
				'GET',
				'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses?query=Adventure',
			],
			['GET', nextLink],
		]);
	});

	it('keeps the documented Graph error reason and status', async () => {
		reply(400, {
			error: {
				code: 'badRequest',
				message: 'Uploaded fragment overlaps with existing data.',
				innerError: {
					code: 'invalidRange',
					'request-id': 'request-id',
					date: '2019-08-09T17:57:54',
				},
			},
		});
		await expect(
			endpointFor('bookingBusinesses.list')(ctx(), {}),
		).rejects.toMatchObject({
			name: 'ApiError',
			status: 400,
			message: expect.stringContaining(
				'Uploaded fragment overlaps with existing data.',
			),
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses',
		});
	});

	it('creates a Bookings business with the documented request fields', async () => {
		// bookingbusiness-post-bookingbusinesses
		const input = {
			displayName: 'Fourth Coffee',
			address: {
				postOfficeBox: 'P.O. Box 123',
				street: '4567 Main Street',
				city: 'Buffalo',
				state: 'NY',
				countryOrRegion: 'USA',
				postalCode: '98052',
			},
			phone: '206-555-0100',
			email: 'manager@fourthcoffee.com',
			webSiteUrl: 'https://www.fourthcoffee.com',
			defaultCurrencyIso: 'USD',
		};
		const output = {
			id: 'fourthcoffee@contoso.com',
			...input,
			businessType: '',
			languageTag: 'en-US',
			isPublished: false,
			publicUrl: null,
		};
		reply(201, output);
		await expect(
			endpointFor('bookingBusinesses.create')(ctx(), input),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses',
			headers: { 'content-type': 'application/json' },
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual(input);
	});

	it('deletes a customer with the documented route and no body', async () => {
		// bookingcustomer-delete
		reply(204, undefined);
		await expect(
			endpointFor('customers.delete')(ctx(), {
				bookingBusinessId: 'Contosolunchdelivery@contoso.com',
				bookingCustomerBaseId: '80b5ddda-1e3b-4c9d-abe2-d606cc075e2e',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'DELETE',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses/Contosolunchdelivery%40contoso.com/customers/80b5ddda-1e3b-4c9d-abe2-d606cc075e2e',
			body: undefined,
		});
	});

	it('sends a delegated bearer token when reading the shared calendar view', async () => {
		// bookingbusiness-list-calendarview
		reply(200, {
			value: [
				{
					id: 'AAMkADKpAAA=',
					isLocationOnline: true,
					customerName: 'Jordan Miller',
				},
			],
		});
		await expect(
			endpointFor('appointments.listCalendarView')(ctx(), {
				bookingBusinessId: 'Contosolunchdelivery@contoso.com',
				start: '2018-04-30T00:00:00Z',
				end: '2018-05-10T00:00:00Z',
			}),
		).resolves.toEqual({
			value: [
				{
					id: 'AAMkADKpAAA=',
					isLocationOnline: true,
					customerName: 'Jordan Miller',
				},
			],
		});
		expect(calls[0]).toMatchObject({
			method: 'GET',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses/Contosolunchdelivery%40contoso.com/calendarView?start=2018-04-30T00%3A00%3A00Z&end=2018-05-10T00%3A00%3A00Z',
			headers: { authorization: 'Bearer microsoft-test-token' },
		});
	});
});

describe('Bookings appointment writes', () => {
	it('uses the documented start and end properties when creating an appointment', async () => {
		const start = {
			dateTime: '2018-05-01T12:00:00.0000000+00:00',
			timeZone: 'UTC',
			'@odata.type': '#microsoft.graph.dateTimeTimeZone',
		};
		const end = {
			dateTime: '2018-05-01T13:00:00.0000000+00:00',
			timeZone: 'UTC',
			'@odata.type': '#microsoft.graph.dateTimeTimeZone',
		};
		const output: MicrosoftBookingsOperationOutputs['appointments.create'] = {
			id: 'AAMkADKpAAA=',
			serviceName: 'Catered bento',
			start,
			end,
		};
		reply(201, output);
		await expect(
			endpointFor('appointments.create')(ctx(), {
				bookingBusinessId: 'Contosolunchdelivery@contoso.com',
				'@odata.type': '#microsoft.graph.bookingAppointment',
				serviceId: '57da6774-a087-4d69-b0e6-6fb82c339976',
				serviceName: 'Catered bento',
				start,
				end,
			}),
		).resolves.toEqual(output);
		expect(calls[0]).toMatchObject({
			method: 'POST',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses/Contosolunchdelivery%40contoso.com/appointments',
		});
		expect(JSON.parse(String(calls[0]?.body))).toEqual({
			'@odata.type': '#microsoft.graph.bookingAppointment',
			serviceId: '57da6774-a087-4d69-b0e6-6fb82c339976',
			serviceName: 'Catered bento',
			start,
			end,
		});
	});

	it('accepts the documented bodyless appointment update', async () => {
		reply(204, undefined);
		await expect(
			endpointFor('appointments.update')(ctx(), {
				bookingBusinessId: 'Contosolunchdelivery@contoso.com',
				bookingAppointmentId: 'AAMkADKpAAA=',
				serviceNotes: 'Use the side entrance.',
			}),
		).resolves.toEqual({ success: true });
		expect(calls[0]).toMatchObject({
			method: 'PATCH',
			url: 'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses/Contosolunchdelivery%40contoso.com/appointments/AAMkADKpAAA%3D',
			body: '{"serviceNotes":"Use the side entrance."}',
		});
	});
});

it('keeps a Graph error reason and redacts raw and decoded continuation values and email', async () => {
	reply(400, {
		error: {
			code: 'BadRequest',
			message:
				'Invalid cursor AbC+q?tail (AbC%2Bq?tail), then custom+token and Existing@Example.test',
		},
	});
	const nextLink =
		'https://graph.microsoft.com/v1.0/solutions/bookingBusinesses?token=AbC%2Bq?tail&$skiptoken=custom%2Btoken';
	await expect(
		endpointFor('bookingBusinesses.list')(ctx(), { nextLink }),
	).rejects.toMatchObject({
		status: 400,
		body: {
			error: {
				code: 'BadRequest',
				message:
					'Invalid cursor [REDACTED] ([REDACTED]), then [REDACTED] and [REDACTED]',
			},
		},
	});
});

it('redacts provider email addresses that overlap with a request value', async () => {
	reply(400, {
		message: 'Cannot use Ada.Lovelace@contoso.example for Contoso',
	});
	await expect(
		endpointFor('appointments.update')(ctx(), {
			bookingBusinessId: 'business-1',
			bookingAppointmentId: 'appointment-1',
			serviceNotes: 'Contoso',
		}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Cannot use [REDACTED] for [REDACTED]' },
		message: 'MicrosoftBookings 400: Cannot use [REDACTED] for [REDACTED]',
	});
});

it('uses the provider API base for a named tenant even when a default proxy is set', () => {
	expect(
		baseUrlOf({
			key: KEY,
			tenantId: 'contoso',
			options: { baseUrl: 'https://proxy.contoso.com' },
		}),
	).not.toBe('https://proxy.contoso.com');
});

it('redacts adjacent provider email addresses from the diagnostic', async () => {
	reply(400, { message: 'Conflict: alice@contoso.com/bob@fabrikam.com' });
	await expect(
		endpointFor('bookingBusinesses.list')(ctx(), {}),
	).rejects.toMatchObject({
		status: 400,
		body: { message: 'Conflict: [REDACTED][REDACTED]' },
		message: 'MicrosoftBookings 400: Conflict: [REDACTED][REDACTED]',
	});
});
