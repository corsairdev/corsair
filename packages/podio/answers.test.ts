// Answers Podio can give besides the documented one, the error scrub's edges, and bodies
// the reference draws with placeholders (rules Y102, Y105, Y106, Y110, Y117). Every call goes through the real operation, client and core
// transport; only fetch is fake.
import type { ApiError } from 'corsair/http';
import { createPodioOperation } from './endpoints';
import type { PodioContext } from './index';

const ACCESS_TOKEN = 'c1b5a9e4f2d84b7e9a6c3d0f1e2b4a57';
let sent: Array<{ url: string; method: string; body?: string }> = [];

/** Answers every call with `body` as is (`null` for no body), under `contentType`. */
function answer(
	status: number,
	body: string | null,
	contentType: string | undefined = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: String(input),
			method: String(init?.method ?? 'GET'),
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		return new Response(body, {
			status,
			headers: contentType ? { 'content-type': contentType } : {},
		});
	});
}

function context(): PodioContext {
	return {
		key: ACCESS_TOKEN,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as unknown as PodioContext;
}

// `unknown` because each case passes its own operation's arguments.
const run = (id: string, args: Record<string, unknown>) =>
	createPodioOperation(id as never)(context(), args as never);

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('an empty 2xx is a success on any route (Y105)', () => {
	it('a read answering 204, or 200 with no body', async () => {
		answer(204, null, undefined);
		await expect(run('items.get', { item_id: 2148306524 })).resolves.toEqual({
			success: true,
		});
		answer(200, '', 'application/json');
		await expect(run('items.get', { item_id: 2148306524 })).resolves.toEqual({
			success: true,
		});
	});

	it('a write answering 204, or 200 with no body', async () => {
		const update = { item_id: 2148306524, fields: { stage: 3 } };
		answer(204, null, undefined);
		await expect(run('items.update', update)).resolves.toEqual({
			success: true,
		});
		answer(200, '', 'application/json');
		await expect(run('items.update', update)).resolves.toEqual({
			success: true,
		});
	});

	it('broken JSON is an error on a read and comes back as text on a write', async () => {
		answer(200, '{"item_id": 2148306524, ');
		await expect(run('items.get', { item_id: 2148306524 })).rejects.toThrow(
			'Podio items.get answered with a body that is not JSON',
		);
		await expect(
			run('items.update', { item_id: 2148306524, fields: { stage: 3 } }),
		).resolves.toBe('{"item_id": 2148306524, ');
	});
});

describe("a write's unexpected answer keeps no secret (Y110)", () => {
	it('drops an app token and a calendar code from an answer of another shape', async () => {
		// `revision` is a string where Podio documents a number, so the answer doesn't parse.
		answer(
			200,
			JSON.stringify({
				revision: 'r4',
				app: { app_id: 26394110, token: '9f2c6a0b1e4d47c8a3b5e6f708192a3b' },
				created_by: { user_id: 4417, calendar_code: 'f3e2d1c0b9a8' },
			}),
		);
		const result = await run('items.update', {
			item_id: 2148306524,
			fields: { stage: 3 },
		});
		expect(result).toEqual({
			revision: 'r4',
			app: { app_id: 26394110 },
			created_by: { user_id: 4417 },
		});
	});

	it("drops a push channel's signature on a read, and keeps other signatures (Y101)", async () => {
		answer(
			200,
			JSON.stringify({
				task_id: 238511734,
				text: 'Send the signed contract',
				push: {
					channel: '/task/238511734',
					signature: '5d8f0c2e9b7a4316e0f2a9c8b7d6e5f4a3b2c1d0',
					timestamp: 1765353600,
					expires_in: 21600,
				},
				signature: { name: 'Dana Kim', title: 'Head of Sales' },
			}),
		);
		const task = await run('tasks.get', { task_id: 238511734 });
		expect(task).toEqual({
			task_id: 238511734,
			text: 'Send the signed contract',
			push: {
				channel: '/task/238511734',
				timestamp: 1765353600,
				expires_in: 21600,
			},
			signature: { name: 'Dana Kim', title: 'Head of Sales' },
		});
	});
});

describe('error scrub', () => {
	it('keeps the reason whole when an id and a name are a space or a dash (Y106)', async () => {
		answer(
			400,
			JSON.stringify({
				error: 'invalid_value',
				error_description:
					'The value " " for external_id is not valid - use a non-blank id - see the item',
			}),
		);
		const error = (await run('items.update', {
			item_id: 2148306524,
			external_id: ' ',
			fields: { stage: 3 },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'Podio 400: The value " " for external_id is not valid - use a non-blank id - see the item (invalid_value)',
		);

		answer(
			400,
			JSON.stringify({
				error: 'invalid_value',
				error_description:
					'The contact name " " is blank - a contact needs a name - the external id "-" is not one',
			}),
		);
		const named = (await run('contacts.createSpaceContact', {
			space_id: 7413206,
			name: ' ',
			external_id: '-',
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(named.message).toBe(
			'Podio 400: The contact name " " is blank - a contact needs a name - the external id "-" is not one (invalid_value)',
		);
	});

	it("protects only Podio's own address, anchored at both edges (Y117)", async () => {
		answer(
			400,
			JSON.stringify({
				error: 'invalid_value',
				error_description:
					'Private Client support@podio.com is not a valid external id; help.podio.com.evil.net and notpodio.com are not Podio hosts; write to support@podio.com',
			}),
		);
		const error = (await run('items.update', {
			item_id: 2148306524,
			external_id: 'Private Client support@podio.com',
			fields: { title: 'help.podio.com.evil.net', company: 'notpodio.com' },
		}).catch((caught: unknown) => caught)) as ApiError;
		expect(error.message).toBe(
			'Podio 400: [REDACTED] support@podio.com is not a valid external id; [REDACTED] and [REDACTED] are not Podio hosts; write to support@podio.com (invalid_value)',
		);
	});
});

describe('bodies the reference draws with placeholders (Y102)', () => {
	it('createSpaceContact sends the contact fields the Contacts area lists', async () => {
		answer(200, JSON.stringify({ profile_id: 180473201 }));
		await run('contacts.createSpaceContact', {
			space_id: 7413206,
			name: 'Dana Kim',
			mail: ['dana.kim@acme.com'],
			phone: '+1 212 555 0148',
			birthdate: '1988-04-09',
		});
		expect(sent[0]?.url).toBe('https://api.podio.com/contact/space/7413206/');
		expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
			name: 'Dana Kim',
			mail: ['dana.kim@acme.com'],
			phone: '+1 212 555 0148',
			birthdate: '1988-04-09',
		});
		await expect(
			run('contacts.createSpaceContact', {
				space_id: 7413206,
				birthdate: 'April 9',
			}),
		).rejects.toThrow('birthdate');
	});

	it('setProperties sends a map of property names, not a key called property_name', async () => {
		answer(204, null, undefined);
		await run('users.setProperties', {
			body: { 'favorite-view': { view_id: 51840027 } },
		});
		expect(sent[0]?.method).toBe('PUT');
		expect(JSON.parse(sent[0]?.body ?? '{}')).toEqual({
			'favorite-view': { view_id: 51840027 },
		});
	});
});

describe('review 7', () => {
	it("drops an integration config's password and API key", async () => {
		answer(
			200,
			JSON.stringify({
				app_id: 26394110,
				type: 'zendesk',
				status: 'active',
				config: {
					username: 'support-reader',
					password: 'Wq8!tZr4pLx2',
					domain: 'acme.zendesk.com',
				},
				mapping: { '238541176': 'subject' },
			}),
		);
		await expect(
			run('integrations.get', { app_id: 26394110 }),
		).resolves.toEqual({
			app_id: 26394110,
			type: 'zendesk',
			status: 'active',
			config: { username: 'support-reader', domain: 'acme.zendesk.com' },
			mapping: { '238541176': 'subject' },
		});
		answer(
			200,
			JSON.stringify({
				app_id: 26394111,
				type: 'campaign_monitor',
				config: { key: '6f1c9a2e7b4d40f8a3c5e9d1b2a7f640' },
			}),
		);
		await expect(
			run('integrations.get', { app_id: 26394111 }),
		).resolves.toEqual({
			app_id: 26394111,
			type: 'campaign_monitor',
			config: {},
		});
	});

	it("references.search takes each target's own params", async () => {
		answer(200, JSON.stringify([]));
		for (const [target, target_params] of [
			['item_created_by', { app_id: 26394110 }],
			['item_location', { field_id: 238541176, subfield: 'city' }],
			['script_variables', { app_id: 26394110, field_id: 238541176 }],
			['task_responsible', { task_id: 238511734 }],
			['hash_tag', { context: { type: 'item', id: 2148306524 } }],
		] as const) {
			await run('references.search', { target, target_params, text: 'Ac' });
		}
		expect(sent.map((call) => JSON.parse(call.body ?? '{}').target)).toEqual([
			'item_created_by',
			'item_location',
			'script_variables',
			'task_responsible',
			'hash_tag',
		]);
		expect(JSON.parse(sent[1]?.body ?? '{}').target_params).toEqual({
			field_id: 238541176,
			subfield: 'city',
		});
	});
});
