import { createCorsair } from 'corsair/core';
import {
	sequenzyEndpointInputSchemas,
	sequenzyEndpointMeta,
} from './endpoints';
import { sequenzy } from './index';

const key = 'fixture-key';
const api = createCorsair({
	plugins: [sequenzy({ key, permissions: { mode: 'open' } })],
}).sequenzy.api;

it('emails.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = sequenzyEndpointInputSchemas['emails.create'].parse({
		body: { name: 'Weekly updates', subject: 'example' },
	});
	expect(await api.emails.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['emails.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/emails',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		subject: 'example',
	});
});

it('emails.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['emails.update'].parse({
		emailId: 'example',
		body: { html: 'example' },
	});
	expect(await api.emails.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['emails.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/emails/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ html: 'example' });
});

it('emails.updateEmailBlocks sends the documented PATCH request', async () => {
	const blocks = [
		{
			id: 'welcome',
			type: 'heading',
			content: 'Welcome',
			styles: { textAlign: 'center', paddingTop: 12 },
		},
		{
			id: 'intro',
			type: 'text',
			content: '<p>Start here.</p>',
			variant: 'paragraph',
			styles: { textColor: '#223344', backgroundOpacity: 80 },
		},
	];
	const fixture = {
		success: true,
		email: { id: 'example', subject: 'Welcome', blocks },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['emails.updateEmailBlocks'].parse({
		emailId: 'example',
		body: { blocks },
	});
	expect(await api.emails.updateEmailBlocks(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['emails.updateEmailBlocks'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/emails/example/blocks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ blocks });
});

it('rejects unsupported block styles and out-of-range layout settings', () => {
	const schema = sequenzyEndpointInputSchemas['emails.updateEmailBlocks'];
	for (const block of [
		{ type: 'text', styles: { unexpected: 'value' } },
		{ type: 'text', styles: { backgroundOpacity: 101 } },
		{ type: 'columns', columns: 5 },
		{ type: 'group', children: [] },
	]) {
		expect(
			schema.safeParse({ emailId: 'example', body: { blocks: [block] } })
				.success,
		).toBe(false);
	}
});
it('rejects invalid structured email blocks returned after an edit', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			success: true,
			email: {
				id: 'example',
				blocks: [{ type: 'text', styles: { backgroundOpacity: -1 } }],
			},
		}),
	);
	await expect(
		api.emails.updateEmailBlocks({
			emailId: 'example',
			body: { blocks: [{ type: 'text', content: 'Welcome' }] },
		}),
	).rejects.toThrow(/response/);
	expect(wire).toHaveBeenCalledTimes(1);
});
it('emailSends.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['emailSends.list'].parse({
		page: 1,
		limit: 1,
	});
	expect(await api.emailSends.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['emailSends.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/email-sends',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ page: ['1'], limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('emailSends.get sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['emailSends.get'].parse({
		emailSendId: 'example',
	});
	expect(await api.emailSends.get(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['emailSends.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/email-sends/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('suppressions.listRecipientSuppressions sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'suppressions.listRecipientSuppressions'
	].parse({ page: 1, limit: 1 });
	expect(await api.suppressions.listRecipientSuppressions(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['suppressions.listRecipientSuppressions'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/suppressions',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ page: ['1'], limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('suppressions.getRecipientSuppression sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'suppressions.getRecipientSuppression'
	].parse({ email: 'customer@example.com' });
	expect(await api.suppressions.getRecipientSuppression(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['suppressions.getRecipientSuppression'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/suppressions/customer%40example.com',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('suppressions.removeRecipientSuppression sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'suppressions.removeRecipientSuppression'
	].parse({ email: 'customer@example.com' });
	expect(await api.suppressions.removeRecipientSuppression(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['suppressions.removeRecipientSuppression'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/suppressions/customer%40example.com',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.list sends the documented GET request', async () => {
	const fixture = { success: true, subscribers: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.list'].parse({
		page: 1,
		limit: 1,
	});
	expect(await api.subscribers.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ page: ['1'], limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.create'].parse({
		body: { email: 'customer@example.com' },
	});
	expect(await api.subscribers.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.create'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.previewSubscriberSequences sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.previewSubscriberSequences'
	].parse({ body: { listIds: ['example'] } });
	expect(await api.subscribers.previewSubscriberSequences(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.previewSubscriberSequences'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/sequences-preview',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ listIds: ['example'] });
});

it('subscribers.getSubscriberByExternalId sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.getSubscriberByExternalId'
	].parse({ externalId: 'example' });
	expect(await api.subscribers.getSubscriberByExternalId(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.getSubscriberByExternalId'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ externalId: ['example'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.updateSubscriberByExternalId sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.updateSubscriberByExternalId'
	].parse({ externalId: 'example', body: { email: 'customer@example.com' } });
	expect(await api.subscribers.updateSubscriberByExternalId(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.updateSubscriberByExternalId'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ externalId: ['example'] });
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.deleteSubscriberByExternalId sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.deleteSubscriberByExternalId'
	].parse({ externalId: 'example' });
	expect(await api.subscribers.deleteSubscriberByExternalId(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.deleteSubscriberByExternalId'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ externalId: ['example'] });
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.getSubscriberByExternalIdPath sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.getSubscriberByExternalIdPath'
	].parse({ externalId: 'example' });
	expect(await api.subscribers.getSubscriberByExternalIdPath(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.getSubscriberByExternalIdPath'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.updateSubscriberByExternalIdPath sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.updateSubscriberByExternalIdPath'
	].parse({ externalId: 'example', body: { email: 'customer@example.com' } });
	expect(await api.subscribers.updateSubscriberByExternalIdPath(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.updateSubscriberByExternalIdPath']
			.riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.deleteSubscriberByExternalIdPath sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.deleteSubscriberByExternalIdPath'
	].parse({ externalId: 'example' });
	expect(await api.subscribers.deleteSubscriberByExternalIdPath(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.deleteSubscriberByExternalIdPath']
			.riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.listSubscriberNotesByExternalId sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.listSubscriberNotesByExternalId'
	].parse({ externalId: 'example' });
	expect(await api.subscribers.listSubscriberNotesByExternalId(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.listSubscriberNotesByExternalId']
			.riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external/notes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ externalId: ['example'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.createSubscriberNoteByExternalId sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.createSubscriberNoteByExternalId'
	].parse({ externalId: 'example', body: { body: 'example' } });
	expect(await api.subscribers.createSubscriberNoteByExternalId(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.createSubscriberNoteByExternalId']
			.riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/external/notes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ externalId: ['example'] });
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ body: 'example' });
});

it('subscribers.deleteSubscriberNote sends the documented DELETE request', async () => {
	const fixture = { id: 'example' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.deleteSubscriberNote'
	].parse({ noteId: 'example' });
	expect(await api.subscribers.deleteSubscriberNote(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['subscribers.deleteSubscriberNote'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/notes/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.listSubscriberNotes sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.listSubscriberNotes'
	].parse({ email: 'customer@example.com' });
	expect(await api.subscribers.listSubscriberNotes(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['subscribers.listSubscriberNotes'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/customer%40example.com/notes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.createSubscriberNote sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.createSubscriberNote'
	].parse({ email: 'customer@example.com', body: { body: 'example' } });
	expect(await api.subscribers.createSubscriberNote(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['subscribers.createSubscriberNote'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/customer%40example.com/notes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ body: 'example' });
});

it('subscribers.get sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.get'].parse({
		email: 'customer@example.com',
	});
	expect(await api.subscribers.get(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/customer%40example.com',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.update'].parse({
		email: 'customer@example.com',
		body: { email: 'customer@example.com' },
	});
	expect(await api.subscribers.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.update'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/customer%40example.com',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
	});
});

it('subscribers.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.delete'].parse({
		email: 'customer@example.com',
	});
	expect(await api.subscribers.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/customer%40example.com',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.addTag sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.addTag'].parse({
		body: { tag: 'example', email: 'customer@example.com' },
	});
	expect(await api.subscribers.addTag(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.addTag'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/tags',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		tag: 'example',
		email: 'customer@example.com',
	});
});

it('subscribers.addTagsBulk sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.addTagsBulk'].parse({
		body: { tags: ['example'], email: 'customer@example.com' },
	});
	expect(await api.subscribers.addTagsBulk(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.addTagsBulk'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/tags/bulk',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		tags: ['example'],
		email: 'customer@example.com',
	});
});

it('subscribers.removeTag sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.removeTag'].parse({
		body: { tag: 'example', email: 'customer@example.com' },
	});
	expect(await api.subscribers.removeTag(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.removeTag'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/tags/remove',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		tag: 'example',
		email: 'customer@example.com',
	});
});

it('subscribers.bulkUpdate sends the documented PATCH request', async () => {
	const fixture = {
		success: true,
		total: 1,
		updated: 1,
		unchanged: 1,
		skipped: 1,
		notFound: 1,
		failed: 1,
		triggeredAutomations: true,
		results: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.bulkUpdate'].parse({
		body: {
			subscribers: [{ email: 'customer@example.com', firstName: 'Alex' }],
		},
	});
	expect(await api.subscribers.bulkUpdate(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.bulkUpdate'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/bulk',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		subscribers: [{ email: 'customer@example.com', firstName: 'Alex' }],
	});
});

it('subscribers.bulkAddSubscriberTags sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.bulkAddSubscriberTags'
	].parse({ body: { tags: ['example'], emails: ['customer@example.com'] } });
	expect(await api.subscribers.bulkAddSubscriberTags(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['subscribers.bulkAddSubscriberTags'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/bulk/tags/add',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		tags: ['example'],
		emails: ['customer@example.com'],
	});
});

it('subscribers.bulkRemoveSubscriberTags sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.bulkRemoveSubscriberTags'
	].parse({ body: { tags: ['example'], emails: ['customer@example.com'] } });
	expect(await api.subscribers.bulkRemoveSubscriberTags(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.bulkRemoveSubscriberTags'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/bulk/tags/remove',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		tags: ['example'],
		emails: ['customer@example.com'],
	});
});

it('subscribers.triggerEvent sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['subscribers.triggerEvent'].parse({
		body: { event: 'example', email: 'customer@example.com' },
	});
	expect(await api.subscribers.triggerEvent(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.triggerEvent'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/events',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		event: 'example',
		email: 'customer@example.com',
	});
});

it('subscribers.triggerEventsBulk sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.triggerEventsBulk'
	].parse({
		body: {
			email: 'customer@example.com',
			events: [{ name: 'Weekly updates' }],
		},
	});
	expect(await api.subscribers.triggerEventsBulk(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.triggerEventsBulk'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/events/bulk',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		email: 'customer@example.com',
		events: [{ name: 'Weekly updates' }],
	});
});

it('subscribers.importSubscriberEvents sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.importSubscriberEvents'
	].parse({
		body: {
			events: [
				{
					name: 'Weekly updates',
					eventId: 'example',
					email: 'customer@example.com',
				},
			],
		},
	});
	expect(await api.subscribers.importSubscriberEvents(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['subscribers.importSubscriberEvents'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/events/imports',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		events: [
			{
				name: 'Weekly updates',
				eventId: 'example',
				email: 'customer@example.com',
			},
		],
	});
});

it('segments.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['segments.list'].parse({});
	expect(await api.segments.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['segments.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/segments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('segments.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['segments.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.segments.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['segments.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/segments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('segments.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['segments.update'].parse({
		segmentId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.segments.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['segments.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/segments/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('segments.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['segments.delete'].parse({
		segmentId: 'example',
	});
	expect(await api.segments.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['segments.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/segments/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('segments.getSegmentCount sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['segments.getSegmentCount'].parse({
		segmentId: 'example',
	});
	expect(await api.segments.getSegmentCount(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['segments.getSegmentCount'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/segments/example/count',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('transactional.listEmails sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['transactional.listEmails'].parse(
		{},
	);
	expect(await api.transactional.listEmails(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.listEmails'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('transactional.createEmail sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = sequenzyEndpointInputSchemas['transactional.createEmail'].parse(
		{
			body: {
				name: 'Weekly updates',
				subject: 'Weekly updates',
				html: '<p>Your weekly summary is ready.</p>',
			},
		},
	);
	expect(await api.transactional.createEmail(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.createEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		subject: 'Weekly updates',
		html: '<p>Your weekly summary is ready.</p>',
	});
});

it('transactional.getEmail sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['transactional.getEmail'].parse({
		idOrSlug: 'example',
	});
	expect(await api.transactional.getEmail(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.getEmail'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('transactional.updateEmail sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['transactional.updateEmail'].parse(
		{ idOrSlug: 'example', body: { html: 'example' } },
	);
	expect(await api.transactional.updateEmail(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.updateEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ html: 'example' });
});

it('transactional.deleteEmail sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['transactional.deleteEmail'].parse(
		{ idOrSlug: 'example' },
	);
	expect(await api.transactional.deleteEmail(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.deleteEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('transactional.sendEmail sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['transactional.sendEmail'].parse({
		'Idempotency-Key': 'request-1234',
		body: { to: 'customer@example.com', slug: 'welcome' },
	});
	expect(await api.transactional.sendEmail(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['transactional.sendEmail'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/transactional/send',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'request-1234',
	);
	expect(JSON.parse(String(init?.body))).toEqual({
		to: 'customer@example.com',
		slug: 'welcome',
	});
});

it('subscribers.listSubscriberAttributes sends the documented GET request', async () => {
	const fixture = { success: true, attributes: [], sampledContacts: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.listSubscriberAttributes'
	].parse({});
	expect(await api.subscribers.listSubscriberAttributes(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['subscribers.listSubscriberAttributes'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/attributes',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('subscribers.getAccountInfo sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'subscribers.getAccountInfo'
	].parse({});
	expect(await api.subscribers.getAccountInfo(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['subscribers.getAccountInfo'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/subscribers/me',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('events.getEventSample sends the documented GET request', async () => {
	const fixture = {
		eventName: 'example',
		sample: { eventTime: 'example', subscriberId: 'example', properties: {} },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['events.getEventSample'].parse({
		eventName: 'example',
	});
	expect(await api.events.getEventSample(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['events.getEventSample'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/events/sample',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ eventName: ['example'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('events.getEventSchemas sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['events.getEventSchemas'].parse(
		{},
	);
	expect(await api.events.getEventSchemas(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['events.getEventSchemas'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/events/schemas',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('senderProfiles.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['senderProfiles.list'].parse({});
	expect(await api.senderProfiles.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['senderProfiles.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sender-profiles',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('senderProfiles.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['senderProfiles.update'].parse({
		id: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.senderProfiles.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['senderProfiles.update'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sender-profiles/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('senderProfiles.delete sends the documented DELETE request', async () => {
	const fixture = {
		success: true,
		deletedSenderProfileId: 'example',
		fallbackSenderProfileId: 'example',
		message: 'example',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['senderProfiles.delete'].parse({
		id: 'example',
	});
	expect(await api.senderProfiles.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['senderProfiles.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sender-profiles/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('tags.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['tags.list'].parse({});
	expect(await api.tags.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['tags.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/tags',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('tags.create sends the documented POST request', async () => {
	const fixture = {
		success: true,
		tag: { id: 'tag_123', name: 'Weekly updates' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['tags.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.tags.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['tags.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/tags',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('tags.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['tags.update'].parse({
		tagId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.tags.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['tags.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/tags/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('tags.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['tags.delete'].parse({
		tagId: 'example',
	});
	expect(await api.tags.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['tags.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/tags/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('tags.merge sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['tags.merge'].parse({
		tagId: 'example',
		body: { targetTagId: 'example' },
	});
	expect(await api.tags.merge(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['tags.merge'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/tags/example/merge',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ targetTagId: 'example' });
});

it('lists.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['lists.list'].parse({});
	expect(await api.lists.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['lists.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('lists.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['lists.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.lists.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['lists.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('lists.addSubscribersToList sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'lists.addSubscribersToList'
	].parse({ listId: 'example', body: { emails: ['customer@example.com'] } });
	expect(await api.lists.addSubscribersToList(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['lists.addSubscribersToList'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists/example/subscribers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		emails: ['customer@example.com'],
	});
});

it('lists.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['lists.update'].parse({
		listId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.lists.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['lists.update'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('lists.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['lists.delete'].parse({
		listId: 'example',
	});
	expect(await api.lists.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['lists.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('lists.removeSubscribersFromList sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'lists.removeSubscribersFromList'
	].parse({ listId: 'example', body: { emails: ['customer@example.com'] } });
	expect(await api.lists.removeSubscribersFromList(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['lists.removeSubscribersFromList'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/lists/example/subscribers/remove',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		emails: ['customer@example.com'],
	});
});

it('campaigns.createCampaignForAudience sends the documented POST request', async () => {
	const fixture = {
		campaign: {
			id: 'example',
			companyId: 'example',
			name: 'Weekly updates',
			status: 'draft',
			emailId: 'example',
			targetLists: { type: 'rules', include: [], includedSubscriberIds: [] },
		},
		audience: {
			source: 'contacts',
			selectedCount: 1,
			eligibleCount: 1,
			selectedAt: '2026-08-02T00:00:00Z',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = sequenzyEndpointInputSchemas[
		'campaigns.createCampaignForAudience'
	].parse({ body: { selection: { source: 'contacts' } } });
	expect(await api.campaigns.createCampaignForAudience(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['campaigns.createCampaignForAudience'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/from-audience',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		selection: { source: 'contacts' },
	});
});

it('campaigns.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.list'].parse({
		limit: 1,
		page: 1,
	});
	expect(await api.campaigns.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.campaigns.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.create'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('campaigns.get sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.get'].parse({
		campaignId: 'example',
	});
	expect(await api.campaigns.get(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.update sends the documented PUT request', async () => {
	const fixture = { success: true, campaign: { id: 'example' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.update'].parse({
		campaignId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.campaigns.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.update'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('campaigns.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.delete'].parse({
		campaignId: 'example',
	});
	expect(await api.campaigns.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.getCampaignAudience sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'campaigns.getCampaignAudience'
	].parse({ campaignId: 'example' });
	expect(await api.campaigns.getCampaignAudience(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.getCampaignAudience'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/audience',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.schedule sends the documented POST request', async () => {
	const fixture = {
		success: true,
		scheduledAt: '2026-08-02T00:00:00Z',
		previewUrl: 'https://example.com/hook',
		campaign: { id: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.schedule'].parse({
		campaignId: 'example',
		body: { scheduledAt: '2026-08-02T00:00:00Z' },
	});
	expect(await api.campaigns.schedule(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.schedule'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/schedule',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		scheduledAt: '2026-08-02T00:00:00Z',
	});
});

it('campaigns.send sends the documented POST request', async () => {
	const fixture = {
		success: true,
		scheduledAt: '2026-08-02T00:00:00Z',
		previewUrl: 'https://example.com/hook',
		campaign: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.send'].parse({
		campaignId: 'example',
		body: { listIds: ['list_123'] },
	});
	expect(await api.campaigns.send(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.send'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/send',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ listIds: ['list_123'] });
});

it('campaigns.check sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.check'].parse({
		campaignId: 'example',
		body: { subscriberId: 'example' },
	});
	expect(await api.campaigns.check(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.check'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/check',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ subscriberId: 'example' });
});

it('campaigns.render sends the documented POST request', async () => {
	const fixture = {
		success: true,
		html: 'example',
		subject: 'example',
		previewText: 'example',
		locale: 'example',
		personalized: true,
		trackingApplied: true,
		unresolvedMergeTags: [],
		unevaluatedConditions: [],
		entity: { type: 'campaign', id: 'example', variantId: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.render'].parse({
		campaignId: 'example',
		body: { subscriberId: 'example' },
	});
	expect(await api.campaigns.render(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.render'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/render',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ subscriberId: 'example' });
});

it('templates.check sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.check'].parse({
		templateId: 'example',
		body: { subscriberId: 'example' },
	});
	expect(await api.templates.check(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.check'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates/example/check',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ subscriberId: 'example' });
});

it('templates.render sends the documented POST request', async () => {
	const fixture = {
		success: true,
		html: 'example',
		subject: 'example',
		previewText: 'example',
		locale: 'example',
		personalized: true,
		trackingApplied: true,
		unresolvedMergeTags: [],
		unevaluatedConditions: [],
		entity: { type: 'campaign', id: 'example', variantId: 'example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.render'].parse({
		templateId: 'example',
		body: { subscriberId: 'example' },
	});
	expect(await api.templates.render(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.render'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates/example/render',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ subscriberId: 'example' });
});

it('campaigns.sendCampaignTest sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'campaigns.sendCampaignTest'
	].parse({ campaignId: 'example', body: { to: 'customer@example.com' } });
	expect(await api.campaigns.sendCampaignTest(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.sendCampaignTest'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/test',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		to: 'customer@example.com',
	});
});

it('campaigns.unschedule sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.unschedule'].parse({
		campaignId: 'example',
	});
	expect(await api.campaigns.unschedule(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.unschedule'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/unschedule',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.cancel sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.cancel'].parse({
		campaignId: 'example',
	});
	expect(await api.campaigns.cancel(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.cancel'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.pause sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.pause'].parse({
		campaignId: 'example',
	});
	expect(await api.campaigns.pause(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.pause'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/pause',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('campaigns.saveCampaignAudienceAsSegment sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'campaigns.saveCampaignAudienceAsSegment'
	].parse({ campaignId: 'example', body: { name: 'Weekly updates' } });
	expect(await api.campaigns.saveCampaignAudienceAsSegment(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['campaigns.saveCampaignAudienceAsSegment'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/save-segment',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('campaigns.resume sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.resume'].parse({
		campaignId: 'example',
		body: {},
	});
	expect(await api.campaigns.resume(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.resume'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/resume',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({});
});

it('campaigns.duplicate sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['campaigns.duplicate'].parse({
		campaignId: 'example',
		body: {},
	});
	expect(await api.campaigns.duplicate(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['campaigns.duplicate'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/duplicate',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({});
});

it('campaigns.resendCampaignToNonOpeners sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'campaigns.resendCampaignToNonOpeners'
	].parse({ campaignId: 'example' });
	expect(await api.campaigns.resendCampaignToNonOpeners(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['campaigns.resendCampaignToNonOpeners'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/campaigns/example/resend-to-non-openers',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.list'].parse({
		limit: 1,
		page: 1,
	});
	expect(await api.sequences.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.create'].parse({
		body: { name: 'Weekly updates' },
	});
	expect(await api.sequences.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('sequences.editSequenceEmails sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.editSequenceEmails'
	].parse({ sequenceId: 'example', body: { prompt: 'example' } });
	expect(await api.sequences.editSequenceEmails(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.editSequenceEmails'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/emails/edit',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ prompt: 'example' });
});

it('sequences.get sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.get'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.get(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.update sends the documented PUT request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.update'].parse({
		sequenceId: 'example',
		body: { description: 'example' },
	});
	expect(await api.sequences.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ description: 'example' });
});

it('sequences.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.delete'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.simulate sends the documented GET request', async () => {
	const fixture = {
		success: true,
		sequenceId: 'example',
		sendsMail: true,
		enrollment: {},
		readiness: {},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.simulate'].parse({
		sequenceId: 'example',
		limit: 1,
	});
	expect(await api.sequences.simulate(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.simulate'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/simulate',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.sendSequenceTestEmail sends the documented POST request', async () => {
	const fixture = {
		success: true,
		sequenceId: 'example',
		nodeId: 'example',
		results: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.sendSequenceTestEmail'
	].parse({
		sequenceId: 'example',
		nodeId: 'example',
		body: { recipients: ['customer@example.com'] },
	});
	expect(await api.sequences.sendSequenceTestEmail(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.sendSequenceTestEmail'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/nodes/example/test',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		recipients: ['customer@example.com'],
	});
});

it('sequences.enable sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.enable'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.enable(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.enable'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enable',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.pauseSequenceEnrollments sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.pauseSequenceEnrollments'
	].parse({ sequenceId: 'example' });
	expect(await api.sequences.pauseSequenceEnrollments(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.pauseSequenceEnrollments'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/pause-enrollments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.resumeSequenceEnrollments sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.resumeSequenceEnrollments'
	].parse({ sequenceId: 'example' });
	expect(await api.sequences.resumeSequenceEnrollments(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.resumeSequenceEnrollments'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/resume-enrollments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.disable sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.disable'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.disable(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.disable'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/disable',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.duplicate sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.duplicate'].parse({
		sequenceId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.sequences.duplicate(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.duplicate'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/duplicate',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('sequences.archive sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.archive'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.archive(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.archive'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/archive',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.unarchive sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sequences.unarchive'].parse({
		sequenceId: 'example',
	});
	expect(await api.sequences.unarchive(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.unarchive'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/unarchive',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.listSequenceEnrollments sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.listSequenceEnrollments'
	].parse({ sequenceId: 'example', limit: 1 });
	expect(await api.sequences.listSequenceEnrollments(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.listSequenceEnrollments'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.getSequenceEnrollment sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.getSequenceEnrollment'
	].parse({ sequenceId: 'example', enrollmentId: 'example' });
	expect(await api.sequences.getSequenceEnrollment(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.getSequenceEnrollment'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.cancelSequenceEnrollments sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.cancelSequenceEnrollments'
	].parse({ sequenceId: 'example', body: { cancelAll: true } });
	expect(await api.sequences.cancelSequenceEnrollments(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.cancelSequenceEnrollments'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ cancelAll: true });
});

it('sequences.moveSequenceEnrollments sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.moveSequenceEnrollments'
	].parse({ sequenceId: 'example', body: { fromNodeId: 'example' } });
	expect(await api.sequences.moveSequenceEnrollments(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.moveSequenceEnrollments'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments/move',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ fromNodeId: 'example' });
});

it('sequences.pauseSequenceSubscribers sends the documented POST request', async () => {
	const fixture = {
		success: true,
		sequenceId: 'example',
		enrollments: [],
		notEnrolled: [],
		notFound: {},
		message: 'example',
		pausedCount: 1,
		alreadyPausedCount: 1,
		inProgressCount: 1,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.pauseSequenceSubscribers'
	].parse({ sequenceId: 'example', body: { subscriberIds: ['example'] } });
	expect(await api.sequences.pauseSequenceSubscribers(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.pauseSequenceSubscribers'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments/pause',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		subscriberIds: ['example'],
	});
});

it('sequences.resumeSequenceSubscribers sends the documented POST request', async () => {
	const fixture = {
		success: true,
		sequenceId: 'example',
		enrollments: [],
		notEnrolled: [],
		notFound: {},
		message: 'example',
		resumedCount: 1,
		notPausedCount: 1,
		sequenceRunning: true,
		enqueuedCount: 1,
		enqueueErrors: [],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.resumeSequenceSubscribers'
	].parse({ sequenceId: 'example', body: { subscriberIds: ['example'] } });
	expect(await api.sequences.resumeSequenceSubscribers(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.resumeSequenceSubscribers'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enrollments/resume',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		subscriberIds: ['example'],
	});
});

it('sequences.enrollSubscribersInSequence sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.enrollSubscribersInSequence'
	].parse({
		sequenceId: 'example',
		body: { emails: ['customer@example.com'] },
	});
	expect(await api.sequences.enrollSubscribersInSequence(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.enrollSubscribersInSequence'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enroll',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		emails: ['customer@example.com'],
	});
});

it('sequences.estimateSequenceAudienceEnrollment sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.estimateSequenceAudienceEnrollment'
	].parse({ sequenceId: 'example', body: { audience: { type: 'all' } } });
	expect(await api.sequences.estimateSequenceAudienceEnrollment(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.estimateSequenceAudienceEnrollment']
			.riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enroll-audience/estimate',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ audience: { type: 'all' } });
});

it('sequences.enrollSequenceAudience sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.enrollSequenceAudience'
	].parse({ sequenceId: 'example', body: { audience: { type: 'all' } } });
	expect(await api.sequences.enrollSequenceAudience(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.enrollSequenceAudience'].riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/enroll-audience',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ audience: { type: 'all' } });
});

it('sequences.listSequenceAudienceEnrollments sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.listSequenceAudienceEnrollments'
	].parse({ sequenceId: 'example', limit: 1 });
	expect(await api.sequences.listSequenceAudienceEnrollments(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.listSequenceAudienceEnrollments'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/audience-enrollments',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.getSequenceAudienceEnrollment sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.getSequenceAudienceEnrollment'
	].parse({ sequenceId: 'example', runId: 'example' });
	expect(await api.sequences.getSequenceAudienceEnrollment(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.getSequenceAudienceEnrollment'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/audience-enrollments/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.cancelSequenceAudienceEnrollment sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.cancelSequenceAudienceEnrollment'
	].parse({ sequenceId: 'example', runId: 'example' });
	expect(await api.sequences.cancelSequenceAudienceEnrollment(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.cancelSequenceAudienceEnrollment']
			.riskLevel,
	).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/audience-enrollments/example/cancel',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.getSequenceStats sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.getSequenceStats'
	].parse({ sequenceId: 'example' });
	expect(await api.sequences.getSequenceStats(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sequences.getSequenceStats'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/example/stats',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('templates.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.list'].parse({
		limit: 1,
		page: 1,
	});
	expect(await api.templates.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'], page: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('templates.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.create'].parse({
		body: {
			name: 'Weekly updates',
			subject: 'Weekly updates',
			html: '<p>Your weekly summary is ready.</p>',
		},
	});
	expect(await api.templates.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.create'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		subject: 'Weekly updates',
		html: '<p>Your weekly summary is ready.</p>',
	});
});

it('templates.get sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.get'].parse({
		templateId: 'example',
	});
	expect(await api.templates.get(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.get'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('templates.update sends the documented PUT request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.update'].parse({
		templateId: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.templates.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.update'].riskLevel).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('templates.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['templates.delete'].parse({
		templateId: 'example',
	});
	expect(await api.templates.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['templates.delete'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/templates/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.listSequenceTemplates sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.listSequenceTemplates'
	].parse({});
	expect(await api.sequences.listSequenceTemplates(input)).toEqual(fixture);
	expect(
		sequenzyEndpointMeta['sequences.listSequenceTemplates'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/templates',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sequences.createSequenceFromTemplate sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'sequences.createSequenceFromTemplate'
	].parse({ body: { templateId: 'example' } });
	expect(await api.sequences.createSequenceFromTemplate(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['sequences.createSequenceFromTemplate'].riskLevel,
	).toBe('write');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sequences/from-template',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ templateId: 'example' });
});

it('sms.getSmsSettings sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sms.getSmsSettings'].parse({});
	expect(await api.sms.getSmsSettings(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sms.getSmsSettings'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sms/settings',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sms.updateSmsNumberLabel sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sms.updateSmsNumberLabel'].parse({
		numberId: 'example',
		body: { label: 'Weekly updates' },
	});
	expect(await api.sms.updateSmsNumberLabel(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sms.updateSmsNumberLabel'].riskLevel).toBe(
		'write',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sms/numbers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ label: 'Weekly updates' });
});

it('sms.releaseSmsNumber sends the documented DELETE request', async () => {
	const fixture = {
		success: true,
		number: { id: 'example', status: 'released' },
		message: 'example',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sms.releaseSmsNumber'].parse({
		numberId: 'example',
	});
	expect(await api.sms.releaseSmsNumber(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sms.releaseSmsNumber'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sms/numbers/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sms.getSmsUsage sends the documented GET request', async () => {
	const fixture = { success: true, usage: [] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sms.getSmsUsage'].parse({});
	expect(await api.sms.getSmsUsage(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sms.getSmsUsage'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sms/usage',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('sms.sendTest sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['sms.sendTest'].parse({
		body: { to: '+12025550120' },
	});
	expect(await api.sms.sendTest(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['sms.sendTest'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/sms/test',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ to: '+12025550120' });
});

it('webhooks.list sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['webhooks.list'].parse({});
	expect(await api.webhooks.list(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.list'].riskLevel).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.create sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 201 }));
	const input = sequenzyEndpointInputSchemas['webhooks.create'].parse({
		body: { name: 'Weekly updates', url: 'https://example.com/hook' },
	});
	expect(await api.webhooks.create(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.create'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({
		name: 'Weekly updates',
		url: 'https://example.com/hook',
	});
});

it('webhooks.update sends the documented PATCH request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['webhooks.update'].parse({
		id: 'example',
		body: { name: 'Weekly updates' },
	});
	expect(await api.webhooks.update(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.update'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(JSON.parse(String(init?.body))).toEqual({ name: 'Weekly updates' });
});

it('webhooks.delete sends the documented DELETE request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['webhooks.delete'].parse({
		id: 'example',
	});
	expect(await api.webhooks.delete(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.delete'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.test sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas['webhooks.test'].parse({
		id: 'example',
	});
	expect(await api.webhooks.test(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.test'].riskLevel).toBe('destructive');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example/test',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.listWebhookDeliveries sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'webhooks.listWebhookDeliveries'
	].parse({ id: 'example', limit: 1 });
	expect(await api.webhooks.listWebhookDeliveries(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.listWebhookDeliveries'].riskLevel).toBe(
		'read',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example/deliveries',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({ limit: ['1'] });
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.listWebhookDeliveryAttempts sends the documented GET request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'webhooks.listWebhookDeliveryAttempts'
	].parse({ id: 'example', deliveryId: 'example' });
	expect(await api.webhooks.listWebhookDeliveryAttempts(input)).toEqual(
		fixture,
	);
	expect(
		sequenzyEndpointMeta['webhooks.listWebhookDeliveryAttempts'].riskLevel,
	).toBe('read');
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example/deliveries/example/attempts',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('webhooks.replayWebhookDelivery sends the documented POST request', async () => {
	const fixture = { success: true };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture, { status: 200 }));
	const input = sequenzyEndpointInputSchemas[
		'webhooks.replayWebhookDelivery'
	].parse({ id: 'example', deliveryId: 'example' });
	expect(await api.webhooks.replayWebhookDelivery(input)).toEqual(fixture);
	expect(sequenzyEndpointMeta['webhooks.replayWebhookDelivery'].riskLevel).toBe(
		'destructive',
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sequenzy.com/api/v1/webhooks/example/deliveries/example/replay',
	);
	expect(
		Object.fromEntries(
			Array.from(url.searchParams.keys(), (k) => [
				k,
				url.searchParams.getAll(k),
			]),
		),
	).toEqual({});
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(init?.body).toBeUndefined();
});

it('requires a subscriber identifier before contacting the API', () => {
	expect(
		sequenzyEndpointInputSchemas['subscribers.create'].safeParse({
			body: { firstName: 'Alex' },
		}).success,
	).toBe(false);
});
it('permits a rules-only template check in readonly mode', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true }));
	const readonly = createCorsair({
		plugins: [sequenzy({ key, permissions: { mode: 'readonly' } })],
	});
	expect(
		await readonly.sequenzy.api.templates.check({
			templateId: 'example',
			body: { links: false },
		}),
	).toEqual({ success: true });
	expect(wire).toHaveBeenCalledTimes(1);
});
it.each(['templates.create', 'transactional.createEmail'] as const)(
	'checks content sources for %s',
	(path) => {
		const valid = (body: {
			html?: string;
			subject?: string;
			prompt?: string;
		}) =>
			sequenzyEndpointInputSchemas[path].safeParse({
				body: { name: 'Order', ...body },
			}).success;
		const html = '<p>Hello</p>';
		expect(valid({})).toBe(false);
		expect(valid({ html })).toBe(false);
		expect(valid({ html, subject: 'Order', prompt: 'Welcome' })).toBe(false);
		expect(valid({ prompt: 'Welcome' })).toBe(true);
		expect(valid({ html, subject: 'Order' })).toBe(true);
	},
);
it.each([
	'subscribers.bulkAddSubscriberTags',
	'subscribers.bulkRemoveSubscriberTags',
] as const)('requires 1 to 500 targets for %s', (path) => {
	const valid = (body: {
		emails?: string[];
		subscriberIds?: string[];
		externalIds?: string[];
	}) =>
		sequenzyEndpointInputSchemas[path].safeParse({
			body: { tags: ['example'], ...body },
		}).success;
	expect(valid({})).toBe(false);
	expect(valid({ emails: [] })).toBe(false);
	expect(valid({ externalIds: [''] })).toBe(false);
	const subscriberIds = Array.from({ length: 499 }, (_, i) => String(i));
	expect(valid({ subscriberIds, externalIds: ['abc'] })).toBe(true);
	expect(valid({ subscriberIds, externalIds: ['abc', 'xyz'] })).toBe(false);
});
it('checks each import row and the bulk event recipient', () => {
	const event = { name: 'purchase', eventId: 'evt_1' };
	const bulk = sequenzyEndpointInputSchemas['subscribers.triggerEventsBulk'];
	const batch =
		sequenzyEndpointInputSchemas['subscribers.importSubscriberEvents'];
	expect(bulk.safeParse({ body: { events: [event] } }).success).toBe(false);
	expect(
		bulk.safeParse({ body: { events: [event], externalId: 'existing' } })
			.success,
	).toBe(true);
	const existing = { ...event, externalId: 'existing' };
	expect(
		batch.safeParse({ body: { events: [existing, { ...event, email: null }] } })
			.success,
	).toBe(false);
	expect(batch.safeParse({ body: { events: [existing] } }).success).toBe(true);
});
