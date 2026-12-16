import { createCorsair } from 'corsair/core';
import { kanbantool } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [kanbantool({ key, subdomain: 'example' })],
}).kanbantool.api;
const openApi = createCorsair({
	plugins: [
		kanbantool({ permissions: { mode: 'open' }, key, subdomain: 'example' }),
	],
}).kanbantool.api;

it('users.current sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		name: 'Operator',
		boards: [{ id: 2, name: 'Operations' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.users.current({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/users/current.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('users.current rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.current({})).rejects.toThrow(/response/);
});

it('users.get sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		name: 'Operator',
		boards: [{ id: 2, name: 'Operations' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.users.get({ userId: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/users/1.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('users.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.users.get({ userId: 1 })).rejects.toThrow(/response/);
});

it('boards.get sends the documented GET request', async () => {
	const fixture = { id: 2, name: 'Operations' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.boards.get({ boardId: 2 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/boards/2/preload.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('boards.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.boards.get({ boardId: 2 })).rejects.toThrow(/response/);
});

it('boards.getDetails sends the documented GET request', async () => {
	const fixture = {
		id: 2,
		name: 'Operations',
		tasks: [{ id: 7, board_id: 2, name: 'Check inventory' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.boards.getDetails({ boardId: 2 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/boards/2.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('boards.getDetails rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.boards.getDetails({ boardId: 2 })).rejects.toThrow(
		/response/,
	);
});

it('boards.listChanges sends the documented GET request', async () => {
	const fixture = [{ id: 23, board_id: 2, what: 'cloned' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.boards.listChanges({ boardId: 2, before: 30, limit: 5 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/boards/2/changelog.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		before: '30',
		limit: '5',
	});
	expect(init?.body).toBeUndefined();
});
it('boards.listChanges rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.boards.listChanges({ boardId: 2, before: 30, limit: 5 }),
	).rejects.toThrow(/response/);
});

it('tasks.search sends the documented GET request', async () => {
	const fixture = {
		results: [{ id: 7, board_id: 2, name: 'Check inventory' }],
		pagination: { results_count: 1, page: 1, pages_count: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tasks.search({ q: '', board_id: '2,3', page: 1, limit: 10 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/tasks/search.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: '',
		board_id: '2,3',
		page: '1',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('tasks.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tasks.search({ q: '', board_id: '2,3', page: 1, limit: 10 }),
	).rejects.toThrow(/response/);
});

it('tasks.get sends the documented GET request', async () => {
	const fixture = { id: 7, board_id: 2, name: 'Check inventory' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.tasks.get({ taskId: 7 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/tasks/7.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('tasks.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.tasks.get({ taskId: 7 })).rejects.toThrow(/response/);
});

it('tasks.create sends the documented POST request', async () => {
	const fixture = { id: 7, board_id: 2, name: 'Check inventory' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.tasks.create({ board_id: 2, name: 'Check inventory' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/tasks.json',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		board_id: 2,
		name: 'Check inventory',
	});
});
it('tasks.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.tasks.create({ board_id: 2, name: 'Check inventory' }),
	).rejects.toThrow(/response/);
});

it('comments.create sends the documented POST request', async () => {
	const fixture = { comment: { id: 8, content: 'Reviewed' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await openApi.comments.create({ taskId: 7, content: 'Reviewed' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://example.kanbantool.com/api/v3/tasks/7/comments.json',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(url.hostname).toBe('example.kanbantool.com');

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ content: 'Reviewed' });
});
it('comments.create rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		openApi.comments.create({ taskId: 7, content: 'Reviewed' }),
	).rejects.toThrow(/response/);
});
