import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpoints } from './endpoints';
import { teamup } from './index';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('image').toString('base64'),
	filename: 'studio.jpg',
	contentType: 'image/jpeg',
};
const empty = { count: 0, next: null, previous: null, results: [] };

it('uploads an image for one business', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ id: 5, url: 'https://example.org/5' }, { status: 201 }),
	);
	expect(
		await endpoints.images.upload(ctx, { file, provider_id: 6 }),
	).toMatchObject({ id: 5 });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://goteamup.com/api/v2/images');
	expect(new Headers(init?.headers).get('TeamUp-Provider-ID')).toBe('6');
	expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
	expect([...(init?.body as FormData).keys()]).toEqual(['image']);
	await expect(
		endpoints.images.upload(ctx, {
			file: { ...file, contentType: 'text/plain' },
		}),
	).rejects.toThrow('takes an image');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('downloads a signed waiver as a PDF', async () => {
	const spy = mock().mockResolvedValueOnce(new Response('%PDF-1.7 x'));
	expect(
		await endpoints.signedWaivers.downloadPdf(ctx, { id: 9 }),
	).toMatchObject({
		filename: 'waiver-9.pdf',
		contentType: 'application/pdf',
		byteLength: 10,
	});
	expect(new Headers(spy.mock.calls[0]![1]?.headers).get('Accept')).toBe(
		'application/pdf',
	);
	mock().mockResolvedValueOnce(Response.json({}));
	await expect(
		endpoints.signedWaivers.downloadPdf(ctx, { id: 9 }),
	).rejects.toThrow('Invalid or empty');
});
it('works as staff and joins lists the way TeamUp reads them', async () => {
	const spy = mock().mockImplementation(async () => Response.json(empty));
	await endpoints.attendances.list(ctx, { expand: ['event', 'customer'] });
	await endpoints.reports.attendances(ctx, { customers: [1, 2] });
	const [list, report] = spy.mock.calls.map(([url]) => String(url));
	expect(list).toBe(
		'https://goteamup.com/api/v2/attendances?expand=event%2Ccustomer',
	);
	expect(report).toBe(
		'https://goteamup.com/api/v2/reports/attendances/data?customers=1&customers=2',
	);
	expect(
		new Headers(spy.mock.calls[0]![1]?.headers).get('TeamUp-Request-Mode'),
	).toBe('provider');
});
it('does not email or send from the operations that only save', async () => {
	const spy = mock();
	const person = { first_name: 'Jane', last_name: 'Doe' };
	const wrong = [{ ...person, send_invitation_email: true }, person];
	for (const body of wrong)
		await expect(
			// The compiler refuses these too. This checks the schema an agent's call meets.
			endpoints.customers.create(ctx, { body } as never),
		).rejects.toThrow('body.send_invitation_email');
	for (const defer_sending of [false, undefined])
		await expect(
			endpoints.broadcasts.create(ctx, {
				body: {
					message: 'Hi',
					use_case: 'general',
					target_recipients: { query: {}, query_type: 'attendance' },
					defer_sending,
				},
			} as never),
		).rejects.toThrow('body.defer_sending');
	expect(spy).not.toHaveBeenCalled();
});
it('refuses a bulk change that names nobody', async () => {
	const spy = mock();
	for (const customers of [{}, undefined])
		await expect(
			// The compiler refuses the missing one too.
			endpoints.customers.deleteMany(ctx, { body: { customers } } as never),
		).rejects.toThrow('body.customers');
	await expect(
		endpoints.events.cancel(ctx, { body: { events: {} } }),
	).rejects.toThrow('body.events');
	await expect(
		endpoints.customers.resendInvites(ctx, { body: { page: 1 } }),
	).rejects.toThrow('body.ids');
	await expect(
		endpoints.customerMemberships.extend(ctx, {
			body: { days: 7, customermembership_ids: [] },
		}),
	).rejects.toThrow('body.customermembership_ids');
	expect(spy).not.toHaveBeenCalled();
});
it('returns customer text and field names as TeamUp sent them', async () => {
	const customer = {
		id: 1,
		first_name: 'Jane',
		field_values: [{ token: 'kept', value: 'your code is 123456' }],
		notes: 'https://example.com/reset-password/{{token}}?token=abc',
	};
	mock().mockResolvedValueOnce(Response.json(customer));
	expect(await endpoints.customers.get(ctx, { id: 1 })).toEqual(customer);
});

type Tenant = {
	keys: {
		issue_new_dek: () => Promise<string>;
		set_api_key: (key: string) => Promise<void>;
	};
	api: { businesses: { list: (args: object) => Promise<object> } };
};
describe('M2M token', () => {
	const used = (spy: ReturnType<typeof mock>) =>
		spy.mock.calls
			.filter(([url]) => String(url).startsWith('https://goteamup.com'))
			.map(([, init]) => new Headers(init?.headers).get('Authorization'));
	it('comes from the options without a database', async () => {
		const spy = mock().mockImplementation(async () => Response.json(empty));
		const app = createCorsair({
			plugins: [teamup({ authType: 'api_key', key: 'option-token' })],
		});
		await app.teamup.api.businesses.list({});
		expect(used(spy)).toEqual(['Bearer option-token']);
	});
	async function stored(tenant: string, run: (app: Tenant) => Promise<void>) {
		const db = createTestDatabase();
		try {
			await createIntegrationAndAccount(db.db, 'teamup', tenant);
			const app = createCorsair({
				plugins: [teamup({ authType: 'api_key', key: 'option-token' })],
				database: db.db,
				kek: randomBytes(32).toString('base64'),
				multiTenancy: true,
			});
			await run(app.withTenant(tenant).teamup);
		} finally {
			db.cleanup();
		}
	}
	it('prefers the saved token', async () => {
		const spy = mock().mockImplementation(async () => Response.json(empty));
		await stored('default', async (app) => {
			await app.keys.issue_new_dek();
			await app.keys.set_api_key('saved-token');
			await app.api.businesses.list({});
		});
		expect(used(spy)).toEqual(['Bearer saved-token']);
	});
	it('never lends the option to another tenant', async () => {
		const spy = mock().mockImplementation(async () => Response.json(empty));
		await stored('second', async (app) => {
			await expect(app.api.businesses.list({})).rejects.toThrow();
		});
		expect(used(spy)).toEqual([]);
	});
});

it('takes files over https only', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const file = 'http://files.invalid/x.png';
	for (const upload of [() => endpoints.images.upload(ctx, { file })])
		await expect(upload()).rejects.toThrow('must stay on https');
	expect(spy).not.toHaveBeenCalled();
});
