import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { littlegreenlight, littlegreenlightEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof littlegreenlightEndpointSchemas;
type Case = {
	id: Id;
	// Arguments differ per operation.
	args: Record<string, unknown>;
	method: string;
	path: string;
	query: string[][];
	// Request and reply bodies differ per operation.
	body: unknown;
	encode: string;
	/** A type the route wants although it has no body. */
	contentType?: string;
	accept: string;
	status: number;
	// Request and reply bodies differ per operation.
	response: unknown;
	// Set when the plugin leaves something out of the reply on purpose.
	expected?: unknown;
	/** The least the API says it answers to this request: what is always there, and what was sent. */
	plain?: unknown;
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = { key: 'fixture-key' };
const plugin = littlegreenlight({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).littlegreenlight
	.api as unknown as Record<
	string,
	Record<string, (args: unknown) => Promise<unknown>>
>;
// The cases name operations as text, so the typed tree is read by name.
const call = (id: string, args: unknown) => {
	const [group, verb] = id.split('.');
	return api[group!]![verb!]!(args);
};
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});

async function sent(init: RequestInit | undefined) {
	const body = init?.body;
	if (body === undefined || body === null) return null;
	if (typeof body === 'string') return JSON.parse(body);
	if (body instanceof URLSearchParams) return [...body];
	if (body instanceof FormData)
		return Promise.all(
			[...body].map(async ([name, value]) => [
				name,
				typeof value === 'string'
					? value
					: [value.name, value.type, await value.text()],
			]),
		);
	return Buffer.from(body as Uint8Array).toString('utf8');
}
// How a form carries one value, by the rules in the API reference.
// Form values differ per operation, and each part is a name with its text or file.
function form(name: string, value: unknown): unknown[] {
	if (value === null || value === undefined) return [];
	if (Array.isArray(value)) return value.flatMap((v) => form(`${name}[]`, v));
	if (typeof value !== 'object') return [[name, String(value)]];
	const file = value as {
		base64?: string;
		filename: string;
		contentType: string;
	};
	if (file.base64)
		return [
			[
				name,
				[
					file.filename,
					file.contentType,
					Buffer.from(file.base64, 'base64').toString('utf8'),
				],
			],
		];
	return Object.entries(value).flatMap(([k, v]) => form(`${name}[${k}]`, v));
}

it.each(wire)('$id sends $method $path', async (c) => {
	const plain =
		typeof c.response === 'string' && c.accept !== 'application/json';
	mock.mockResolvedValueOnce(
		new Response(
			c.response === null
				? null
				: plain
					? String(c.response)
					: JSON.stringify(c.response),
			{ status: c.status, headers: { 'Content-Type': c.accept } },
		),
	);
	const reply = await call(c.id, c.args);
	expect(mock).toHaveBeenCalledTimes(1);
	const [address, init] = mock.mock.calls[0]!;
	const url = new URL(String(address));
	expect(url.origin + url.pathname).toBe(
		`https://api.littlegreenlight.com${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer fixture-key',
		'User-Agent': 'Corsair (https://corsair.dev)',
	}))
		expect(headers.get(name)).toBe(value);
	expect(headers.get('Accept')).toBe(c.accept);
	expect(headers.get('Content-Type')).toBe(
		c.contentType ?? (c.encode === 'json' ? 'application/json' : null),
	);
	expect(await sent(init)).toEqual(
		['form', 'multipart'].includes(c.encode)
			? Object.entries(c.body as object).flatMap(([k, v]) => form(k, v))
			: c.body,
	);
	if (plain && !c.expected && typeof reply === 'object')
		expect(reply).toMatchObject({ byteLength: 5, contentType: c.accept });
	else expect(reply).toEqual(c.expected ?? c.response);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
});

it('covers every operation', () => {
	expect(wire.map((c) => c.id).sort()).toEqual(
		Object.keys(littlegreenlightEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(65);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = littlegreenlightEndpointSchemas[example.id][io];
		const parsed = schema.safeParse(example[io]);
		if (!parsed.success)
			refused.push(
				`${example.id} ${io}: ${JSON.stringify(parsed.error.issues[0])}`,
			);
	}
	expect(refused).toEqual([]);
});

it('refuses an unknown argument and a path that leaves its place', async () => {
	for (const c of wire) {
		await expect(call(c.id, { ...c.args, notAField: 1 })).rejects.toThrow(
			'notAField',
		);
		const named = call(c.id, { ...c.args, 'ann@example.com': 1 });
		await expect(named).rejects.toThrow('there is no field');
		await expect(named).rejects.not.toThrow('ann@');
		for (const name of Object.keys(c.args).filter((n) =>
			PATHS[c.id]?.includes(n),
		))
			for (const bad of [
				'..',
				'.',
				'a/b',
				'a\\b',
				'',
				'a\nb',
				'a b',
				'a?b',
				'a#b',
				'%2e%2e',
				'a%2Fb',
				'a%252Fb',
			])
				await expect(call(c.id, { ...c.args, [name]: bad })).rejects.toThrow(
					name,
				);
	}
	expect(mock).not.toHaveBeenCalled();
});

it('refuses a list reply without its list', async () => {
	const lists = wire.filter((c) => (LISTS as readonly string[]).includes(c.id));
	for (const c of lists) {
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(c.id, c.args)).rejects.toThrow('shape');
	}
	expect(mock).toHaveBeenCalledTimes(lists.length);
});

it('takes no message, refusal in words or error code for a finished change', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of [
			{ message: 'Not saved' },
			{ message: 'Not saved', request_id: 'r1' },
			// Only a change that needs no answer at all is done with an empty record.
			...((routes[c.id] as Route).empty ? [] : [{}]),
			{ status: 'rejected' },
			{ status: 'declined', message: 'Not saved' },
			{ code: 400, message: 'Not saved' },
			{ id: 7, message: 'Not saved' },
			{ status: 422 },
			{ id: '' },
			{ id: ' ' },
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error & { body?: { message: string } } = await call(
				c.id,
				c.args,
			).then(
				() => new Error('no failure'),
				(e) => e,
			);
			// The body carries the same words, because a caller may read nothing else.
			for (const words of [error.message, error.body?.message]) {
				expect([c.id, body, words]).toEqual([
					c.id,
					body,
					expect.stringContaining('Check the outcome before retrying.'),
				]);
				expect(words).not.toContain('Not saved');
			}
		}
});

it('takes the plain reply to exactly what was sent', async () => {
	const changes = wire.filter((c) => c.plain);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		mock.mockResolvedValueOnce(Response.json(c.plain));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect([c.id, words]).toEqual([c.id, 'done']);
	}
});

it('does not take a bare false, 0 or word for a finished change', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			!SCALAR.includes(c.id),
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes)
		for (const body of ['false', '0', '"Failed"']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).rejects.toThrow(
				'Check the outcome before retrying.',
			);
		}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
		[401, 'the credentials were not accepted'],
		[404, 'no such record'],
		[503, 'server had a fault'],
	] as const) {
		mock.mockResolvedValueOnce(
			new Response('private customer text', { status }),
		);
		const error = await call(c.id, c.args).then(
			() => undefined,
			(e: Error) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({
			status,
			body: { message: expect.stringContaining(words) },
		});
		expect(error!.message).toContain(words);
		expect(JSON.stringify(error) + error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			...(route.mixed ? [] : [{ error: 'private' }, { errors: ['private'] }]),
		]) {
			mock.mockResolvedValueOnce(Response.json(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain('the answer reports an error');
			expect(error.message).not.toContain('private');
		}
	}
});

it('tells a refused change from a record whose own status is "Failed"', async () => {
	const changes = wire.filter(
		(c) => c.risk !== 'read' && c.accept === 'application/json',
	);
	expect(changes.length).toBeGreaterThan(0);
	for (const c of changes) {
		for (const status of ['error', 'failed'])
			for (const more of [{}, { request_id: 'r1' }, { id: null }]) {
				mock.mockResolvedValueOnce(Response.json({ status, ...more }));
				await expect(call(c.id, c.args)).rejects.toThrow(
					'the answer reports an error',
				);
			}
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'Failed' }));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('warns about an unclear write and hides the cause', async () => {
	for (const c of wire.filter((v) => v.risk !== 'read')) {
		mock.mockRejectedValueOnce(new Error('private address'));
		const error: Error = await call(c.id, c.args).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(error.message).toContain('Check the outcome before retrying.');
		expect(error.message).not.toContain('private');
	}
});

const build = (ctx: object) =>
	Promise.resolve(
		plugin.keyBuilder!(
			{ tenantId: 'default', authType: 'api_key', ...ctx } as never,
			'endpoint',
		),
	);
it('uses options only for the default account and refuses a broken key', async () => {
	const stored = await build({
		hasExplicitAccount: false,
		keys: { get_api_key: async () => 'stored' },
	});
	expect(JSON.parse(String(stored))).toMatchObject({ key: 'stored' });
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{ hasExplicitAccount: false, keys: { get_api_key: async () => 'a\nb' } },
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'appealRequests.listForAppeal': ['appeal_id'],
	'appealRequests.create': ['appeal_id'],
	'appealRequests.get': ['id'],
	'appealRequests.update': ['id'],
	'appealRequests.delete': ['id'],
	'appealRequests.listForConstituent': ['constituent_id'],
	'appeals.get': ['id'],
	'appeals.update': ['id'],
	'appeals.delete': ['id'],
	'campaigns.get': ['id'],
	'campaigns.update': ['id'],
	'campaigns.delete': ['id'],
	'categories.get': ['id'],
	'categories.update': ['id'],
	'categories.delete': ['id'],
	'constituents.listCategories': ['constituent_id'],
	'classAffiliations.list': ['constituent_id'],
	'classAffiliations.create': ['constituent_id'],
	'classAffiliations.get': ['id'],
	'classAffiliations.update': ['id'],
	'classAffiliations.delete': ['id'],
	'relationships.list': ['constituent_id'],
	'relationships.create': ['constituent_id'],
	'relationships.get': ['id'],
	'relationships.update': ['id'],
	'relationships.delete': ['id'],
	'constituents.get': ['id'],
	'constituents.update': ['id'],
	'constituents.replaceDetails': ['id'],
	'constituents.delete': ['id'],
	'contactReports.listForConstituent': ['constituent_id'],
	'contactReports.create': ['constituent_id'],
	'contactReports.get': ['id'],
	'contactReports.update': ['id'],
	'contactReports.delete': ['id'],
	'emailAddresses.list': ['constituent_id'],
	'emailAddresses.create': ['constituent_id'],
	'emailAddresses.get': ['id'],
	'emailAddresses.update': ['id'],
	'emailAddresses.delete': ['id'],
	'events.get': ['id'],
	'events.update': ['id'],
	'events.delete': ['id'],
	'funds.get': ['id'],
	'funds.update': ['id'],
	'funds.delete': ['id'],
	'gifts.list': ['constituent_id'],
	'gifts.create': ['constituent_id'],
	'gifts.get': ['id'],
	'gifts.update': ['id'],
	'gifts.delete': ['id'],
	'groupMemberships.get': ['id'],
	'groupMemberships.update': ['id'],
	'groupMemberships.delete': ['id'],
	'groupMemberships.list': ['constituent_id'],
	'groupMemberships.create': ['constituent_id'],
	'groups.get': ['id'],
	'groups.update': ['id'],
	'groups.delete': ['id'],
	'invitations.listForConstituent': ['constituent_id'],
	'invitations.listForEvent': ['event_id'],
	'invitations.create': ['event_id'],
	'invitations.get': ['id'],
	'invitations.update': ['id'],
	'invitations.delete': ['id'],
	'keywords.list': ['category_id'],
	'keywords.create': ['category_id'],
	'constituents.addKeyword': ['constituent_id'],
	'constituents.removeKeyword': ['constituent_id', 'id'],
	'keywords.get': ['id'],
	'keywords.update': ['id'],
	'keywords.deactivate': ['id'],
	'keywords.delete': ['id'],
	'membershipLevels.get': ['id'],
	'membershipLevels.update': ['id'],
	'membershipLevels.delete': ['id'],
	'memberships.list': ['constituent_id'],
	'memberships.create': ['constituent_id'],
	'memberships.get': ['id'],
	'memberships.update': ['id'],
	'memberships.delete': ['id'],
	'notes.listForConstituent': ['constituent_id'],
	'notes.create': ['constituent_id'],
	'notes.get': ['id'],
	'notes.update': ['id'],
	'notes.delete': ['id'],
	'phoneNumbers.list': ['constituent_id'],
	'phoneNumbers.create': ['constituent_id'],
	'phoneNumbers.get': ['id'],
	'phoneNumbers.update': ['id'],
	'phoneNumbers.delete': ['id'],
	'streetAddresses.list': ['constituent_id'],
	'streetAddresses.create': ['constituent_id'],
	'streetAddresses.get': ['id'],
	'streetAddresses.update': ['id'],
	'streetAddresses.delete': ['id'],
	'types.get': ['type'],
	'volunteerTimes.listForConstituent': ['constituent_id'],
	'volunteerTimes.create': ['constituent_id'],
	'volunteerTimes.get': ['id'],
	'volunteerTimes.update': ['id'],
	'volunteerTimes.delete': ['id'],
	'webAddresses.list': ['constituent_id'],
	'webAddresses.create': ['constituent_id'],
	'webAddresses.get': ['id'],
	'webAddresses.update': ['id'],
	'webAddresses.delete': ['id'],
};
const LISTS: readonly Id[] = [
	'constituents.search',
	'constituents.list',
	'constituents.listCategories',
	'emailAddresses.list',
	'phoneNumbers.list',
	'streetAddresses.list',
	'webAddresses.list',
	'relationships.list',
	'classAffiliations.list',
	'groupMemberships.list',
	'memberships.list',
	'gifts.list',
	'gifts.search',
	'notes.list',
	'notes.listForConstituent',
	'contactReports.list',
	'contactReports.listForConstituent',
	'volunteerTimes.list',
	'volunteerTimes.listForConstituent',
	'contactReports.search',
	'volunteerTimes.search',
	'campaigns.list',
	'funds.list',
	'appeals.list',
	'events.list',
	'appealRequests.listForAppeal',
	'appealRequests.listForConstituent',
	'invitations.listForEvent',
	'invitations.listForConstituent',
	'categories.list',
	'keywords.list',
	'groups.list',
	'membershipLevels.list',
	'lists.list',
	'lists.search',
	'giftCategories.list',
	'giftTypes.list',
	'paymentTypes.list',
	'mailingTemplates.list',
	'relationshipTypes.list',
	'classAffiliationTypes.list',
	'attributes.list',
	'teamMembers.list',
	'types.list',
	'types.get',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
