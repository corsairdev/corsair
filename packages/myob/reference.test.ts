import { createCorsair } from 'corsair/core';
import { myob } from './index';

const companyId = '0c7fc03e-e474-42dc-9a46-2fa91694d984';
const customerId = 'dde4659b-7bb3-4ef7-9312-c13b2fa02f58';
const api = () =>
	createCorsair({
		plugins: [myob({ key: 'mock-myob-access', clientId: 'mock-myob-app' })],
	}).myob.api;

function reply(body: unknown, status = 200, headers?: Record<string, string>) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(body === undefined ? undefined : JSON.stringify(body), {
				status,
				headers,
			}),
		);
}

it('sends the documented version and app headers and follows OData paging', async () => {
	const next = `https://api.myob.com/accountright/${companyId}/Contact/Customer?$top=1&$skip=1`;
	const fetch = reply({
		Items: [{ UID: customerId, LastName: 'Postman', IsIndividual: true }],
		Count: 2,
		NextPageLink: next,
	});
	fetch.mockResolvedValueOnce(
		new Response(JSON.stringify({ Items: [], Count: 2, NextPageLink: null })),
	);
	await expect(
		api().customers.list({ companyId, top: 1, skip: 0 }),
	).resolves.toHaveProperty('NextPageLink', next);
	await expect(
		api().customers.list({ companyId, top: 1, skip: 1 }),
	).resolves.toHaveProperty('Items', []);
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		`https://api.myob.com/accountright/${companyId}/Contact/Customer?%24top=1&%24skip=0`,
		`https://api.myob.com/accountright/${companyId}/Contact/Customer?%24top=1&%24skip=1`,
	]);
	const headers = new Headers(fetch.mock.calls[0]?.[1]?.headers);
	expect(headers.get('authorization')).toBe('Bearer mock-myob-access');
	expect(headers.get('x-myobapi-key')).toBe('mock-myob-app');
	expect(headers.get('x-myobapi-version')).toBe('v2');
});

it('returns the safe Location from a customer creation and sends the official JSON fields', async () => {
	const location = `https://api.myob.com/accountright/${companyId}/Contact/Customer/${customerId}`;
	const fetch = reply(undefined, 201, { Location: location });
	const input = {
		LastName: 'Postman',
		FirstName: 'Test',
		IsIndividual: true,
		DisplayID: 'PMN001',
	};
	await expect(
		api().customers.create({ companyId, ...input }),
	).resolves.toEqual({ success: true, status: 201, location });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		`https://api.myob.com/accountright/${companyId}/Contact/Customer`,
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(input);
});

it('ties the customer replacement UID to the path and preserves RowVersion', async () => {
	const fetch = reply(undefined, 200);
	const input = { RowVersion: '-2085166627472539648', LastName: 'Postman' };
	await expect(
		api().customers.update({ companyId, recordId: customerId, ...input }),
	).resolves.toMatchObject({ success: true, status: 200 });
	const [url, init] = fetch.mock.calls[0] ?? [];
	expect(url).toBe(
		`https://api.myob.com/accountright/${companyId}/Contact/Customer/${customerId}`,
	);
	expect(init?.method).toBe('PUT');
	expect(JSON.parse(String(init?.body))).toEqual({ UID: customerId, ...input });
});

it('deletes a contact with a bodyless DELETE', async () => {
	const fetch = reply(undefined, 204);
	await expect(
		api().customers.delete({ companyId, recordId: customerId }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(fetch.mock.calls[0]).toEqual([
		`https://api.myob.com/accountright/${companyId}/Contact/Customer/${customerId}`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	]);
});

it.each(['', ' ', '-'])(
	'preserves the error reason with punctuation-only MYOB input (%j)',
	async (description) => {
		reply(
			{
				Errors: [
					{
						Name: 'ValidationError',
						Message: 'The description is missing: "".',
						AdditionalDetails: 'Description',
						ErrorCode: 10,
						Severity: 'Error',
					},
				],
			},
			400,
		);
		await expect(
			api().accounts.create({
				companyId,
				Name: 'Postman Example Account',
				Number: 9901,
				Classification: 'OtherExpense',
				Type: 'OtherLiability',
				Description: description,
			}),
		).rejects.toMatchObject({
			status: 400,
			message: 'Myob 400: The description is missing: "". (10) Description',
		});
	},
);

it('rejects an unexpected address key before sending a customer write', async () => {
	const input = {
		companyId,
		IsIndividual: false,
		CompanyName: 'Northwind Accounts',
		Addresses: [{ SecretUserField: 'invalid' }],
	};
	const create = api().customers.create;
	await expect(
		create(input as unknown as Parameters<typeof create>[0]),
	).rejects.toThrow(/unknown field/);
});
