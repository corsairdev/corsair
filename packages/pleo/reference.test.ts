import { createCorsair } from 'corsair/core';
import type { ApiError } from 'corsair/http';
import { downloadPublicFile } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { pleoEndpointsNested as endpoints } from './endpoints/catalog';
import { getPleoOutputSchema } from './endpoints/openapi-schema';
import type { PleoContext, PleoKeyBuilderContext } from './index';
import { pleo } from './index';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	downloadPublicFile: jest.fn(),
}));

const companyId = '123e4567-e89b-12d3-a456-426614174006';
const accountId = '123e4567-e89b-12d3-a456-426614174005';
const cursor = 'QYGEX3OMBNHJZHOWD74B7B5JOE=AAAAAADJIF7KOJOZKTAA';
const key = 'mock-pleo-standalone';
const basic = (value: string) =>
	`Basic ${Buffer.from(`${value}:`).toString('base64')}`;

function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

const employeePage = {
	data: [
		{
			id: 'abcdefgh-1234-5abc-6789-de01234fa12b',
			companyId: '12abc3d4-e567-890e-1234-abc56e78fabc',
			firstName: 'Simon',
			lastName: 'Schöt',
			email: 'simon.scottie@pleo.dev',
			phone: '+298200000',
		},
	],
	pagination: {
		hasPreviousPage: false,
		hasNextPage: true,
		startCursor: '72GNR65XMJGXDAWIZ4EUE3FFNQ=AAAAAADJIF7KOJHFGDAA',
		endCursor: cursor,
		total: 36,
	},
};

const bankCharges = {
	data: {
		archived: false,
		code: '2001',
		companyId,
		externalId: 'External Id',
		id: accountId,
		name: 'Bank Charges',
		taxCodeExternalId: 'IVA 20',
	},
};

function context(): PleoContext {
	return {
		key,
		options: {},
		db: {},
		endpoints: {},
		$getAccountId: async () => 'test-account',
	} as unknown as PleoContext;
}

it('requests the next employee page with the returned cursor and Basic auth', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, employeePage))
		.mockResolvedValueOnce(
			reply(200, {
				data: [],
				pagination: { hasNextPage: false, hasPreviousPage: true },
			}),
		);
	const c = createCorsair({ plugins: [pleo({ key, environment: 'staging' })] });
	const result = await c.pleo.api.employees.list({ limit: 1 });
	expect(result).toEqual(employeePage);
	await c.pleo.api.employees.list({ limit: 1, after: cursor });
	expect(fetcher.mock.calls.map(([url]) => String(url))).toEqual([
		'https://external.staging.pleo.io/v2/employees?limit=1',
		'https://external.staging.pleo.io/v2/employees?after=QYGEX3OMBNHJZHOWD74B7B5JOE%3DAAAAAADJIF7KOJOZKTAA&limit=1',
	]);
	for (const [, init] of fetcher.mock.calls) {
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(basic(key));
	}
});

it('uses stored credentials and environments before default options with a database', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'pleo');
		const c = createCorsair({
			plugins: [pleo({ key, environment: 'staging' })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.pleo;
		await keys.issue_new_dek();
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(200, employeePage))
			.mockResolvedValueOnce(reply(200, employeePage))
			.mockResolvedValueOnce(reply(200, employeePage));
		expect(await keys.get_api_key()).toBeNull();
		await c.pleo.api.employees.list({});
		await keys.set_api_key('mock-pleo-stored');
		await keys.set_environment('production');
		await c.pleo.api.employees.list({});
		await keys.set_environment(null);
		await c.pleo.api.employees.list({});
		expect(
			fetcher.mock.calls.map(([url, init]) => [
				String(url),
				new Headers(init?.headers).get('authorization'),
			]),
		).toEqual([
			['https://external.staging.pleo.io/v2/employees', basic(key)],
			['https://external.pleo.io/v2/employees', basic('mock-pleo-stored')],
			[
				'https://external.staging.pleo.io/v2/employees',
				basic('mock-pleo-stored'),
			],
		]);
	} finally {
		db.cleanup();
	}
});

it('sends the documented chart of accounts create and delete requests', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, bankCharges))
		.mockResolvedValueOnce(reply(204));
	const create = {
		archived: false,
		code: '2001',
		companyId,
		externalId: 'External Id',
		name: 'Bank Charges',
		taxCodeExternalId: 'IVA 20',
	};
	await expect(endpoints.accounts.create(context(), create)).resolves.toEqual(
		bankCharges,
	);
	await expect(
		endpoints.accounts.delete(context(), { accountId }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(fetcher).toHaveBeenCalledTimes(2);
	const [createUrl, createInit] = fetcher.mock.calls[0] ?? [];
	const [deleteUrl, deleteInit] = fetcher.mock.calls[1] ?? [];
	expect(String(createUrl)).toBe(
		'https://external.pleo.io/v1/chart-of-accounts',
	);
	expect(createInit?.method).toBe('POST');
	expect(JSON.parse(String(createInit?.body))).toEqual(create);
	expect(String(deleteUrl)).toBe(
		`https://external.pleo.io/v1/chart-of-accounts/${accountId}`,
	);
	expect(deleteInit?.method).toBe('DELETE');
	expect(deleteInit?.body).toBeUndefined();
});

it('keeps the documented export error code and reason', async () => {
	const providerBody = {
		type: 'INVALID_EXPORT_JOB_STATUS_CHANGE',
		message: 'Export Job status change failed',
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(422, providerBody));
	await expect(
		endpoints.exportJobs.recordEvent(context(), {
			jobId: 'b4c4d068-ebbe-45b7-b562-2f16f0deb8b9',
			event: 'started',
		}),
	).rejects.toMatchObject({
		status: 422,
		message:
			'Pleo 422: Export Job status change failed (INVALID_EXPORT_JOB_STATUS_CHANGE)',
		body: providerBody,
	} satisfies Partial<ApiError>);
});

it.each(['', ' ', '-'])(
	'preserves the vendor reason for empty or punctuation input %j',
	async (value) => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			reply(400, {
				message: 'Invalid code: "" (empty), check the team name.',
			}),
		);
		await expect(
			endpoints.teams.update(context(), {
				teamId: '123e4567-e89b-12d3-a456-426614174000',
				code: value,
				name: value,
			}),
		).rejects.toThrow(
			'Pleo 400: Invalid code: "" (empty), check the team name.',
		);
	},
);

it('scrubs employee data and an echoed Basic credential from errors', async () => {
	const encoded = Buffer.from(`${key}:`).toString('base64');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(400, {
			message: `Authorization ${encoded} rejected for person@example.com +14155550100.`,
		}),
	);
	await expect(endpoints.employees.list(context(), {})).rejects.toThrow(
		'Pleo 400: Authorization [REDACTED] rejected for [REDACTED] [REDACTED].',
	);
});

it('validates nested batch account fields before making any request', async () => {
	await expect(
		endpoints.accounts.createMany(context(), {
			companyId,
			items: [
				{
					archived: false,
					externalId: '2001',
					name: 'Bank Charges',
					accountTypo: 'liability',
				},
			],
		} as never),
	).rejects.toThrow(/items.0: 1 unknown field/);
});

it('returns successful status with empty reads and malformed writes', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200))
		.mockResolvedValueOnce(
			reply(201, [{ secretKey: 'mock-sensitive', accountNumber: '123456789' }]),
		);
	await expect(endpoints.employees.list(context(), {})).resolves.toEqual({
		success: true,
		status: 200,
	});
	await expect(
		endpoints.accounts.create(context(), {
			archived: false,
			companyId,
			externalId: '2001',
			name: 'Bank Charges',
		}),
	).resolves.toEqual({ success: true, status: 201, body: [{}] });
});

it('uses the Pleo receipt URL internally and returns only downloaded bytes', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply(200, {
			data: {
				url: 'https://files.example.com/receipt.pdf?X-Amz-Signature=mock-signature',
			},
		}),
	);
	jest.mocked(downloadPublicFile).mockResolvedValueOnce({
		bytes: new Uint8Array([37, 80, 68, 70]),
		contentType: 'application/pdf',
		filename: 'receipt.pdf',
		url: 'https://files.example.com/receipt.pdf',
	});
	await expect(
		endpoints.receipts.download(context(), {
			accountingEntryId: 'edb5d48e-6956-4e78-813c-cb27ab8ae2fb',
			receiptId: '123e4567-e89b-12d3-a456-426614174000',
		}),
	).resolves.toMatchObject({ byteLength: 4, contentType: 'application/pdf' });
	expect(String(fetcher.mock.calls[0]?.[0])).toBe(
		'https://external.pleo.io/v1/accounting-entries/edb5d48e-6956-4e78-813c-cb27ab8ae2fb/receipts/123e4567-e89b-12d3-a456-426614174000',
	);
	expect(downloadPublicFile).toHaveBeenCalledWith(
		'https://files.example.com/receipt.pdf?X-Amz-Signature=mock-signature',
	);
});

it('refreshes a named tenant against the same staging environment used by sign-in and API calls', async () => {
	const plugin = pleo({ authType: 'oauth_2', environment: 'staging' });
	const rotated = jest.fn();
	const keys = {
		get_integration_credentials: async () => ({
			client_id: 'mock-partner-app',
			client_secret: 'mock-partner-secret',
		}),
		get_access_token: async () => 'mock-expired-access',
		get_refresh_token: async () => 'mock-refresh-token',
		get_expires_at: async () => '1',
		set_access_token: jest.fn(),
		set_refresh_token: rotated,
		set_expires_at: jest.fn(),
		set_scope: jest.fn(),
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(200, {
				access_token: 'mock-new-access',
				refresh_token: 'mock-new-refresh',
				expires_in: 3600,
			}),
		)
		.mockResolvedValueOnce(reply(200, employeePage));
	expect(plugin.oauthConfig?.authUrl).toBe(
		'https://auth.staging.pleo.io/oauth/authorize',
	);
	expect(plugin.oauthConfig?.pkce).toBe(true);
	const access = await plugin.keyBuilder?.(
		{
			authType: 'oauth_2',
			tenantId: 'ledger-partner',
			keys,
		} as unknown as Parameters<NonNullable<typeof plugin.keyBuilder>>[0],
		'endpoint',
	);
	const [tokenUrl, tokenInit] = fetcher.mock.calls[0] ?? [];
	expect(String(tokenUrl)).toBe('https://auth.staging.pleo.io/oauth/token');
	expect(tokenInit?.method).toBe('POST');
	expect(new Headers(tokenInit?.headers).get('authorization')).toBe(
		`Basic ${Buffer.from('mock-partner-app:mock-partner-secret').toString('base64')}`,
	);
	expect(
		Object.fromEntries(new URLSearchParams(String(tokenInit?.body))),
	).toEqual({
		grant_type: 'refresh_token',
		refresh_token: 'mock-refresh-token',
	});
	expect(rotated).toHaveBeenCalledWith('mock-new-refresh');
	await expect(
		endpoints.employees.list(
			{
				...context(),
				key: access ?? '',
				options: plugin.options,
				tenantId: 'ledger-partner',
			} as PleoContext,
			{},
		),
	).resolves.toEqual(employeePage);
	const [apiUrl, apiInit] = fetcher.mock.calls[1] ?? [];
	expect(String(apiUrl)).toBe('https://external.staging.pleo.io/v2/employees');
	expect(new Headers(apiInit?.headers).get('authorization')).toBe(
		'Bearer mock-new-access',
	);
});

const examples = require('./reference-examples.json') as Record<
	string,
	unknown[]
>;

it.each(Object.entries(examples))(
	'%s accepts all published 2xx response examples',
	(operation, bodies) => {
		for (const body of bodies)
			expect(getPleoOutputSchema(operation).safeParse(body).success).toBe(true);
	},
);
