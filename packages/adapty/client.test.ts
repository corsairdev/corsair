import { createCorsair } from 'corsair/core';
import { adapty } from './index';

const app = (extra: object = {}) =>
	createCorsair({
		plugins: [adapty({ key: 'main', permissions: { mode: 'open' }, ...extra })],
	}).adapty.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const refuse = (status: number, body: object) =>
	mock.mockResolvedValueOnce(Response.json(body, { status }));

it('names a user in a header, never in the address or body', async () => {
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const id = '3286abd3-48b0-4e9c-a5f6-ac0a006804a6';
	await app().profiles.delete({ profile_id: id });
	const [address, init] = mock.mock.calls[0]!;
	const headers = new Headers(init?.headers);
	expect(String(address)).not.toContain(id);
	expect(init?.body).toBeUndefined();
	expect(headers.get('adapty-profile-id')).toBe(id);
	expect(headers.has('adapty-customer-user-id')).toBe(false);
});

it('takes all keys from the stored account or all from the options', async () => {
	const options = { key: 'own', mailKey: 'own-mail', publicKey: 'own-web' };
	const build = async (keys: object) =>
		JSON.parse(
			String(
				await adapty(options).keyBuilder!(
					// Only the parts the key builder reads.
					{ tenantId: 'default', hasExplicitAccount: false, keys } as never,
					'endpoint',
				),
			),
		);
	const get_mail_key = async () => 'stored-mail';
	expect(
		await build({ get_api_key: async () => 'stored', get_mail_key }),
	).toEqual({ key: 'stored', mailKey: 'stored-mail' });
	// A mail key without its secret key may belong to another app.
	expect(await build({ get_mail_key })).toEqual(options);
});

it('names the key an operation needs', async () => {
	await expect(
		app().mail.deleteProfile({ email: 'a@example.com' }),
	).rejects.toThrow('needs the Adapty Mail secret key');
	await expect(
		app().web.addAttribution({ status: 'organic', customer_user_id: 'a' }),
	).rejects.toThrow('needs the public SDK key');
	expect(mock).not.toHaveBeenCalled();
	refuse(403, {
		errors: [
			{
				message: "Secret key doesn't exist",
				error_code: 'secret_key_does_not_exist_error',
				status_code: 403,
				field_name: null,
			},
		],
	});
	await expect(
		app({ mailKey: 'other' }).mail.deleteProfile({ email: 'a@example.com' }),
	).rejects.toThrow('check the Adapty Mail secret key');
	refuse(401, {});
	await expect(
		app({ publicKey: 'other' }).web.addAttribution({
			status: 'organic',
			customer_user_id: 'a',
		}),
	).rejects.toThrow('check the public SDK key');
});

it('explains what Adapty documents and leaves other words out', async () => {
	refuse(400, {
		errors: [{ source: 'currency_code', errors: ['jane@example.com has 3'] }],
		error_code: 'insufficient_balance',
		status_code: 400,
	});
	const spend = app().currency.createTransaction({
		customer_user_id: 'a',
		idempotency_key: '7b0a3c52-2f0e-4c67-9a53-0d7d1c1f5b11',
		items: [{ currency_code: 'COINS', amount: -10 }],
	});
	await expect(spend).rejects.toThrow(
		'(400 insufficient_balance): the user does not have that much of this currency. Check currency_code.',
	);
	await expect(spend).rejects.not.toThrow('jane');
	// Some routes send words where others send objects.
	refuse(404, {
		errors: ['Profile not found'],
		error_code: 'profile_not_found',
		status_code: 404,
	});
	await expect(
		app().integrationIds.get({ customer_user_id: 'a' }),
	).rejects.toThrow('there is no profile for this user');
});

it('reports a wrong key as 401', async () => {
	// The answer of the live server.
	refuse(401, {
		errors: {
			non_field_errors: ['Authentication credentials were not provided.'],
		},
		status_code: 401,
	});
	await expect(app().paywalls.list({})).rejects.toMatchObject({ status: 401 });
});

it('says to check the outcome when an answer is lost', async () => {
	mock.mockResolvedValueOnce(new Response('<html>'));
	await expect(
		app().accessLevels.grant({
			customer_user_id: 'a',
			access_level_id: 'b',
			expires_at: null,
		}),
	).rejects.toThrow('Check the outcome before retrying');
});

const at = '2026-12-10T10:00:00Z';
const person = {
	external_profile_id: 'u',
	external_created_at: at,
	email: 'a@example.com',
};

it('goes to the servers of the region', async () => {
	mock.mockImplementation(async () => Response.json({ data: [] }));
	const hosts = async (region?: string) => {
		mock.mockClear();
		await app({ region }).paywalls.list({});
		return mock.mock.calls.map(([url]) => new URL(String(url)).host);
	};
	expect(await hosts()).toEqual(['api.adapty.io']);
	expect(await hosts('')).toEqual(['api.adapty.io']);
	expect(await hosts('US')).toEqual(['api.adapty.io']);
	expect(await hosts('eu')).toEqual(['api-eu.adapty.io']);
	await expect(hosts('asia')).rejects.toThrow('region');
	expect(mock).not.toHaveBeenCalled();
});

it('never sends an EU key to an address Adapty does not document', async () => {
	const eu = app({ region: 'eu', mailKey: 'mail', publicKey: 'web' });
	await expect(
		eu.analytics.getChart({
			chart_id: 'mrr',
			filters: { date: ['2026-12-01'] },
		}),
	).rejects.toThrow('no EU address for analytics. Nothing was sent');
	await expect(
		eu.mail.deleteProfile({ email: 'a@example.com' }),
	).rejects.toThrow('no EU address for Adapty Mail. Nothing was sent');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(new Response(null, { status: 201 }));
	await eu.web.addAttribution({ status: 'organic', customer_user_id: 'a' });
	expect(new URL(String(mock.mock.calls[0]?.[0])).host).toBe(
		'api-eu.adapty.io',
	);
});

it('stops only mail when the mail key is no key', async () => {
	const other = app({ mailKey: 'not a key' });
	mock.mockResolvedValueOnce(Response.json({ data: [] }));
	await other.paywalls.list({});
	await expect(
		other.mail.deleteProfile({ email: 'a@example.com' }),
	).rejects.toThrow('mail_key');
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	[{ email_consent: 'yes' }, { email_consent: true }],
	[{ email_consent: 'no' }, { email_consent: false }],
	[{ email_consent: 'keep', already_saved: true }, {}],
] as const)('saves the consent %j as %j', async (given, sent) => {
	mock.mockResolvedValueOnce(Response.json({}));
	await app({ mailKey: 'mail' }).mail.saveProfile({ ...person, ...given });
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toEqual({
		...person,
		...sent,
	});
});

it('keeps no answer that may not be there', async () => {
	await expect(
		app({ mailKey: 'mail' }).mail.saveProfile({
			...person,
			email_consent: 'keep',
		}),
	).rejects.toThrow('a new person without an answer gets marketing email');
	expect(mock).not.toHaveBeenCalled();
});

it('names no customer in an error about a name', async () => {
	const wrong: Error = await app({ mailKey: 'mail' })
		.mail.saveProfile({
			...person,
			email_consent: 'no',
			// A name nobody documented, with a value of the wrong kind.
			custom_attributes: { 'jane@example.com': {} } as never,
		})
		.then(
			() => new Error('no failure'),
			(e) => e,
		);
	expect(wrong.message).toContain('input at custom_attributes.…');
	expect(wrong.message).not.toContain('jane');
});

it('sends null for a value that no longer holds', async () => {
	mock.mockResolvedValueOnce(Response.json({ data: {} }));
	await app()
		.accessLevels.grant({
			customer_user_id: 'a',
			access_level_id: 'b',
			expires_at: null,
		})
		.catch(() => undefined);
	expect(mock.mock.calls[0]?.[1]?.body).toBe(
		'{"access_level_id":"b","expires_at":null}',
	);
});

it.each(['Failed', 'false', '{"status":"rejected"}'])(
	'does not take %s for an erased user',
	async (body) => {
		mock.mockResolvedValueOnce(new Response(body));
		await expect(
			app().profiles.delete({ customer_user_id: 'a' }),
		).rejects.toThrow('Check the outcome before retrying');
	},
);
