import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { swoogo, swoogoEndpointSchemas } from './index';
import type { Route } from './transport';

type Id = keyof typeof swoogoEndpointSchemas;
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
	risk: string;
};
// wire.json is made from the API reference, not from the plugin's routes.
const wire: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
// Request and reply bodies differ per operation.
const examples: { id: Id; input?: unknown; output?: unknown; vendor?: true }[] =
	JSON.parse(readFileSync(join(__dirname, 'examples.json'), 'utf8'));
const options = {
	consumerKey: 'fixture-key',
	consumerSecret: 'fixture-secret',
};
const plugin = swoogo({ ...options, permissions: { mode: 'open' } });
// The cases name operations as text, so the typed tree is read by name.
const api = createCorsair({ plugins: [plugin] }).swoogo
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
// The plugin keeps one token, so the tests below see only their own request.
beforeAll(async () => {
	mock.mockImplementation(async (address, init) => {
		if (String(address) !== 'https://api.swoogo.com/api/v1/oauth2/token')
			return new Response(null, { status: 404 });
		expect(String(init?.body)).toBe('grant_type=client_credentials');
		expect(new Headers(init?.headers).get('Authorization')).toBe(
			`Basic ${Buffer.from('fixture-key:fixture-secret').toString('base64')}`,
		);
		return Response.json({ access_token: 'granted' });
	});
	await call('events.list', {}).catch(() => undefined);
});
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
	if (Array.isArray(value))
		return value.flatMap((v, at) =>
			form(typeof v === 'object' ? `${name}[${at}]` : `${name}[]`, v),
		);
	if (typeof value === 'boolean') return [[name, value ? '1' : '0']];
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
		`https://api.swoogo.com/api/v1${c.path}`,
	);
	expect([...url.searchParams].sort()).toEqual([...[], ...c.query].sort());
	expect(init?.method).toBe(c.method);
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	for (const [name, value] of Object.entries({
		Authorization: 'Bearer granted',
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
		Object.keys(swoogoEndpointSchemas)
			.filter((id) => !UNSENT.includes(id))
			.sort(),
	);
});

it('accepts every example in the API reference', () => {
	// The vendor's own requests are in the list, not only the ones from our docs.
	expect(
		examples.filter((e) => e.vendor && 'input' in e).length,
	).toBeGreaterThanOrEqual(60);
	const refused: string[] = [];
	for (const example of examples) {
		const io = 'input' in example ? 'input' : 'output';
		// Read as plain schemas: the union of every operation is too large to infer.
		const schema: z.ZodType = swoogoEndpointSchemas[example.id][io];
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

it('takes a change without an answer as done, and says when it cannot read one', async () => {
	const quiet = wire.filter(
		(c) => c.risk !== 'read' && (routes[c.id] as Route).empty,
	);
	expect(quiet.length).toBeGreaterThan(0);
	for (const c of quiet) {
		for (const body of ['', ' \n', '{}', '[]', 'true', '{"success":true}']) {
			mock.mockResolvedValueOnce(new Response(body));
			await expect(call(c.id, c.args)).resolves.toBeDefined();
		}
		for (const [body, words] of [
			['<html></html>', 'its reply could not be read'],
			['{"id":', 'its reply could not be read'],
			['{"error":"private"}', 'the answer reports an error'],
			['{"status":"error"}', 'the answer reports an error'],
			['{"message":"private"}', 'a shape this operation does not know'],
			['{"status":"rejected"}', 'a shape this operation does not know'],
		] as const) {
			// Where a reply is documented as an open object, a message is one.
			const schema: z.ZodType = swoogoEndpointSchemas[c.id].output;
			if (
				/message|rejected/.test(body) &&
				schema.safeParse(JSON.parse(body)).success
			)
				continue;
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error('no failure'),
				(e) => e,
			);
			expect(error.message).toContain(words);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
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

it('takes an answer without the saved record for unclear, not for done', async () => {
	const changes = wire.filter(
		(c) =>
			c.risk !== 'read' &&
			c.accept === 'application/json' &&
			![...SCALAR, ...UNCLEAR].includes(c.id),
	);
	for (const c of changes)
		for (const body of ['{"status":"rejected"}', '{"message":"private"}']) {
			mock.mockResolvedValueOnce(new Response(body));
			const error: Error = await call(c.id, c.args).then(
				() => new Error(`${c.id} took ${body} for done`),
				(e) => e,
			);
			expect(error.message).toContain('Check the outcome before retrying.');
			expect(error.message).not.toContain('private');
		}
});

it('tells a refused change from a record whose own status is "failed"', async () => {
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
		mock.mockResolvedValueOnce(Response.json({ id: 7, status: 'failed' }));
		const words = await call(c.id, c.args).then(
			() => 'done',
			(e: Error) => e.message,
		);
		expect(words).not.toContain('the answer reports an error');
	}
});

it('says what went wrong without repeating the reply', async () => {
	const c = wire.find((v) => v.risk !== 'read') ?? wire[0]!;
	for (const [status, words] of [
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
		expect(error).toMatchObject({ status, body: undefined });
		expect(error!.message).toContain(words);
		expect(error!.message).not.toContain('private');
	}
});

it('takes no refusal inside a good status for a result', async () => {
	for (const c of wire) {
		const route: Route = routes[c.id];
		for (const body of [
			{ success: false },
			{ ok: false },
			{ message: 'private', code: 0, status: 422 },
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
		keys: {
			get_consumer_key: async () => 'stored',
			get_consumer_secret: async () => 'secret',
		},
	});
	expect(JSON.parse(String(stored))).toMatchObject({
		consumerKey: 'stored',
		consumerSecret: 'secret',
	});
	for (const scope of [
		{},
		{ hasExplicitAccount: true },
		{ hasExplicitAccount: false, tenantId: 'other' },
		{
			hasExplicitAccount: false,
			keys: { get_consumer_key: async () => 'a\nb' },
		},
	])
		await expect(build(scope)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

const PATHS: Partial<Record<Id, readonly string[]>> = {
	'registrants.approve': ['registrant_id'],
	'registrants.deny': ['registrant_id'],
	'speakerApplicants.delete': ['contact_id'],
	'speakerApplicants.get': ['contact_id'],
	'speakerApplicants.update': ['contact_id'],
	'submissionReviews.delete': ['review_id'],
	'submissionReviews.get': ['review_id'],
	'submissionReviews.update': ['review_id'],
	'submissions.delete': ['submission_id'],
	'submissions.get': ['submission_id'],
	'submissions.update': ['submission_id'],
	'contactFields.get': ['field_id'],
	'contacts.forget': ['contact_id'],
	'contacts.get': ['contact_id'],
	'contacts.update': ['contact_id'],
	'dataListItems.delete': ['data_list_item_id'],
	'dataListItems.get': ['data_list_item_id'],
	'dataListItems.update': ['data_list_item_id'],
	'dataLists.delete': ['data_list_id'],
	'dataLists.get': ['data_list_id'],
	'dataLists.update': ['data_list_id'],
	'discounts.clone': ['discount_id'],
	'discounts.delete': ['discount_id'],
	'discounts.get': ['discount_id'],
	'discounts.update': ['discount_id'],
	'badges.get': ['badge_id'],
	'eventFields.get': ['field_id'],
	'eventFields.update': ['field_id'],
	'eventFields.delete': ['field_id'],
	'folders.get': ['folder_id'],
	'questions.get': ['question_id'],
	'websites.get': ['website_id'],
	'events.clone': ['event_id'],
	'events.get': ['event_id'],
	'events.update': ['event_id'],
	'events.setDates': ['event_id'],
	'images.getUrl': ['image_type', 'image_id', 'field_id'],
	'images.upload': ['image_type', 'image_id', 'field_id'],
	'images.delete': ['image_type', 'image_id', 'field_id'],
	'invitationLists.addContact': ['invitation_list_id', 'contact_id'],
	'invitationLists.removeContact': ['invitation_list_id', 'contact_id'],
	'invitationLists.listContacts': ['invitation_list_id'],
	'invitationLists.get': ['invitation_list_id'],
	'invitationLists.update': ['invitation_list_id'],
	'packages.getFee': ['package_id'],
	'packages.setFee': ['package_id'],
	'packages.removeFee': ['package_id'],
	'packages.delete': ['package_id'],
	'packages.get': ['package_id'],
	'packages.update': ['package_id'],
	'pages.get': ['page_id'],
	'registrants.addToGroup': ['registrant_id', 'group_id'],
	'registrants.removeFromGroup': ['registrant_id'],
	'registrants.addToWaitlist': ['registrant_id', 'session_id'],
	'registrants.removeFromWaitlist': ['registrant_id', 'session_id'],
	'registrants.checkSession': ['registrant_id', 'session_id'],
	'registrants.addSession': ['registrant_id', 'session_id'],
	'registrants.removeSession': ['registrant_id', 'session_id'],
	'registrationTypes.delete': ['registrant_type_id'],
	'registrationTypes.get': ['registrant_type_id'],
	'registrationTypes.update': ['registrant_type_id'],
	'registrants.sendEmail': ['registrant_id', 'email_type'],
	'registrants.get': ['registrant_id'],
	'registrants.update': ['registrant_id'],
	'registrants.setRegistration': ['registrant_id'],
	'audits.listRegistrantSessions': ['id'],
	'attendance.get': ['session_attendance_id'],
	'attendance.update': ['session_attendance_id'],
	'sessions.getFee': ['session_id'],
	'sessions.setFee': ['session_id'],
	'sessions.removeFee': ['session_id'],
	'sessionFields.get': ['field_id'],
	'sessionFields.update': ['field_id'],
	'sessionFields.delete': ['field_id'],
	'sessionLocations.delete': ['location_id'],
	'sessionLocations.get': ['location_id'],
	'sessionLocations.update': ['location_id'],
	'scans.create': ['registrant_id', 'session_id'],
	'scans.delete': ['registrant_id', 'session_id'],
	'sessions.delete': ['session_id'],
	'sessions.get': ['session_id'],
	'sessions.update': ['session_id'],
	'sessions.setSchedule': ['session_id'],
	'speakers.addSessions': ['speaker_id'],
	'speakers.removeSession': ['speaker_id', 'session_id'],
	'speakers.delete': ['speaker_id'],
	'speakers.get': ['speaker_id'],
	'sponsorVisits.get': ['sponsor_attendance_id'],
	'sponsorFields.get': ['field_id'],
	'sponsorFields.update': ['field_id'],
	'sponsorFields.delete': ['field_id'],
	'sponsors.delete': ['sponsor_id'],
	'sponsors.get': ['sponsor_id'],
	'sponsors.update': ['sponsor_id'],
	'surveys.get': ['survey_id'],
	'surveys.getResults': ['survey_id'],
	'surveys.compareSessions': ['survey_id'],
	'tracks.delete': ['track_id'],
	'tracks.get': ['track_id'],
	'tracks.update': ['track_id'],
	'transactions.delete': ['transaction_id'],
	'transactions.get': ['transaction_id'],
	'webhookGroups.delete': ['webhook_group_id'],
	'webhookGroups.get': ['webhook_group_id'],
	'webhookGroups.update': ['webhook_group_id'],
	'webhooks.delete': ['webhook_id'],
	'webhooks.get': ['webhook_id'],
	'webhooks.update': ['webhook_id'],
};
const LISTS: readonly Id[] = [
	'discounts.list',
	'invitationLists.list',
	'invitationLists.listContacts',
	'surveys.listQuestions',
	'surveys.listResponses',
	'surveys.list',
];
// Changes whose documented reply is a word or a number.
const SCALAR: readonly string[] = [];
// Changes whose reply the API reference does not show.
const UNCLEAR: readonly string[] = [
	'submissionReviews.update',
	'submissions.update',
	'contacts.forget',
	'contacts.update',
	'eventFields.update',
	'events.clone',
	'events.update',
	'events.setDates',
	'registrants.sendEmail',
	'sessionLocations.update',
	'tracks.update',
];
// Checked in their own test file.
const UNSENT: readonly string[] = [];
