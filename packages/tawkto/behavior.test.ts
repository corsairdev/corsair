import { createCorsair } from 'corsair/core';
import { endpointMeta } from './endpoints';
import { tawkto } from './index';

const app = createCorsair({
	plugins: [tawkto({ key: 'fixture', permissions: { mode: 'open' } })],
});
const api = app.tawkto.api;
const propertyId = '59071d1915a96b0c8ab35b74';
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (call: number) =>
	JSON.parse(String(mock.mock.calls[call]![1]?.body));

// https://docs.tawk.to/#setting-an-avatar-or-a-logo
it('uploads an image in two steps and keeps the account key off the upload address', async () => {
	const address = 'https://upload.example.org/v1/images?token=short-lived';
	mock
		.mockResolvedValueOnce(
			Response.json({
				ok: true,
				data: { url: address, expiresAt: '2026-12-01T09:02:00.000Z' },
			}),
		)
		.mockResolvedValueOnce(Response.json({ name: 'a1/photo.png' }));
	const reply = await api.contacts.uploadImage({
		propertyId,
		type: 'contact-person-avatar',
		objectId: '5d107206aeb61c7d520a0f53',
		file: {
			base64: 'SGVsbG8=',
			filename: 'photo.png',
			contentType: 'image/png',
		},
	});
	expect(reply).toEqual({ name: 'a1/photo.png' });
	expect(sent(0)).toEqual({
		propertyId,
		type: 'contact-person-avatar',
		objectId: '5d107206aeb61c7d520a0f53',
	});
	const [target, init] = mock.mock.calls[1]!;
	expect(String(target)).toBe(address);
	const headers = new Headers(init?.headers);
	expect(headers.has('Authorization')).toBe(false);
	expect(headers.has('Content-Type')).toBe(false);
	const file = (init?.body as FormData).get('upload') as File;
	expect([file.name, file.type, await file.text()]).toEqual([
		'photo.png',
		'image/png',
		'Hello',
	]);
});

it('refuses an upload address that is not https', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ ok: true, data: { url: 'http://example.org/x' } }),
	);
	await expect(
		api.contacts.uploadImage({
			propertyId,
			type: 'contact-organization-logo',
			objectId: 'o1',
			file: { base64: 'SGVsbG8=', filename: 'a.png' },
		}),
	).rejects.toThrow('no upload address');
	expect(mock).toHaveBeenCalledTimes(1);
});

it('treats ok: false in a 200 answer as a refusal', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ ok: false, error: 'conflict', message: 'not_member' }),
	);
	const refused = api.members.enable({ propertyId, agentId: 'a1' });
	await expect(refused).rejects.toMatchObject({ status: 409 });
	await expect(refused).rejects.toThrow('conflict, not_member');
	await expect(refused).rejects.not.toThrow('Check the outcome');
});

it('does not email install instructions when it creates a site', async () => {
	mock.mockResolvedValueOnce(Response.json({ ok: true, data: { id: 'p1' } }));
	await api.properties.createSite({ name: 'Shop' });
	expect(sent(0)).toEqual({ name: 'Shop', sendInstallInstructions: false });
	const asked = { name: 'Shop', sendInstallInstructions: true };
	await expect(api.properties.createSite(asked)).rejects.toThrow(
		'sendInstallInstructions',
	);
});

it('keeps a webhook signing secret out of replies and never asks for it', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			ok: true,
			data: { hooks: [{ hookId: 'h1', name: 'CRM' }] },
		}),
	);
	await api.webhooks.list({ propertyId });
	expect(sent(0).fields).toMatchObject({ hookId: true, url: true });
	expect(sent(0).fields).not.toHaveProperty('secretKey');
});

it('returns customer attributes and article text unchanged, and saves them back', async () => {
	const customAttributes = {
		token: 'kept',
		secret: 'kept',
		authorization: null,
		webhook_url: 'https://example.org/reset?token=abc',
	};
	mock.mockResolvedValueOnce(
		Response.json({
			ok: true,
			data: { person: { id: 'p1', customAttributes } },
		}),
	);
	const { data } = await api.people.get({
		propertyId,
		personId: 'p1',
		fields: ['id', 'customAttributes'],
	});
	expect(data.person.customAttributes).toEqual(customAttributes);
	mock.mockResolvedValueOnce(
		Response.json({ ok: true, data: { person: { id: 'p1' } } }),
	);
	await api.people.update({
		propertyId,
		personId: 'p1',
		person: { customAttributes: data.person.customAttributes ?? {} },
	});
	expect(sent(1).person.customAttributes).toEqual(customAttributes);
});

it('passes a cursor from one page to the next unchanged', async () => {
	const page = (next: string | null) =>
		Response.json({
			ok: true,
			data: { people: [], next, previous: null, hasNext: !!next },
		});
	mock.mockResolvedValueOnce(page('cur+/=1')).mockResolvedValueOnce(page(null));
	const query = {
		propertyId,
		sort: { attribute: 'createdOn', order: 'desc' as const },
		fields: ['id'],
	};
	const first = await api.people.list(query);
	const second = await api.people.list({
		...query,
		next: first.data.next ?? undefined,
	});
	expect(sent(1).next).toBe('cur+/=1');
	expect(second.data.people).toEqual([]);
});

it('changes the link to an own user only in its own operation', async () => {
	const person = { jobTitle: 'Buyer', userId: 'user-7' };
	await expect(
		api.people.update({ propertyId, personId: 'p1', person }),
	).rejects.toThrow('userId');
	expect(mock).not.toHaveBeenCalled();
	expect(endpointMeta['people.changeExternalUser'].riskLevel).toBe(
		'destructive',
	);
	mock.mockResolvedValueOnce(
		Response.json({ ok: true, data: { person: { id: 'p1' } } }),
	);
	await api.people.changeExternalUser({
		propertyId,
		personId: 'p1',
		person: { userId: null },
	});
	expect(String(mock.mock.calls[0]![0])).toContain('/contact.person.update');
	expect(sent(0).person).toEqual({ userId: null });
});

it('never shows a hidden tab again because a value was left out', async () => {
	const renamed = { propertyId, tabId: 't1', label: 'Orders' } as Parameters<
		typeof api.tabs.update
	>[0];
	await expect(api.tabs.update(renamed)).rejects.toThrow('enabled');
	expect(mock).not.toHaveBeenCalled();
});
