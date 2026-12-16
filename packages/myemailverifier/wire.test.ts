import { createCorsair } from 'corsair/core';
import { myemailverifier } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [myemailverifier({ key })] })
	.myemailverifier.api;

it('account.credits sends the documented GET request', async () => {
	const fixture = { credits: '7800' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.credits({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin).toBe('https://client.myemailverifier.com');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.href).toBe(
		'https://client.myemailverifier.com/verifier/getcredits/' +
			encodeURIComponent(key),
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.credits rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.credits({})).rejects.toThrow(/response/);
});

it('emails.verify sends the documented GET request', async () => {
	const fixture = {
		Address: 'test+form@example.com',
		catch_all: 'false',
		Status: 'Valid',
		Disposable_Domain: 'false',
		Role_Based: 'true',
		Free_Domain: 'false',
		Greylisted: 'false',
		Diagnosis: 'Mailbox Exists and Active',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.emails.verify({ email: 'test+form@example.com' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.myemailverifier.com/api/validate_single.php',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('apikey')).toEqual([key]);
	url.searchParams.delete('apikey');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		email: 'test+form@example.com',
	});
	expect(init?.body).toBeUndefined();
});
it('emails.verify rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.emails.verify({ email: 'test+form@example.com' }),
	).rejects.toThrow(/response/);
});
