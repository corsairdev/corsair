import { logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import { isReplayable } from './client';
import type { RizamoContext } from './index';
import { rizamo, rizamoEndpointMeta, rizamoEndpointSchemas } from './index';
import { documentedRequests, documentedResponses } from './test-fixtures';
import { API_KEY, errorOf, fakeContext, fakeRizamo } from './test-helpers';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

const POST = 'post_01m48w5q8xe5rtv3h2k9d7n4cb';
const ACCOUNT = 'acc_01m423bp00fz39kp5pc7m42tsw';
const PROFILE = 'prof_01m40k9k80fxd8cvng8derm7g9';
const KEY = '4f1f2c1e-6a51-4a39-9a55-0d6a0a0f4a3e';

type Operation = keyof typeof rizamoEndpointMeta;

/** Every operation: what it is given, and the request that has to leave. */
const operations: Record<
	Operation,
	{ input: object; method: string; path: string; body?: object }
> = {
	'profiles.list': { input: {}, method: 'GET', path: '/v1/profiles' },
	'profiles.getQueue': {
		input: { id: PROFILE, count: 5 },
		method: 'GET',
		path: `/v1/profiles/${PROFILE}/queue?count=5`,
	},
	'accounts.list': {
		input: { profileId: PROFILE, limit: 50 },
		method: 'GET',
		path: `/v1/accounts?profileId=${PROFILE}&limit=50`,
	},
	'accounts.getTiktokCreatorInfo': {
		input: { id: ACCOUNT },
		method: 'GET',
		path: `/v1/accounts/${ACCOUNT}/tiktok/creator-info`,
	},
	'accounts.listDiscordChannels': {
		input: { id: ACCOUNT },
		method: 'GET',
		path: `/v1/accounts/${ACCOUNT}/discord/channels`,
	},
	'media.create': {
		input: { ...documentedRequests['media.create'], idempotencyKey: KEY },
		method: 'POST',
		path: '/v1/media',
		body: documentedRequests['media.create'],
	},
	'media.get': {
		input: { id: 'med_01m49kp3r0ed9szw9jcadbjdp1' },
		method: 'GET',
		path: '/v1/media/med_01m49kp3r0ed9szw9jcadbjdp1',
	},
	'posts.list': {
		input: { status: 'scheduled', fields: { campaign: 'winter' }, limit: 20 },
		method: 'GET',
		path: '/v1/posts?status=scheduled&fields%5Bcampaign%5D=winter&limit=20',
	},
	'posts.get': {
		input: { id: POST },
		method: 'GET',
		path: `/v1/posts/${POST}`,
	},
	'posts.validate': {
		input: documentedRequests['posts.validate'],
		method: 'POST',
		path: '/v1/posts/validate',
		body: documentedRequests['posts.validate'],
	},
	'posts.create': {
		input: { ...documentedRequests['posts.create'], idempotencyKey: KEY },
		method: 'POST',
		path: '/v1/posts',
		body: documentedRequests['posts.create'],
	},
	'posts.update': {
		input: { id: POST, ...documentedRequests['posts.update'] },
		method: 'PATCH',
		path: `/v1/posts/${POST}`,
		body: documentedRequests['posts.update'],
	},
	'posts.publish': {
		input: { id: POST, idempotencyKey: KEY },
		method: 'POST',
		path: `/v1/posts/${POST}/publish`,
	},
	'posts.delete': {
		input: { id: POST },
		method: 'DELETE',
		path: `/v1/posts/${POST}`,
	},
	'analytics.getOverview': {
		input: { days: 30, profileId: PROFILE },
		method: 'GET',
		path: `/v1/analytics/overview?days=30&profileId=${PROFILE}`,
	},
	'analytics.listPosts': {
		input: { days: 30, sort: 'engagements', limit: 10 },
		method: 'GET',
		path: '/v1/analytics/posts?days=30&sort=engagements&limit=10',
	},
};

// unknown: each operation has its own input and answer; the tests check both.
type Handler = (ctx: RizamoContext, input: unknown) => Promise<unknown>;

/** The handler an operation's path leads to, as Corsair finds it. */
function handlerOf(operation: string): Handler {
	const [group = '', name = ''] = operation.split('.');
	// unknown: the typed tree is read by name here, as Corsair does.
	const groups = rizamo().endpoints as unknown as Record<
		string,
		Record<string, Handler>
	>;
	const handler = groups[group]?.[name];
	if (!handler) throw new Error(`No handler for ${operation}`);
	return handler;
}

const schemas: Record<Operation, { input: z.ZodType; output: z.ZodType }> =
	rizamoEndpointSchemas;

const realFetch = global.fetch;
beforeEach(() => jest.mocked(logEventFromContext).mockClear());
afterEach(() => {
	global.fetch = realFetch;
	jest.restoreAllMocks();
});

describe('every operation', () => {
	const names = Object.keys(operations) as Operation[];

	it('is registered with a handler, a schema and a risk', () => {
		const handlers = Object.entries(rizamo().endpoints ?? {}).flatMap(
			([group, members]) =>
				Object.keys(members).map((name) => `${group}.${name}`),
		);
		expect(handlers.sort()).toEqual([...names].sort());
		expect(Object.keys(rizamoEndpointSchemas).sort()).toEqual(
			[...names].sort(),
		);
	});

	it.each(names)('%s sends its documented request', async (name) => {
		const { input, method, path, body } = operations[name];
		const answer = documentedResponses[name];
		const calls = fakeRizamo(answer);

		expect(schemas[name].input.safeParse(input).error).toBeUndefined();
		const result = await handlerOf(name)(fakeContext().ctx, input);

		expect(result).toEqual(answer);
		expect(calls).toHaveLength(1);
		const [call] = calls;
		expect(call?.method).toBe(method);
		expect(call?.url.href).toBe(`https://api.rizamo.com${path}`);
		expect(call?.body).toEqual(body);
		expect(call?.headers.get('authorization')).toBe(`Bearer ${API_KEY}`);
	});

	it.each(names)('%s describes its documented answer', (name) => {
		const parsed = schemas[name].output.safeParse(documentedResponses[name]);
		expect(parsed.error).toBeUndefined();
		// Nothing of the answer is lost, fields Rizamo adds later included.
		expect(parsed.data).toEqual(documentedResponses[name]);
	});
});

describe('Idempotency-Key', () => {
	it.each(['media.create', 'posts.create', 'posts.publish'] as const)(
		'%s sends it as a header, never in the body',
		async (name) => {
			const calls = fakeRizamo(documentedResponses[name]);
			await handlerOf(name)(fakeContext().ctx, operations[name].input);
			expect(calls[0]?.headers.get('idempotency-key')).toBe(KEY);
			expect(JSON.stringify(calls[0]?.body ?? {})).not.toContain(KEY);
		},
	);

	it('is left out when the caller gives none', async () => {
		const calls = fakeRizamo(documentedResponses['posts.publish']);
		await handlerOf('posts.publish')(fakeContext().ctx, { id: POST });
		expect(calls[0]?.headers.has('idempotency-key')).toBe(false);
	});

	it('takes only what Rizamo takes: 1 to 255 printable characters', () => {
		const { input } = rizamoEndpointSchemas['posts.publish'];
		expect(input.safeParse({ id: POST, idempotencyKey: '' }).success).toBe(
			false,
		);
		expect(
			input.safeParse({ id: POST, idempotencyKey: 'x'.repeat(256) }).success,
		).toBe(false);
		expect(input.safeParse({ id: POST, idempotencyKey: 'é' }).success).toBe(
			false,
		);
	});
});

describe('inputs', () => {
	it.each([
		['posts.create', { targets: [] }, 'targets'],
		['posts.create', { idempotencyKey: '' }, 'idempotencyKey'],
		['posts.create', { fields: { 'Acme Corp': { a: 1 } } }, 'fields'],
		['posts.validate', { text: 7 }, 'text'],
	] as const)('%s sends nothing when given %j', async (name, wrong, place) => {
		const calls = fakeRizamo(documentedResponses[name]);
		const error = await errorOf(
			handlerOf(name)(fakeContext().ctx, {
				...documentedRequests[name],
				...wrong,
			}),
		);
		expect(calls).toHaveLength(0);
		expect(error).toMatchObject({ name: 'ApiError', status: 400 });
		expect(error.message).toContain(`nothing was sent. At ${place}`);
		expect(error.message).not.toContain('Acme');
	});

	it('can be left out where every field is optional', async () => {
		const calls = fakeRizamo(documentedResponses['posts.list']);
		await handlerOf('posts.list')(fakeContext().ctx, undefined);
		expect(calls[0]?.url.href).toBe('https://api.rizamo.com/v1/posts');
	});

	it('refuses a post without a profile, a text or targets', () => {
		const { input } = rizamoEndpointSchemas['posts.create'];
		const post = documentedRequests['posts.create'];
		expect(input.safeParse(post).success).toBe(true);
		for (const field of ['profileId', 'text', 'targets']) {
			expect(input.safeParse({ ...post, [field]: undefined }).success).toBe(
				false,
			);
		}
	});

	it('sends only the fields the schema declares', async () => {
		const calls = fakeRizamo(documentedResponses['posts.create']);
		const post = documentedRequests['posts.create'];
		const [target, ...others] = post.targets;
		await handlerOf('posts.create')(fakeContext().ctx, {
			...post,
			notDeclared: true,
			targets: [{ ...target, notDeclared: true }, ...others],
		});
		expect(calls).toHaveLength(1);
		expect(JSON.stringify(calls[0]?.body)).not.toContain('notDeclared');
	});

	it('keeps an id inside its own part of the path', async () => {
		const calls = fakeRizamo(documentedResponses['posts.get']);
		await handlerOf('posts.get')(fakeContext().ctx, { id: '../accounts?x=1' });
		expect(calls[0]?.url.pathname).toBe('/v1/posts/..%2Faccounts%3Fx%3D1');
		expect(calls[0]?.url.search).toBe('');
	});
});

describe('answers', () => {
	it.each(Object.keys(operations) as Operation[])(
		'%s fails on an empty one, and is not tried again',
		async (name) => {
			fakeRizamo({});
			const { ctx, db } = fakeContext();
			const error = await errorOf(handlerOf(name)(ctx, operations[name].input));

			expect(error).toMatchObject({ name: 'ApiError', status: 502 });
			expect(isReplayable(error)).toBe(false);
			// A write may have worked: the error says so.
			const { riskLevel } = rizamoEndpointMeta[name];
			expect(error.message.includes('accepted the request')).toBe(
				riskLevel !== 'read',
			);
			expect(db.posts.upsertByEntityId).not.toHaveBeenCalled();
			expect(logEventFromContext).not.toHaveBeenCalled();
		},
	);

	it.each([
		['a new kind of author', { createdBy: { type: 'a-new-one', id: 1 } }],
		['a new kind of custom field', { fields: { owner: { id: 1 } } }],
	])('keep %s', async (_what, added) => {
		const answer = { ...documentedResponses['posts.get'], ...added };
		fakeRizamo(answer);
		await expect(
			handlerOf('posts.get')(fakeContext().ctx, { id: 'p1' }),
		).resolves.toEqual(answer);
	});

	it.each([
		[
			'a known kind of author has a wrong field',
			{ createdBy: { type: 'api_key', keyId: 123, name: 'CRM' } },
			'createdBy.keyId',
		],
		[
			'the kind of author is not text',
			{ createdBy: { type: 7 } },
			'createdBy.type',
		],
		['the kind of author is missing', { createdBy: {} }, 'createdBy.type'],
		['a status is not text', { status: 123 }, 'status'],
		['a status is missing', { status: undefined }, 'status'],
	])('fail when %s', async (_what, wrong, place) => {
		fakeRizamo({ ...documentedResponses['posts.get'], ...wrong });
		const error = await errorOf(
			handlerOf('posts.get')(fakeContext().ctx, { id: 'p1' }),
		);
		expect(error).toMatchObject({ name: 'ApiError', status: 502 });
		expect(error.message).toContain(`at ${place}.`);
	});

	it('keep a network or a status that Rizamo adds later', async () => {
		const { items, ...page } = documentedResponses['accounts.list'];
		const answer = {
			...page,
			items: items.map((account: object) => ({
				...account,
				network: 'a-new-one',
			})),
		};
		fakeRizamo(answer);
		jest.spyOn(console, 'warn').mockImplementation(() => {});
		await expect(
			handlerOf('accounts.list')(fakeContext().ctx, {}),
		).resolves.toEqual(answer);
	});
});

describe('what is stored', () => {
	it('keeps posts without their signed links or the names of people', async () => {
		fakeRizamo(documentedResponses['posts.get']);
		const { ctx, db } = fakeContext();
		await handlerOf('posts.get')(ctx, { id: POST });

		expect(db.posts.upsertByEntityId).toHaveBeenCalledTimes(1);
		const [id, stored] = db.posts.upsertByEntityId.mock.calls[0];
		expect(id).toBe(documentedResponses['posts.get'].id);
		expect(stored).toMatchObject({
			status: documentedResponses['posts.get'].status,
			text: documentedResponses['posts.get'].text,
		});
		expect(stored).not.toHaveProperty('media');
		expect(stored).not.toHaveProperty('createdBy');
	});

	it('drops a deleted post', async () => {
		fakeRizamo(documentedResponses['posts.delete']);
		const { ctx, db } = fakeContext();
		await handlerOf('posts.delete')(ctx, { id: POST });

		expect(db.posts.deleteByEntityId).toHaveBeenCalledWith(
			documentedResponses['posts.delete'].id,
		);
		expect(db.posts.upsertByEntityId).not.toHaveBeenCalled();
	});

	it('still answers when the store fails, and warns without the post', async () => {
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
		fakeRizamo(documentedResponses['posts.create']);
		const { ctx, db } = fakeContext();
		db.posts.upsertByEntityId.mockRejectedValue(new Error('database is down'));

		await expect(
			handlerOf('posts.create')(ctx, documentedRequests['posts.create']),
		).resolves.toEqual(documentedResponses['posts.create']);
		expect(warn).toHaveBeenCalledTimes(1);
		expect(String(warn.mock.calls[0])).not.toContain('Winter menu');
	});
});

describe('what is logged', () => {
	it('names the fields of a post, never what they say', async () => {
		fakeRizamo(documentedResponses['posts.create']);
		await handlerOf('posts.create')(
			fakeContext().ctx,
			operations['posts.create'].input,
		);

		const [, event, details] = jest.mocked(logEventFromContext).mock.calls[0]!;
		expect(event).toBe('rizamo.posts.create');
		expect(details).toMatchObject({ profileId: PROFILE });
		expect(JSON.stringify(details)).toContain('"text"');
		expect(JSON.stringify(details)).not.toContain('Winter menu');
		expect(JSON.stringify(details)).not.toContain(API_KEY);
	});
});
