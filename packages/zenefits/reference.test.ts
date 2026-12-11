import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { resolveCompanyLink } from './client';
import {
	createZenefitsOperation,
	getZenefitsOutputSchema,
	ZENEFITS_OPERATION_IDS,
} from './endpoints';
import { ZenefitsManifestSchema } from './endpoints/manifest';
import type { ZenefitsOperationId } from './endpoints/operation-types';
import type { ZenefitsContext } from './index';
import { zenefits } from './index';
import type { Echo } from './privacy';
import { collectEcho, maskOutput, scrubText } from './privacy';
import contracts from './reference-fixtures.json';
import manifest from './zenefits-manifest.json';

const host = 'https://api.trinet.com';
const token = 'mock-trinet-access';
const ctx = { key: token } as ZenefitsContext;
const api = () =>
	createCorsair({ plugins: [zenefits({ key: token })] }).zenefits.api;

it('validates the manifest with one wire fixture per operation', () => {
	expect(ZenefitsManifestSchema.safeParse(manifest).success).toBe(true);
	expect(contracts.map(({ id }) => id).sort()).toEqual(
		[...ZENEFITS_OPERATION_IDS].sort(),
	);
});

it.each(contracts)(
	'uses the documented URL and payload for $id',
	async (contract) => {
		const sample = contract.success[0];
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				sample == null
					? new Response(null, { status: 204 })
					: Response.json(sample),
			);
		const op = createZenefitsOperation(contract.id as ZenefitsOperationId) as (
			ctx: ZenefitsContext,
			args: object,
		) => Promise<unknown>;
		const result = await op(ctx, contract.args);
		const [url, request] = send.mock.calls[0] ?? [];
		const parsed = new URL(String(url));
		expect(parsed.origin).toBe(host);
		expect(parsed.pathname).toBe(contract.path);
		expect(request?.method).toBe(contract.method);
		expect(new Headers(request?.headers).get('Authorization')).toBe(
			`Bearer ${token}`,
		);
		expect(Object.fromEntries(parsed.searchParams)).toEqual(
			Object.fromEntries(
				Object.entries(contract.query).map(([key, value]) => [
					key,
					String(value),
				]),
			),
		);
		expect(request?.body ? JSON.parse(String(request.body)) : null).toEqual(
			contract.body ?? null,
		);
		expect(result).toEqual(
			sample == null ? { ok: true, status: 204 } : maskOutput(sample, token),
		);
	},
);

it('parses every published success example', () => {
	const failed = contracts.flatMap(({ id, success }) =>
		success
			.filter(
				(value) =>
					value !== null &&
					!getZenefitsOutputSchema(id).safeParse(maskOutput(value, token))
						.success,
			)
			.map(() => id),
	);
	expect(failed).toEqual([]);
});

it('pages through the people cursor and expands the documented relationships', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				data: {
					data: [{ id: '2' }],
					next_url: `${host}/core/people?starting_after=2`,
				},
				error: 'null',
				status: 200,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				data: { data: [{ id: '3' }], next_url: null },
				error: null,
				status: 200,
			}),
		);
	expect(
		await api().people.list({
			limit: 20,
			includes: 'manager.location employments',
		}),
	).toMatchObject({
		data: { next_url: 'https://api.trinet.com/core/people?starting_after=2' },
	});
	expect(
		await api().people.list({ starting_after: '2', limit: 20 }),
	).toMatchObject({ data: { data: [{ id: '3' }] } });
	const requests = send.mock.calls.map(([url, init]) => {
		const parsed = new URL(String(url));
		return [
			parsed.origin + parsed.pathname,
			init?.method,
			Object.fromEntries(parsed.searchParams),
		];
	});
	expect(requests).toEqual([
		[
			'https://api.trinet.com/core/people',
			'GET',
			{ limit: '20', includes: 'manager.location employments' },
		],
		[
			'https://api.trinet.com/core/people',
			'GET',
			{ limit: '20', starting_after: '2' },
		],
	]);
});

it('posts installation status and omits a successful empty response body', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		await api().installations.updateStatus({
			installationId: '1',
			status: 'ok',
		}),
	).toEqual({
		ok: true,
		status: 204,
	});
	expect(send).toHaveBeenCalledWith(
		'https://api.trinet.com/platform/company_installs/1/status_changes/',
		expect.objectContaining({ method: 'POST', body: '{"status":"ok"}' }),
	);
});

it('sends app-defined data as the entire JSON document', async () => {
	const send = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await api().flows.updateFields({
		flowId: '1',
		fields: { zenexpense_initial_hire_expense_credit: 100 },
	});
	expect(send).toHaveBeenCalledWith(
		'https://api.trinet.com/platform/flows/1/fields_changes/',
		expect.objectContaining({
			method: 'POST',
			body: '{"zenexpense_initial_hire_expense_credit":100}',
		}),
	);
});

it('keeps a vendor status reason and masks the echoed bearer token', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error: { message: 'Token is invalid.', detail: token },
				status: 401,
				object: '/meta/response',
			},
			{ status: 401 },
		),
	);
	await expect(api().companies.list({})).rejects.toMatchObject({
		status: 401,
		message: expect.stringContaining('Token is invalid.'),
	});
});

it.each(['', ' '])(
	'skips a blank custom or credential value when masking errors (%p)',
	(blank) => {
		const echoes: Echo[] = [];
		collectEcho(blank, {}, 'api_key', echoes);
		collectEcho(blank, {}, 'policy', echoes);
		expect(echoes).toEqual([]);
		expect(scrubText('Invalid policy.', [{ text: blank, exact: false }])).toBe(
			'Invalid policy.',
		);
	},
);

it('refuses restricted expansions before calling TriNet', async () => {
	await expect(
		api().people.list({ includes: 'manager.banks' }),
	).rejects.toThrow('restricted fields');
});

it('uses the stored Custom Integration token before the default option', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'zenefits');
		const corsair = createCorsair({
			plugins: [zenefits({ key: token })],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const keys = corsair.zenefits.keys;
		await keys.issue_new_dek();
		const reply = {
			data: { data: [], next_url: null },
			error: null,
			status: 200,
		};
		const send = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(reply))
			.mockResolvedValueOnce(Response.json(reply));
		await corsair.zenefits.api.companies.list({});
		await keys.set_api_key('mock-saved-key');
		await corsair.zenefits.api.companies.list({});
		expect(
			send.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([`Bearer ${token}`, 'Bearer mock-saved-key']);
	} finally {
		db.cleanup();
	}
});

it('discovers a tenant company by expanding company on the authorized /core/me response', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: { company: { data: { id: '48', name: 'TriNet' } } },
			error: null,
			status: 200,
		}),
	);
	expect(await resolveCompanyLink({ access_token: token })).toEqual({
		linkType: 'company_id',
		externalId: '48',
	});
	expect(fetcher).toHaveBeenCalledWith(
		'https://api.trinet.com/core/me?includes=company',
		expect.objectContaining({
			method: 'GET',
			headers: { Authorization: `Bearer ${token}` },
		}),
	);
});
