import { createCorsair } from 'corsair/core';
import { iterable } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [iterable({ key })] }).iterable.api;

it('campaigns.list sends the documented GET request', async () => {
	const fixture = {
		campaigns: [
			{
				id: 32,
				campaignState: 'Running',
				createdAt: 1710000000000,
				updatedAt: 1710000000000,
				name: 'Welcome',
				messageMedium: 'Email',
				type: 'Blast',
				templateId: 30,
				listIds: [3],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.campaigns.list({ page: 1, pageSize: 5 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		pageSize: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('campaigns.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.campaigns.list({ page: 1, pageSize: 5 })).rejects.toThrow(
		/response/,
	);
});

it('campaigns.get sends the documented GET request', async () => {
	const fixture = {
		id: 32,
		campaignState: 'Running',
		createdAt: 1710000000000,
		updatedAt: 1710000000000,
		name: 'Welcome',
		messageMedium: 'Email',
		type: 'Blast',
		templateId: 30,
		listIds: [3],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.campaigns.get({ id: 32 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/campaigns/32',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('campaigns.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.campaigns.get({ id: 32 })).rejects.toThrow(/response/);
});

it('campaigns.children sends the documented GET request', async () => {
	const fixture = {
		campaigns: [
			{
				id: 32,
				campaignState: 'Running',
				createdAt: 1710000000000,
				updatedAt: 1710000000000,
				name: 'Welcome',
				messageMedium: 'Email',
				type: 'Blast',
				templateId: 30,
				listIds: [3],
				recurringCampaignId: 11,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.campaigns.children({ id: 11, page: 1, sort: '-createdAt' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/campaigns/recurring/11/childCampaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		sort: '-createdAt',
	});
	expect(init?.body).toBeUndefined();
});
it('campaigns.children rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.campaigns.children({ id: 11, page: 1, sort: '-createdAt' }),
	).rejects.toThrow(/response/);
});

it('journeys.list sends the documented GET request', async () => {
	const fixture = {
		journeys: [{ id: 1, name: 'Welcome', enabled: true }],
		totalJourneysCount: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.journeys.list({ page: 1, pageSize: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/journeys',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		pageSize: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('journeys.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.journeys.list({ page: 1, pageSize: 10 })).rejects.toThrow(
		/response/,
	);
});

it('templates.list sends the documented GET request', async () => {
	const fixture = {
		templates: [
			{
				templateId: 30,
				messageTypeId: 14,
				name: 'First message',
				createdAt: '2026-04-10T00:00:00Z',
				updatedAt: '2026-04-10T00:00:00Z',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.list({ page: 1, messageMedium: 'Email' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		messageMedium: 'Email',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.list({ page: 1, messageMedium: 'Email' }),
	).rejects.toThrow(/response/);
});

it('templates.byClientId sends the documented GET request', async () => {
	const fixture = { templates: [{ templateId: 30, locales: ['en'] }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.templates.byClientId({ clientTemplateId: 'welcome-v1' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/templates/getByClientTemplateId',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		clientTemplateId: 'welcome-v1',
	});
	expect(init?.body).toBeUndefined();
});
it('templates.byClientId rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.templates.byClientId({ clientTemplateId: 'welcome-v1' }),
	).rejects.toThrow(/response/);
});

it('lists.list sends the documented GET request', async () => {
	const fixture = {
		lists: [
			{ id: 3, name: 'Demo', createdAt: 1710000000000, listType: 'Standard' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.lists.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.iterable.com/api/lists');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('lists.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.lists.list({})).rejects.toThrow(/response/);
});

it('channels.list sends the documented GET request', async () => {
	const fixture = {
		channels: [
			{
				id: 10,
				name: 'Marketing',
				channelType: 'Marketing',
				messageMedium: 'Email',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.channels.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/channels',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('channels.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.channels.list({})).rejects.toThrow(/response/);
});

it('messageTypes.list sends the documented GET request', async () => {
	const fixture = {
		messageTypes: [
			{
				id: 14,
				name: 'Welcome',
				channelId: 10,
				subscriptionPolicy: 'OptIn',
				createdAt: 1710000000000,
				updatedAt: 1710000000000,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.messageTypes.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.iterable.com/api/messageTypes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Api-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('messageTypes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.messageTypes.list({})).rejects.toThrow(/response/);
});
