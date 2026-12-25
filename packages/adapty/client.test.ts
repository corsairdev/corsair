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
		app().accessLevels.grant({ customer_user_id: 'a', access_level_id: 'b' }),
	).rejects.toThrow('Check the outcome before retrying');
});
