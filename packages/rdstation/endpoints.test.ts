import { readFileSync } from 'node:fs';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { endpointMeta, endpointSchemas, endpoints } from './endpoints';
import { errorHandlers } from './error-handlers';
import { rdstation } from './index';

type Value = z.infer<ReturnType<typeof z.json>>;
type Case = {
	id: string;
	method: string;
	url: string;
	args: Record<string, Value>;
	response: Value;
};
const cases: Case[] = JSON.parse(
	readFileSync(__dirname + '/wire.json', 'utf8'),
);
const key = 'mock-access';
it('covers all operations', () =>
	expect(cases.map((x) => x.id).sort()).toEqual(
		Object.keys(endpointSchemas).sort(),
	));
it.each(cases)(
	'$id sends the expected request and decodes the response',
	async (c) => {
		const [group, action] = c.id.split('.') as [keyof typeof endpoints, string];
		const run =
			// The fixture selects a handler dynamically, so its input type is known only at runtime.
			(
				endpoints[group] as Record<
					string,
					// Each operation validates the decoded reply with its own response schema.
					(ctx: never, args: never) => Promise<Value>
				>
			)[action]!;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				c.response === null ? new Response(null) : Response.json(c.response),
			);
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const conversion = c.id === 'conversions.submitWithKey';
		const result = await run(
			{ key: conversion ? 'conversion ' + key : key } as never,
			c.args as never,
		);
		expect(result).toEqual(c.response);
		expect(spy).toHaveBeenCalledTimes(1);
		const [url, init] = spy.mock.calls[0]!;
		expect(String(url)).toBe(c.url + (conversion ? '?api_key=' + key : ''));
		expect(init?.method).toBe(c.method);
		expect(init?.redirect).toBe('manual');
		const headers = new Headers(init?.headers);
		expect(headers.get('Authorization')).toBe(
			conversion ? null : 'Bearer ' + key,
		);
		expect(headers.get('Accept')).toBe('application/json');
		expect(headers.get('Content-Type')).toBe('application/json');
		if (c.method !== 'GET' && !c.args.body)
			expect(headers.get('Content-Length')).toBe('0');
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
	},
);

it('keeps user text and custom fields intact when editing a contact', async () => {
	const bio =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	const cf_data = {
		secret: 1,
		token: 'text',
		authorization: 2,
		webhook_url: 'example',
	};
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ uuid: '1', bio, cf_data }))
		.mockResolvedValueOnce(Response.json({ uuid: '1' }));
	const ctx = { key } as never;
	const contact = await endpoints.contacts.get(ctx, {
		identifier: 'uuid',
		value: 1,
	});
	await endpoints.contacts.update(ctx, {
		identifier: 'uuid',
		value: contact.uuid,
		body: { bio: contact.bio!, cf_data: z.json().parse(contact.cf_data) },
	});
	expect(JSON.parse(String(spy.mock.calls[1]?.[1]?.body))).toEqual({
		bio,
		cf_data,
	});
});
it('keeps a tag replacement out of the ordinary contact edit', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpoints.contacts.update({ key } as never, {
			identifier: 'email',
			value: 'contact@example.org',
			body: { name: 'Jamie', tags: ['newsletter'] },
		}),
	).rejects.toThrow('Invalid RD Station contacts.update input');
	expect(spy).not.toHaveBeenCalled();
	expect(endpointMeta['contacts.update'].riskLevel).toBe('write');
	expect(endpointMeta['contacts.replaceTags'].riskLevel).toBe('destructive');
});
it('removes only destination credentials', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			webhooks: [
				{
					uuid: '1',
					auth_key: 'hidden',
					auth_header: 'secret',
					url: 'https://service:pw@example.org/?token=hidden&id=7#top',
				},
			],
		}),
	);
	const out = await endpoints.subscriptions.list({ key } as never, {});
	expect(out.webhooks).toEqual([
		{ uuid: '1', url: 'https://service:***@example.org/?token=***&id=***#top' },
	]);
});
it('hides the sign-in of a product feed', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			id: 1,
			credentials: { user: 'shop', password: 'hidden' },
		}),
	);
	const out = await endpoints.catalogs.get({ key } as never, { feedId: '1' });
	expect(out).toEqual({ id: 1, credentials: '***' });
});
it('does not retry a limit that covers a day', async () => {
	// The 429 example in RD Station's rate limit page.
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				error:
					"'lead_limiter' rate limit exceeded for 86400 second(s) period for key 'lead@example.org'",
				max: 24,
				usage: 25,
				remaining_time: 43067,
			},
			{ status: 429, headers: { 'Retry-After': '4' } },
		),
	);
	const error = await endpoints.fields
		.list({ key } as never, {})
		.catch((e: ApiError) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(String(error)).toContain('This limit covers 24 hours');
	expect(String(error)).not.toContain('lead@');
	expect(await errorHandlers.RATE_LIMIT.handler(error as ApiError)).toEqual({
		maxRetries: 0,
	});
});
it('does not take an empty answer or a refused token for a working sign-in', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(''))
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(
			// What RD Station answers to a wrong token.
			Response.json(
				{
					error: 'invalid_token',
					error_description: 'The access token is invalid or has expired',
				},
				{ status: 401 },
			),
		);
	const check = () => endpoints.fields.list({ key } as never, {});
	await expect(check()).rejects.toThrow('response');
	await expect(check()).rejects.toThrow('response');
	await expect(check()).rejects.toMatchObject({ status: 401 });
});
it('takes a conversion key without a database', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ event_uuid: 'e1' }));
	const c = cases.find((x) => x.id === 'conversions.submitWithKey')!;
	const app = createCorsair({
		plugins: [rdstation({ authType: 'api_key', key: 'conversion-key' })],
	});
	await app.rdstation.api.conversions.submitWithKey(c.args as never);
	expect(String(spy.mock.calls[0]![0])).toContain('api_key=conversion-key');
});
it('rejects unsafe credentials, mixed auth, invalid segments and missing lists', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const value of ['bad key', 'bad\nkey', 'å', 'conversion mock-key'])
		await expect(
			endpoints.fields.list({ key: value } as never, {}),
		).rejects.toThrow();
	await expect(
		endpoints.contacts.get({ key } as never, {
			identifier: 'uuid',
			value: '..',
		}),
	).rejects.toThrow('value');
	expect(spy).not.toHaveBeenCalled();
	spy.mockResolvedValueOnce(Response.json({}));
	await expect(endpoints.fields.list({ key } as never, {})).rejects.toThrow(
		'response',
	);
});
it('retains error codes and retry delays without echoing contacts', async () => {
	const spy = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json(
			{
				errors: [
					{
						error_type: 'LIMIT_REACHED',
						error_message: 'private',
						path: '$.payload.tags',
					},
				],
			},
			{ status: 429, headers: { 'Retry-After': '4' } },
		),
	);
	await expect(
		endpoints.fields.list({ key } as never, {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: 4000,
		message: expect.stringContaining('(LIMIT_REACHED) at $.payload.tags'),
	});
	spy.mockRejectedValueOnce(new Error('private'));
	await expect(
		endpoints.contacts.create({ key } as never, {
			body: { email: 'sample@example.org' },
		}),
	).rejects.toThrow('Check the outcome before retrying');
	expect(spy).toHaveBeenCalledTimes(2);
});

it('never reports a finished change as failed', async () => {
	const add = () =>
		endpoints.contacts.create({ key } as never, {
			body: { email: 'sam@example.org' },
		});
	const remove = () =>
		endpoints.contacts.delete({ key } as never, {
			identifier: 'email',
			value: 'sam@example.org',
		});
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const [body, text] of [
		['"text"', 'but its reply was unexpected'],
		['{"id":', "but its reply couldn't be read"],
		['<html>', "but its reply couldn't be read"],
	] as const) {
		spy.mockResolvedValueOnce(new Response(body));
		await expect(add()).rejects.toThrow(text);
	}
	for (const body of ['', '{}', 'true', '{"id":1}']) {
		spy.mockResolvedValueOnce(new Response(body));
		expect(await remove()).toBeNull();
	}
	spy.mockResolvedValueOnce(new Response('<html>'));
	await expect(remove()).rejects.toThrow('RD Station accepted contacts.delete');
	spy.mockResolvedValueOnce(Response.json({ errors: [{ error_type: 'X' }] }));
	await expect(remove()).rejects.toThrow('contacts.delete failed (400)');
});

it('does not return a refusal inside a 200 as a record', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const body of [
		{ success: false },
		{ errors: [{ error_type: 'INVALID', error_message: 'private' }] },
	]) {
		spy.mockResolvedValueOnce(Response.json(body));
		const error = await endpoints.contacts
			.create({ key } as never, { body: { email: 'sam@example.org' } })
			.catch((e: ApiError) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(String(error)).toContain('contacts.create failed (400)');
		expect(String(error)).not.toContain('private');
	}
});
it('takes an empty list of errors as no error', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ errors: [] }));
	const gone = endpoints.contacts.delete({ key } as never, {
		identifier: 'email',
		value: 'sam@example.org',
	});
	expect(await gone).toBeNull();
});
it('refuses to save an address with hidden values', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	for (const url of [
		'https://service:***@example.org/',
		'https://example.org/?token=***',
	])
		await expect(
			endpoints.subscriptions.create(
				{ key } as never,
				{
					body: {
						event_type: 'WEBHOOK.CONVERTED',
						entity_type: 'CONTACT',
						url,
					},
				} as never,
			),
		).rejects.toThrow('body.url');
	expect(spy).not.toHaveBeenCalled();
});
