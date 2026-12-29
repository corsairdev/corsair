import { createCorsair } from 'corsair/core';
import {
	surecontactEndpointMeta,
	surecontactEndpointsNested,
} from './endpoints/catalog';
import { getSurecontactOutputSchema } from './endpoints/openapi-schema';
import type { SurecontactContext } from './index';
import { surecontact } from './index';
import responseFixtures from './response-fixtures.json';
import wireFixtures from './wire-fixtures.json';

const BASE = 'https://api.surecontact.com';
const KEY = 'mock-surecontact-key';
const contactId = '550e8400-e29b-41d4-a716-446655440000';
const client = createCorsair({ plugins: [surecontact({ key: KEY })] });

function json(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

function endpoint(id: string) {
	let candidate: unknown = surecontactEndpointsNested;
	for (const part of id.split('.'))
		candidate = (candidate as Record<string, unknown>)[part];
	expect(typeof candidate).toBe('function');
	return candidate as (
		ctx: SurecontactContext,
		args: unknown,
	) => Promise<unknown>;
}

it.each(wireFixtures)(
	'$id sends the documented method, path and fields',
	async (entry) => {
		const report = entry.id === 'reports.export';
		const excel =
			report && ['excel', 'xlsx'].includes(entry.query.format ?? '');
		const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			report
				? new Response(
						excel
							? new Uint8Array([80, 75, 3, 4])
							: 'day,sent\n2026-12-01,20\n',
						{
							headers: {
								'content-type': excel
									? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
									: 'text/csv',
							},
						},
					)
				: json(
						entry.status === 204
							? undefined
							: entry.status === 204
								? { ok: true, status: 204 }
								: entry.response,
						entry.status,
					),
		);
		const output = await endpoint(entry.id)(
			{ key: KEY, options: {} } as SurecontactContext,
			entry.args,
		);
		expect(output).toMatchObject(
			report
				? {
						filename: excel
							? 'surecontact-report.xlsx'
							: 'surecontact-report.csv',
					}
				: entry.status === 204
					? { ok: true, status: 204 }
					: entry.response,
		);
		expect(request).toHaveBeenCalledTimes(1);
		const [input, init] = request.mock.calls[0] ?? [];
		const url = new URL(String(input));
		expect(url.origin).toBe(BASE);
		expect(decodeURIComponent(url.pathname)).toBe(entry.route);
		expect(init?.method).toBe(entry.method);
		expect(new Headers(init?.headers).get('x-api-key')).toBe(KEY);
		expect(init?.body ? JSON.parse(String(init.body)) : null).toEqual(
			entry.body,
		);
		for (const [key, value] of Object.entries(entry.query)) {
			if (Array.isArray(value)) {
				expect(url.searchParams.getAll(`${key}[]`)).toEqual(value.map(String));
			} else {
				const expected =
					typeof value === 'boolean' ? (value ? '1' : '0') : String(value);
				expect(url.searchParams.get(key)).toBe(expected);
			}
		}
	},
);

it.each(Object.entries(responseFixtures))(
	'parses all documented success examples for %s',
	(id, examples) => {
		expect(examples.length).toBeGreaterThan(0);
		for (const example of examples)
			expect(getSurecontactOutputSchema(id).safeParse(example).success).toBe(
				true,
			);
	},
);

it('uses contact page numbers and sends the API key in the documented header', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({
				success: true,
				data: [{ uuid: contactId }],
				meta: { current_page: 1, last_page: 2 },
			}),
		)
		.mockResolvedValueOnce(
			json({
				success: true,
				data: [],
				meta: { current_page: 2, last_page: 2 },
			}),
		);
	await client.surecontact.api.contacts.list({ page: 1, per_page: 20 });
	await client.surecontact.api.contacts.list({ page: 2, per_page: 20 });
	expect(String(request.mock.calls[0]?.[0])).toBe(
		`${BASE}/api/v1/public/contacts?page=1&per_page=20`,
	);
	expect(String(request.mock.calls[1]?.[0])).toBe(
		`${BASE}/api/v1/public/contacts?page=2&per_page=20`,
	);
	expect(
		new Headers(request.mock.calls[1]?.[1]?.headers).get('x-api-key'),
	).toBe(KEY);
});

it('finds or creates a contact with nested primary fields and deletes the selected contact', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ success: true, is_created: true, data: { uuid: contactId } }, 201),
		)
		.mockResolvedValueOnce(json(undefined, 204));
	const input = {
		primary_fields: {
			email: 'john.doe@example.com',
			first_name: 'John',
			last_name: 'Doe',
		},
	};
	await expect(
		client.surecontact.api.contacts.findOrCreate(input),
	).resolves.toMatchObject({ data: { uuid: contactId } });
	await expect(
		client.surecontact.api.contacts.delete({ contact_uuid: contactId }),
	).resolves.toMatchObject({ ok: true, status: 204 });
	expect(String(request.mock.calls[0]?.[0])).toBe(
		`${BASE}/api/v1/public/contacts`,
	);
	expect(request.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual(input);
	expect(String(request.mock.calls[1]?.[0])).toBe(
		`${BASE}/api/v1/public/contacts/${contactId}`,
	);
	expect(request.mock.calls[1]?.[1]?.method).toBe('DELETE');
});

it('supports both single and batched contact events', async () => {
	const request = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ success: true }, 202))
		.mockResolvedValueOnce(json({ success: true }, 202));
	const event = {
		email: 'john.doe@example.com',
		event: 'purchase_completed',
		idempotency_key: 'order-287',
	};
	await client.surecontact.api.events.track(event);
	await client.surecontact.api.events.track({ events: [event] });
	expect(String(request.mock.calls[0]?.[0])).toBe(
		`${BASE}/api/v1/public/events`,
	);
	expect(request.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(JSON.parse(String(request.mock.calls[0]?.[1]?.body))).toEqual(event);
	expect(JSON.parse(String(request.mock.calls[1]?.[1]?.body))).toEqual({
		events: [event],
	});
});

it('rejects unknown contact fields before sending', async () => {
	await expect(
		endpoint('contacts.findOrCreate')({ key: KEY } as SurecontactContext, {
			primary_fields: { email: 'john.doe@example.com', unexpected: true },
		}),
	).rejects.toThrow(/primary_fields.*unknown field/);
});

it('preserves the documented authorization message and error code', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				success: false,
				message: 'Invalid or missing API key.',
				error_code: 'API_KEY_INVALID',
			},
			401,
		),
	);
	await expect(client.surecontact.api.contacts.list({})).rejects.toMatchObject({
		status: 401,
		message:
			'SureContact HTTP 401: Invalid or missing API key. (API_KEY_INVALID)',
	});
});

it.each(['', '...'])(
	'preserves the invalid-input reason with an empty or punctuation-only search',
	async (search) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			json(
				{
					success: false,
					message: 'Invalid search. Supply a query, or omit the field.',
				},
				400,
			),
		);
		await expect(
			client.surecontact.api.contacts.list({ search }),
		).rejects.toThrow(
			'SureContact HTTP 400: Invalid search. Supply a query, or omit the field.',
		);
	},
);

it.each(['surecontact.com', '!!!'])(
	'redacts a vendor-format or punctuation-only credential',
	async (key) => {
		const tenant = createCorsair({ plugins: [surecontact({ key })] });
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			json(
				{
					success: false,
					message: `See support@surecontact.com. Credential: ${key}.`,
				},
				401,
			),
		);
		await expect(tenant.surecontact.api.contacts.list({})).rejects.toThrow(
			`See support@${key === 'surecontact.com' ? '[REDACTED]' : 'surecontact.com'}. Credential: [REDACTED].`,
		);
	},
);

it('uses stored tenant credentials before the default option', async () => {
	const plugin = surecontact({ key: KEY });
	const builder = plugin.keyBuilder as (
		ctx: unknown,
		source: 'endpoint',
	) => Promise<string>;
	const stored = { get_api_key: async () => 'mock-stored-key' };
	const empty = { get_api_key: async () => null };
	await expect(
		builder({ tenantId: 'default', keys: stored }, 'endpoint'),
	).resolves.toBe('mock-stored-key');
	await expect(
		builder({ tenantId: 'default', keys: empty }, 'endpoint'),
	).resolves.toBe(KEY);
	await expect(
		builder({ tenantId: 'named', keys: empty }, 'endpoint'),
	).resolves.toBe('');
});

it('does not wait out a long vendor rate-limit epoch', async () => {
	const request = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			{
				success: false,
				message: 'Too Many Attempts.',
			},
			429,
			{ 'x-ratelimit-reset': String(Math.ceil(Date.now() / 1000) + 3600) },
		),
	);
	await expect(client.surecontact.api.contacts.list({})).rejects.toMatchObject({
		status: 429,
	});
	expect(request).toHaveBeenCalledTimes(1);
});

it('requires destructive approval for sending, enrolling, starting workflows and refunds', () => {
	for (const id of [
		'emails.send',
		'sequences.enroll',
		'contacts.startAutomation',
		'purchases.refund',
	] as const) {
		expect(surecontactEndpointMeta[id].riskLevel).toBe('destructive');
	}
});

it('still sends inline email content without a template', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ success: true }, 202));
	const args = {
		contact_uuid: contactId,
		subject: 'Test email',
		body: '<p>Example message</p>',
	};
	await client.surecontact.api.emails.send(args);
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual(args);
});

it('requires a pipeline UUID and the email content or template before fetch', async () => {
	const transport = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoint('pipelines.listStages')({ key: KEY } as SurecontactContext, {}),
	).rejects.toThrow(/pipeline_uuid/);
	await expect(
		client.surecontact.api.emails.send({
			contact_uuid: contactId,
			subject: 'Missing body',
		}),
	).rejects.toThrow('Provide template_uuid or both subject and body');
	expect(transport).not.toHaveBeenCalled();
});

it('redacts a numeric API key echoed as a number in success responses', async () => {
	const corsair = createCorsair({ plugins: [surecontact({ key: '792101' })] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ success: true, data: [], numericEcho: 792101 }),
		);
	await expect(
		corsair.surecontact.api.contacts.list({}),
	).resolves.toMatchObject({ numericEcho: '[REDACTED]' });
});

it('creates a company without attaching contacts', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ success: true }, 201));
	await client.surecontact.api.companies.create({ name: 'Example company' });
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual({
		name: 'Example company',
	});
});

it('redacts numeric template data from errors and preserves it in the request', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ message: 'Invalid customer reference 81234567' }, 422),
		);
	const args = {
		contact_uuid: contactId,
		template_uuid: 'b1d4e9f2-1234-4abc-8def-9876543210ab',
		variables: { customer_reference: 81234567 },
	};
	await expect(client.surecontact.api.emails.send(args)).rejects.toThrow(
		'Invalid customer reference [REDACTED]',
	);
	expect(JSON.parse(String(transport.mock.calls[0]?.[1]?.body))).toEqual(args);
});

it('rejects a failed or empty read response body', async () => {
	const unreadable = json({ success: true });
	jest
		.spyOn(unreadable, 'text')
		.mockRejectedValue(new Error('Synthetic read failure'));
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(unreadable)
		.mockResolvedValueOnce(json(undefined));
	await expect(client.surecontact.api.contacts.list({})).rejects.toThrow(
		'response body could not be read',
	);
	await expect(client.surecontact.api.contacts.list({})).rejects.toThrow(
		'returned no documented JSON response',
	);
});

it('rejects malformed email responses without retrying the send', async () => {
	const transport = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json({ success: true, data: 'unexpected' }, 202));
	await expect(
		client.surecontact.api.emails.send({
			contact_uuid: contactId,
			template_uuid: 'b1d4e9f2-1234-4abc-8def-9876543210ab',
		}),
	).rejects.toThrow('response did not match its documented schema');
	expect(transport).toHaveBeenCalledTimes(1);
});
