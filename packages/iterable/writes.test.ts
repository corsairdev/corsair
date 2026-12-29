import { createCorsair } from 'corsair/core';
import { iterableEndpointMeta } from './endpoints';
import { iterable } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [iterable({ key, permissions: { mode: 'open' } })],
}).iterable.api;

it('lists.create sends the validated POST and enforces the write risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ listId: 414 }));
	expect(
		await api.lists.create({
			name: 'Trial updates',
			description: 'Trial reminders',
		}),
	).toEqual({ listId: 414 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.iterable.com/api/lists');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Trial updates',
		description: 'Trial reminders',
	});
	expect(iterableEndpointMeta['lists.create'].riskLevel).toBe('write');
});

it('lists.subscribe sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ successCount: 1, failCount: 1 }));
	expect(
		await api.lists.subscribe({
			listId: 414,
			subscribers: [{ userId: 'trial-1' }, { userId: 'trial-2' }],
			updateExistingUsersOnly: true,
		}),
	).toEqual({ successCount: 1, failCount: 1 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.iterable.com/api/lists/subscribe');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		listId: 414,
		subscribers: [{ userId: 'trial-1' }, { userId: 'trial-2' }],
		updateExistingUsersOnly: true,
	});
	expect(iterableEndpointMeta['lists.subscribe'].riskLevel).toBe('destructive');
});

it('lists.unsubscribe sends the validated POST and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ successCount: 1, failCount: 0 }));
	expect(
		await api.lists.unsubscribe({
			listId: 414,
			subscribers: [{ email: 'member@example.test' }],
			campaignId: 92,
		}),
	).toEqual({ successCount: 1, failCount: 0 });
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.iterable.com/api/lists/unsubscribe');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		listId: 414,
		subscribers: [{ email: 'member@example.test' }],
		campaignId: 92,
	});
	expect(iterableEndpointMeta['lists.unsubscribe'].riskLevel).toBe(
		'destructive',
	);
});

it('lists.delete sends the validated DELETE and enforces the destructive risk level', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ code: 'Success', msg: 'List deleted.' }),
		);
	expect(await api.lists.delete({ listId: 414 })).toEqual({
		code: 'Success',
		msg: 'List deleted.',
	});
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	expect(String(target)).toBe('https://api.iterable.com/api/lists/414');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(init?.body).toBeUndefined();
	expect(iterableEndpointMeta['lists.delete'].riskLevel).toBe('destructive');
});

it('blocks writes before transport in readonly mode', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const readonly = createCorsair({
		plugins: [iterable({ key, permissions: { mode: 'readonly' } })],
	}).iterable.api;
	await expect(
		readonly.lists.create({
			name: 'Trial updates',
			description: 'Trial reminders',
		}),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
});
it('rejects unexpected write fields before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const args = {
		...({ name: 'Trial updates', description: 'Trial reminders' } as const),
		unexpectedField: true,
	};
	await expect(api.lists.create(args)).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('rejects a malformed success and never replays an ambiguous write', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}))
		.mockRejectedValueOnce(new Error(key));
	await expect(
		api.lists.create({ name: 'Trial updates', description: 'Trial reminders' }),
	).rejects.toThrow(/response/);
	await expect(
		api.lists.create({ name: 'Trial updates', description: 'Trial reminders' }),
	).rejects.toThrow(/connection failed/);
	expect(wire).toHaveBeenCalledTimes(2);
});

it('rejects ambiguous subscriber identities and empty unsubscribe batches before transport', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.lists.subscribe({
			listId: 414,
			subscribers: [{ email: 'member@example.test', userId: 'member-1' }],
		}),
	).rejects.toThrow(/Invalid/);
	await expect(
		api.lists.unsubscribe({ listId: 414, subscribers: [] }),
	).rejects.toThrow(/Invalid/);
	expect(wire).not.toHaveBeenCalled();
});
it('returns partial failure counts without exposing rejected profiles', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			successCount: 0,
			failCount: 1,
			invalidEmails: ['member@example.test'],
			failedUpdates: { invalidUserIds: ['trial-1'] },
		}),
	);
	expect(
		await api.lists.subscribe({
			listId: 414,
			subscribers: [{ userId: 'trial-1' }],
		}),
	).toEqual({ successCount: 0, failCount: 1 });
});
it('rejects a provider failure even if a list deletion returned HTTP 200', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ code: 'Forbidden', msg: 'denied' }));
	await expect(api.lists.delete({ listId: 414 })).rejects.toThrow(/response/);
});
