import { createCorsair } from 'corsair/core';
import { mailjetEndpointMeta } from './endpoints';
import { mailjet } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [mailjet({ key, secret: 'second', permissions: { mode: 'open' } })],
}).mailjet.api;
const readonly = createCorsair({
	plugins: [
		mailjet({ key, secret: 'second', permissions: { mode: 'readonly' } }),
	],
}).mailjet.api;
it('apikeytotals.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.apikeytotals.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['apikeytotals.list'].riskLevel).toBe('read');
	expect(await api.apikeytotals.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/apikeytotals',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bouncestatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bouncestatistics.get>[0] = {
		message_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['bouncestatistics.get'].riskLevel).toBe('read');
	expect(await api.bouncestatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/bouncestatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('bouncestatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bouncestatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['bouncestatistics.list'].riskLevel).toBe('read');
	expect(await api.bouncestatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/bouncestatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigngraphstatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigngraphstatistics.get>[0] = {
		campaign_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaigngraphstatistics.get'].riskLevel).toBe(
		'read',
	);
	expect(await api.campaigngraphstatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigngraphstatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigngraphstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigngraphstatistics.list>[0] = {
		IDS: 'ids_1',
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaigngraphstatistics.list'].riskLevel).toBe(
		'read',
	);
	expect(await api.campaigngraphstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigngraphstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ IDS: ['ids_1'], Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaignoverview.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignoverview.get>[0] = {
		ID: 1,
		IDType: 'idtype_1',
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaignoverview.get'].riskLevel).toBe('read');
	expect(await api.campaignoverview.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaignoverview/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ IDType: ['idtype_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaignoverview.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignoverview.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaignoverview.list'].riskLevel).toBe('read');
	expect(await api.campaignoverview.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaignoverview',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.get>[0] = { campaign_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaigns.get'].riskLevel).toBe('read');
	expect(await api.campaigns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaign/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaigns.list'].riskLevel).toBe('read');
	expect(await api.campaigns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaign',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.campaigns.update>[0] = {
		campaign_ID: 1,
		body: { IsDeleted: false },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaigns.update'].riskLevel).toBe('write');
	await expect(readonly.campaigns.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaign/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaignstatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignstatistics.get>[0] = {
		campaign_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaignstatistics.get'].riskLevel).toBe('read');
	expect(await api.campaignstatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaignstatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaignstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['campaignstatistics.list'].riskLevel).toBe('read');
	expect(await api.campaignstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaignstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('clickstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.clickstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['clickstatistics.list'].riskLevel).toBe('read');
	expect(await api.clickstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/clickstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactData.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contactData.delete>[0] = { contact_ID: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['contactData.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contactData.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contactData.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactdata/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactData.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactData.get>[0] = { contact_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactData.get'].riskLevel).toBe('read');
	expect(await api.contactData.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactdata/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactData.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactData.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactData.list'].riskLevel).toBe('read');
	expect(await api.contactData.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactdata',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactData.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.contactData.update>[0] = {
		contact_ID: 1,
		body: { Data: [{ Name: 'Example' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactData.update'].riskLevel).toBe('write');
	await expect(readonly.contactData.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contactData.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactdata/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contactMetadata.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contactMetadata.create>[0] = {
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['contactMetadata.create'].riskLevel).toBe('write');
	await expect(readonly.contactMetadata.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contactMetadata.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactmetadata',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contactMetadata.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contactMetadata.delete>[0] = {
		contactmetadata_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['contactMetadata.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contactMetadata.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contactMetadata.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactmetadata/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactMetadata.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactMetadata.get>[0] = {
		contactmetadata_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactMetadata.get'].riskLevel).toBe('read');
	expect(await api.contactMetadata.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactmetadata/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactMetadata.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactMetadata.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactMetadata.list'].riskLevel).toBe('read');
	expect(await api.contactMetadata.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactmetadata',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactMetadata.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.contactMetadata.update>[0] = {
		contactmetadata_ID: 1,
		body: { Datatype: 'datatype_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactMetadata.update'].riskLevel).toBe('write');
	await expect(readonly.contactMetadata.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contactMetadata.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactmetadata/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.create>[0] = {
		body: { Email: 'member@example.com' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['contacts.create'].riskLevel).toBe('write');
	await expect(readonly.contacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.delete>[0] = { contact_ID: 1 };
	const expected = { status: 200 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.delete'].riskLevel).toBe('destructive');
	await expect(readonly.contacts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v4/contacts/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.get>[0] = { contact_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.get'].riskLevel).toBe('read');
	expect(await api.contacts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.getGetcontactslists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getGetcontactslists>[0] = {
		contact_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.getGetcontactslists'].riskLevel).toBe(
		'read',
	);
	expect(await api.contacts.getGetcontactslists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/1/getcontactslists',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.getManagemanycontacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getManagemanycontacts>[0] = {
		job_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.getManagemanycontacts'].riskLevel).toBe(
		'read',
	);
	expect(await api.contacts.getManagemanycontacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/managemanycontacts/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(await api.contacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.managecontactslists sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.managecontactslists>[0] = {
		contact_ID: 1,
		body: { ContactsLists: [{ ListID: 1, Action: 'addforce' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['contacts.managecontactslists'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contacts.managecontactslists(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.managecontactslists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/1/managecontactslists',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.managemanycontacts sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.managemanycontacts>[0] = {
		body: { Contacts: [{ Email: 'member@example.com' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['contacts.managemanycontacts'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contacts.managemanycontacts(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.managemanycontacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/managemanycontacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.contacts.update>[0] = {
		contact_ID: 1,
		body: { IsExcludedFromCampaigns: false },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contacts.update'].riskLevel).toBe('write');
	await expect(readonly.contacts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contact/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contactslistsignup.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactslistsignup.get>[0] = {
		signuprequest_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactslistsignup.get'].riskLevel).toBe('read');
	expect(await api.contactslistsignup.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslistsignup/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactslistsignup.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactslistsignup.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactslistsignup.list'].riskLevel).toBe('read');
	expect(await api.contactslistsignup.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslistsignup',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactstatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactstatistics.get>[0] = {
		contact_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactstatistics.get'].riskLevel).toBe('read');
	expect(await api.contactstatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactstatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('contactstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contactstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['contactstatistics.list'].riskLevel).toBe('read');
	expect(await api.contactstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('csvimport.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.csvimport.create>[0] = {
		body: { DataID: 1 },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['csvimport.create'].riskLevel).toBe('destructive');
	await expect(readonly.csvimport.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.csvimport.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/csvimport',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('csvimport.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.csvimport.get>[0] = { importjob_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['csvimport.get'].riskLevel).toBe('read');
	expect(await api.csvimport.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/csvimport/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('csvimport.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.csvimport.update>[0] = {
		importjob_ID: 1,
		body: { Status: 'status_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['csvimport.update'].riskLevel).toBe('destructive');
	await expect(readonly.csvimport.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.csvimport.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/csvimport/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('dns.check sends POST with write permissions', async () => {
	const args: Parameters<typeof api.dns.check>[0] = { dns_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['dns.check'].riskLevel).toBe('write');
	await expect(readonly.dns.check(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.dns.check(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/dns/1/check',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('dns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.dns.get>[0] = { dns_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['dns.get'].riskLevel).toBe('read');
	expect(await api.dns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/dns/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('dns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.dns.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['dns.list'].riskLevel).toBe('read');
	expect(await api.dns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.mailjet.com/v3/REST/dns');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('domainstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.domainstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['domainstatistics.list'].riskLevel).toBe('read');
	expect(await api.domainstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/domainstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.drafts.create>[0] = {
		body: { Locale: 'locale_1', Subject: 'subject_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['drafts.create'].riskLevel).toBe('write');
	await expect(readonly.drafts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.createDetailcontent sends POST with write permissions', async () => {
	const args: Parameters<typeof api.drafts.createDetailcontent>[0] = {
		draft_ID: 1,
		body: { Headers: {} },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['drafts.createDetailcontent'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.drafts.createDetailcontent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.createDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/detailcontent',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.createSchedule sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.createSchedule>[0] = {
		draft_ID: 1,
		body: { Date: 'date_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['drafts.createSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.drafts.createSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.createSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/schedule',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.deleteSchedule sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.deleteSchedule>[0] = { draft_ID: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['drafts.deleteSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.drafts.deleteSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.deleteSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/schedule',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.get>[0] = { draft_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.get'].riskLevel).toBe('read');
	expect(await api.drafts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.getDetailcontent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getDetailcontent>[0] = {
		draft_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.getDetailcontent'].riskLevel).toBe('read');
	expect(await api.drafts.getDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/detailcontent',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.getSchedule sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getSchedule>[0] = { draft_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.getSchedule'].riskLevel).toBe('read');
	expect(await api.drafts.getSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/schedule',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.getStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getStatus>[0] = { draft_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.getStatus'].riskLevel).toBe('read');
	expect(await api.drafts.getStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.list'].riskLevel).toBe('read');
	expect(await api.drafts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.send>[0] = { draft_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['drafts.send'].riskLevel).toBe('destructive');
	await expect(readonly.drafts.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.test sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.test>[0] = {
		draft_ID: 1,
		body: { Recipients: [{ Email: 'member@example.com' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['drafts.test'].riskLevel).toBe('destructive');
	await expect(readonly.drafts.test(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.test(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/test',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.drafts.update>[0] = {
		draft_ID: 1,
		body: { Status: 'status_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.update'].riskLevel).toBe('write');
	await expect(readonly.drafts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.updateSchedule sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.updateSchedule>[0] = {
		draft_ID: 1,
		body: { Date: 'date_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['drafts.updateSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.drafts.updateSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.updateSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/campaigndraft/1/schedule',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.send>[0] = {
		body: {
			SandboxMode: true,
			Messages: [
				{
					From: { Email: 'sender@example.com' },
					To: [{ Email: 'reader@example.com' }],
					Subject: 'Hello',
					TextPart: 'Welcome',
				},
			],
		},
	};
	const expected = { Messages: [{ Status: 'status_1' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['email.send'].riskLevel).toBe('destructive');
	await expect(readonly.email.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.mailjet.com/v3.1/send');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('email.sendLegacy sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.email.sendLegacy>[0] = {
		body: {
			FromEmail: 'sender@example.com',
			Recipients: [{ Email: 'reader@example.com' }],
			Subject: 'Hello',
			'Text-part': 'Welcome',
		},
	};
	const expected = { Sent: [{ Email: 'member@example.com' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['email.sendLegacy'].riskLevel).toBe('destructive');
	await expect(readonly.email.sendLegacy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.email.sendLegacy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.mailjet.com/v3/send');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('geostatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.geostatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['geostatistics.list'].riskLevel).toBe('read');
	expect(await api.geostatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/geostatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('graphstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.graphstatistics.list>[0] = {
		Scale: 'scale_1',
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['graphstatistics.list'].riskLevel).toBe('read');
	expect(await api.graphstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/graphstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Scale: ['scale_1'], Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('images.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.images.delete>[0] = { id: 'example_1' };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['images.delete'].riskLevel).toBe('destructive');
	await expect(readonly.images.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.images.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/images/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('images.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.images.get>[0] = { id: 'example_1' };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['images.get'].riskLevel).toBe('read');
	expect(await api.images.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/images/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('images.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.images.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['images.list'].riskLevel).toBe('read');
	expect(await api.images.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/images',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('images.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.images.update>[0] = {
		id: 'example_1',
		body: { Status: 'open' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['images.update'].riskLevel).toBe('write');
	await expect(readonly.images.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.images.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/images/example_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('labels.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.labels.create>[0] = {
		body: { Name: 'Example', Color: 'color_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['labels.create'].riskLevel).toBe('write');
	await expect(readonly.labels.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.labels.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/labels',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('labels.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.labels.delete>[0] = { id: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['labels.delete'].riskLevel).toBe('destructive');
	await expect(readonly.labels.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.labels.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/labels/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('labels.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.labels.get>[0] = { id: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['labels.get'].riskLevel).toBe('read');
	expect(await api.labels.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/labels/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('labels.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.labels.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['labels.list'].riskLevel).toBe('read');
	expect(await api.labels.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/labels',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('labels.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.labels.update>[0] = {
		id: 1,
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['labels.update'].riskLevel).toBe('write');
	await expect(readonly.labels.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.labels.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/labels/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('legacyTemplates.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.create>[0] = {
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['legacyTemplates.create'].riskLevel).toBe('write');
	await expect(readonly.legacyTemplates.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.legacyTemplates.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('legacyTemplates.createDetailcontent sends POST with write permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.createDetailcontent>[0] = {
		template_ID: 1,
		body: { Headers: { From: '+12025550123' } },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailjetEndpointMeta['legacyTemplates.createDetailcontent'].riskLevel,
	).toBe('write');
	await expect(
		readonly.legacyTemplates.createDetailcontent(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.legacyTemplates.createDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1/detailcontent',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('legacyTemplates.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.delete>[0] = {
		template_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['legacyTemplates.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.legacyTemplates.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.legacyTemplates.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('legacyTemplates.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.get>[0] = {
		template_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['legacyTemplates.get'].riskLevel).toBe('read');
	expect(await api.legacyTemplates.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('legacyTemplates.getDetailcontent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.getDetailcontent>[0] = {
		template_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		mailjetEndpointMeta['legacyTemplates.getDetailcontent'].riskLevel,
	).toBe('read');
	expect(await api.legacyTemplates.getDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1/detailcontent',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('legacyTemplates.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['legacyTemplates.list'].riskLevel).toBe('read');
	expect(await api.legacyTemplates.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('legacyTemplates.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.update>[0] = {
		template_ID: 1,
		body: { Author: 'author_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['legacyTemplates.update'].riskLevel).toBe('write');
	await expect(readonly.legacyTemplates.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.legacyTemplates.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('legacyTemplates.updateDetailcontent sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.legacyTemplates.updateDetailcontent>[0] = {
		template_ID: 1,
		body: { Headers: { From: '+12025550123' } },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		mailjetEndpointMeta['legacyTemplates.updateDetailcontent'].riskLevel,
	).toBe('write');
	await expect(
		readonly.legacyTemplates.updateDetailcontent(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.legacyTemplates.updateDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/template/1/detailcontent',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('listRecipients.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.listRecipients.create>[0] = {
		body: { ContactID: 1, ListID: 1 },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['listRecipients.create'].riskLevel).toBe('write');
	await expect(readonly.listRecipients.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.listRecipients.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipient',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('listRecipients.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.listRecipients.delete>[0] = {
		listrecipient_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['listRecipients.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.listRecipients.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.listRecipients.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipient/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('listRecipients.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.listRecipients.get>[0] = {
		listrecipient_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['listRecipients.get'].riskLevel).toBe('read');
	expect(await api.listRecipients.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipient/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('listRecipients.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.listRecipients.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['listRecipients.list'].riskLevel).toBe('read');
	expect(await api.listRecipients.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipient',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('listRecipients.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.listRecipients.update>[0] = {
		listrecipient_ID: 1,
		body: { IsUnsubscribed: false },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['listRecipients.update'].riskLevel).toBe('write');
	await expect(readonly.listRecipients.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.listRecipients.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipient/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('listrecipientstatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.listrecipientstatistics.get>[0] = {
		listrecipient_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['listrecipientstatistics.get'].riskLevel).toBe(
		'read',
	);
	expect(await api.listrecipientstatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipientstatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('listrecipientstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.listrecipientstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['listrecipientstatistics.list'].riskLevel).toBe(
		'read',
	);
	expect(await api.listrecipientstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/listrecipientstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.lists.create>[0] = {
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['lists.create'].riskLevel).toBe('write');
	await expect(readonly.lists.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.delete>[0] = { list_ID: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['lists.delete'].riskLevel).toBe('destructive');
	await expect(readonly.lists.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.get>[0] = { list_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.get'].riskLevel).toBe('read');
	expect(await api.lists.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.getImportlist sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.getImportlist>[0] = {
		list_ID: 1,
		job_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.getImportlist'].riskLevel).toBe('read');
	expect(await api.lists.getImportlist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/importlist/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.getManagemanycontacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.getManagemanycontacts>[0] = {
		list_ID: 1,
		job_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.getManagemanycontacts'].riskLevel).toBe(
		'read',
	);
	expect(await api.lists.getManagemanycontacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/managemanycontacts/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.getVerify sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.getVerify>[0] = {
		list_ID: 1,
		job_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.getVerify'].riskLevel).toBe('read');
	expect(await api.lists.getVerify(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/verify/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.importlist sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.importlist>[0] = {
		list_ID: 1,
		body: { Action: 'action_1', ListID: 1 },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['lists.importlist'].riskLevel).toBe('destructive');
	await expect(readonly.lists.importlist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.importlist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/importlist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.list'].riskLevel).toBe('read');
	expect(await api.lists.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.managecontact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.managecontact>[0] = {
		list_ID: 1,
		body: { Action: 'action_1', Email: 'member@example.com' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['lists.managecontact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.lists.managecontact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.managecontact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/managecontact',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.managemanycontacts sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.managemanycontacts>[0] = {
		list_ID: 1,
		body: { Action: 'action_1', Contacts: [{ Email: 'member@example.com' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['lists.managemanycontacts'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.lists.managemanycontacts(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.managemanycontacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/managemanycontacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.lists.update>[0] = {
		list_ID: 1,
		body: { IsDeleted: false },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['lists.update'].riskLevel).toBe('write');
	await expect(readonly.lists.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.verify sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.verify>[0] = {
		list_ID: 1,
		body: { Method: 'method_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['lists.verify'].riskLevel).toBe('destructive');
	await expect(readonly.lists.verify(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.verify(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactslist/1/verify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liststatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liststatistics.get>[0] = { list_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['liststatistics.get'].riskLevel).toBe('read');
	expect(await api.liststatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/liststatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('liststatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liststatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['liststatistics.list'].riskLevel).toBe('read');
	expect(await api.liststatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/liststatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messagehistory.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messagehistory.get>[0] = { message_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messagehistory.get'].riskLevel).toBe('read');
	expect(await api.messagehistory.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/messagehistory/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messageinformation.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messageinformation.get>[0] = {
		message_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messageinformation.get'].riskLevel).toBe('read');
	expect(await api.messageinformation.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/messageinformation/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messageinformation.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messageinformation.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messageinformation.list'].riskLevel).toBe('read');
	expect(await api.messageinformation.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/messageinformation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.get>[0] = { message_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messages.get'].riskLevel).toBe('read');
	expect(await api.messages.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/message/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(await api.messages.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/message',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messagestatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messagestatistics.get>[0] = {
		message_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messagestatistics.get'].riskLevel).toBe('read');
	expect(await api.messagestatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/messagestatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messagestatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messagestatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['messagestatistics.list'].riskLevel).toBe('read');
	expect(await api.messagestatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/messagestatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('metaSenders.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.metaSenders.create>[0] = {
		body: { Email: 'member@example.com' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['metaSenders.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.metaSenders.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.metaSenders.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/metasender',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('metaSenders.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metaSenders.get>[0] = { metasender_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['metaSenders.get'].riskLevel).toBe('read');
	expect(await api.metaSenders.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/metasender/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('metaSenders.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metaSenders.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['metaSenders.list'].riskLevel).toBe('read');
	expect(await api.metaSenders.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/metasender',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('metaSenders.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.metaSenders.update>[0] = {
		metasender_ID: 1,
		body: { Description: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['metaSenders.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.metaSenders.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.metaSenders.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/metasender/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('myprofile.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.myprofile.get>[0] = {};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['myprofile.get'].riskLevel).toBe('read');
	expect(await api.myprofile.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/myprofile',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('myprofile.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.myprofile.update>[0] = {
		body: { AddressCity: 'addresscity_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['myprofile.update'].riskLevel).toBe('write');
	await expect(readonly.myprofile.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.myprofile.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/myprofile',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.newsletters.create>[0] = {
		body: { Locale: 'locale_1', Subject: 'subject_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['newsletters.create'].riskLevel).toBe('write');
	await expect(readonly.newsletters.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.createDetailcontent sends POST with write permissions', async () => {
	const args: Parameters<typeof api.newsletters.createDetailcontent>[0] = {
		newsletter_ID: 1,
		body: { 'Html-part': 'html-part_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['newsletters.createDetailcontent'].riskLevel).toBe(
		'write',
	);
	await expect(
		readonly.newsletters.createDetailcontent(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.createDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/detailcontent',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.createSchedule sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.createSchedule>[0] = {
		newsletter_ID: 1,
		body: { Date: 'date_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['newsletters.createSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.newsletters.createSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.createSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/schedule',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.deleteDetailcontent sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.deleteDetailcontent>[0] = {
		newsletter_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['newsletters.deleteDetailcontent'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.newsletters.deleteDetailcontent(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.deleteDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/detailcontent',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.deleteSchedule sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.deleteSchedule>[0] = {
		newsletter_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['newsletters.deleteSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.newsletters.deleteSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.deleteSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/schedule',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.newsletters.get>[0] = { newsletter_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.get'].riskLevel).toBe('read');
	expect(await api.newsletters.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.getDetailcontent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.newsletters.getDetailcontent>[0] = {
		newsletter_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.getDetailcontent'].riskLevel).toBe(
		'read',
	);
	expect(await api.newsletters.getDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/detailcontent',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.getSchedule sends GET with read permissions', async () => {
	const args: Parameters<typeof api.newsletters.getSchedule>[0] = {
		newsletter_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.getSchedule'].riskLevel).toBe('read');
	expect(await api.newsletters.getSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/schedule',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.getStatus sends GET with read permissions', async () => {
	const args: Parameters<typeof api.newsletters.getStatus>[0] = {
		newsletter_ID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.getStatus'].riskLevel).toBe('read');
	expect(await api.newsletters.getStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.newsletters.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.list'].riskLevel).toBe('read');
	expect(await api.newsletters.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.send>[0] = { newsletter_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['newsletters.send'].riskLevel).toBe('destructive');
	await expect(readonly.newsletters.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('newsletters.test sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.test>[0] = {
		newsletter_ID: 1,
		body: { Recipients: [{ Email: 'member@example.com' }] },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['newsletters.test'].riskLevel).toBe('destructive');
	await expect(readonly.newsletters.test(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.test(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/test',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.newsletters.update>[0] = {
		newsletter_ID: 1,
		body: { Status: 1 },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.update'].riskLevel).toBe('write');
	await expect(readonly.newsletters.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.updateDetailcontent sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.newsletters.updateDetailcontent>[0] = {
		newsletter_ID: 1,
		body: { 'Html-part': 'html-part_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.updateDetailcontent'].riskLevel).toBe(
		'write',
	);
	await expect(
		readonly.newsletters.updateDetailcontent(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.updateDetailcontent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/detailcontent',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('newsletters.updateSchedule sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.newsletters.updateSchedule>[0] = {
		newsletter_ID: 1,
		body: { Date: 'date_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['newsletters.updateSchedule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.newsletters.updateSchedule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.newsletters.updateSchedule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/newsletter/1/schedule',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('openinformation.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.openinformation.get>[0] = { message_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['openinformation.get'].riskLevel).toBe('read');
	expect(await api.openinformation.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/openinformation/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('openinformation.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.openinformation.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['openinformation.list'].riskLevel).toBe('read');
	expect(await api.openinformation.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/openinformation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('openstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.openstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['openstatistics.list'].riskLevel).toBe('read');
	expect(await api.openstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/openstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('segments.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.segments.create>[0] = {
		body: { Expression: 'expression_1', Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['segments.create'].riskLevel).toBe('write');
	await expect(readonly.segments.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.segments.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactfilter',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('segments.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.segments.delete>[0] = {
		contactfilter_ID: 1,
	};
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['segments.delete'].riskLevel).toBe('destructive');
	await expect(readonly.segments.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.segments.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactfilter/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('segments.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.segments.get>[0] = { contactfilter_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['segments.get'].riskLevel).toBe('read');
	expect(await api.segments.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactfilter/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('segments.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.segments.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['segments.list'].riskLevel).toBe('read');
	expect(await api.segments.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactfilter',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('segments.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.segments.update>[0] = {
		contactfilter_ID: 1,
		body: { Status: 'status_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['segments.update'].riskLevel).toBe('write');
	await expect(readonly.segments.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.segments.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/contactfilter/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('senders.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.senders.create>[0] = {
		body: { Email: 'member@example.com' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['senders.create'].riskLevel).toBe('destructive');
	await expect(readonly.senders.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.senders.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('senders.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.senders.delete>[0] = { sender_ID: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['senders.delete'].riskLevel).toBe('destructive');
	await expect(readonly.senders.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.senders.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('senders.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.senders.get>[0] = { sender_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['senders.get'].riskLevel).toBe('read');
	expect(await api.senders.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('senders.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.senders.list>[0] = { Limit: 1, Offset: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['senders.list'].riskLevel).toBe('read');
	expect(await api.senders.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('senders.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.senders.update>[0] = {
		sender_ID: 1,
		body: { EmailType: 'member@example.com' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['senders.update'].riskLevel).toBe('destructive');
	await expect(readonly.senders.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.senders.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('senders.validate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.senders.validate>[0] = { sender_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['senders.validate'].riskLevel).toBe('destructive');
	await expect(readonly.senders.validate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.senders.validate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/sender/1/validate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('senderstatistics.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.senderstatistics.get>[0] = { sender_ID: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['senderstatistics.get'].riskLevel).toBe('read');
	expect(await api.senderstatistics.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/senderstatistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('senderstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.senderstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['senderstatistics.list'].riskLevel).toBe('read');
	expect(await api.senderstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/senderstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('statcounters.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.statcounters.list>[0] = {
		CounterSource: 'countersource_1',
		CounterResolution: 'counterresolution_1',
		CounterTiming: 'countertiming_1',
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['statcounters.list'].riskLevel).toBe('read');
	expect(await api.statcounters.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/statcounters',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		CounterSource: ['countersource_1'],
		CounterResolution: ['counterresolution_1'],
		CounterTiming: ['countertiming_1'],
		Limit: ['1'],
		Offset: ['1'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('statistics.listLinkclick sends GET with read permissions', async () => {
	const args: Parameters<typeof api.statistics.listLinkclick>[0] = {
		CampaignID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['statistics.listLinkclick'].riskLevel).toBe(
		'read',
	);
	expect(await api.statistics.listLinkclick(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/statistics/link-click',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ CampaignID: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('statistics.listRecipientesp sends GET with read permissions', async () => {
	const args: Parameters<typeof api.statistics.listRecipientesp>[0] = {
		CampaignID: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['statistics.listRecipientesp'].riskLevel).toBe(
		'read',
	);
	expect(await api.statistics.listRecipientesp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/statistics/recipient-esp',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ CampaignID: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.contentsLock sends POST with write permissions', async () => {
	const args: Parameters<typeof api.templates.contentsLock>[0] = { id: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['templates.contentsLock'].riskLevel).toBe('write');
	await expect(readonly.templates.contentsLock(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.contentsLock(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents/lock',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.contentsPublish sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.contentsPublish>[0] = { id: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.contentsPublish'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.templates.contentsPublish(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.contentsPublish(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents/publish',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.contentsUnlock sends POST with write permissions', async () => {
	const args: Parameters<typeof api.templates.contentsUnlock>[0] = { id: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['templates.contentsUnlock'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.templates.contentsUnlock(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.contentsUnlock(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents/unlock',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.templates.create>[0] = {
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['templates.create'].riskLevel).toBe('write');
	await expect(readonly.templates.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.createContents sends POST with write permissions', async () => {
	const args: Parameters<typeof api.templates.createContents>[0] = {
		id: 1,
		body: { Locale: 'locale_1' },
	};
	const expected = { ID: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(mailjetEndpointMeta['templates.createContents'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.templates.createContents(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.createContents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.delete>[0] = { id: 1 };
	const expected = { status: 204 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(mailjetEndpointMeta['templates.delete'].riskLevel).toBe('destructive');
	await expect(readonly.templates.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.get>[0] = { id: 1 };
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.get'].riskLevel).toBe('read');
	expect(await api.templates.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.getContents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.getContents>[0] = {
		id: 1,
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.getContents'].riskLevel).toBe('read');
	expect(await api.templates.getContents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.getContentsByType sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.getContentsByType>[0] = {
		id: 1,
		content_type: 'D',
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.getContentsByType'].riskLevel).toBe(
		'read',
	);
	expect(await api.templates.getContentsByType(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents/types/D',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.list'].riskLevel).toBe('read');
	expect(await api.templates.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.update sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.templates.update>[0] = {
		id: 1,
		body: { Name: 'Example' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.update'].riskLevel).toBe('write');
	await expect(readonly.templates.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.updateContents sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.templates.updateContents>[0] = {
		id: 1,
		content_type: 'D',
		body: { Author: 'author_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['templates.updateContents'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.templates.updateContents(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.updateContents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v1/REST/templates/1/contents/types/D',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('toplinkclicked.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.toplinkclicked.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['toplinkclicked.list'].riskLevel).toBe('read');
	expect(await api.toplinkclicked.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/toplinkclicked',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('user.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.user.get>[0] = {};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['user.get'].riskLevel).toBe('read');
	expect(await api.user.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/user',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('user.update sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.user.update>[0] = {
		body: { ACL: 'acl_1' },
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['user.update'].riskLevel).toBe('destructive');
	await expect(readonly.user.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.user.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/user',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('useragentstatistics.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.useragentstatistics.list>[0] = {
		Limit: 1,
		Offset: 1,
	};
	const expected = { Data: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(mailjetEndpointMeta['useragentstatistics.list'].riskLevel).toBe(
		'read',
	);
	expect(await api.useragentstatistics.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mailjet.com/v3/REST/useragentstatistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ Limit: ['1'], Offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
