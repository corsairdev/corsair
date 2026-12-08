import { createCorsair } from 'corsair/core';
import { cleverreach } from './index';

// Literal requests from CleverReach's REST explorer examples
// (rest.cleverreach.com/v3/explorer: group 1939, receiver bruce@gotham.com)
// and the error body the API sent in the live run of 12-08, independent of
// the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const key = 'fixture-access-token';

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const api = () =>
	createCorsair({ plugins: [cleverreach({ key })] }).cleverreach.api;

const receiver = {
	id: 42,
	email: 'bruce@gotham.com',
	imported: 0,
	bounced: 0,
	group_id: 1939,
	activated: 1118354400,
	registered: 1118354400,
	deactivated: 0,
	source: 'Batcave Computer',
	attributes: { is_batman: '1' },
	global_attributes: { firstname: 'Bruce', lastname: 'Wayne' },
};

const failure = async (promise: Promise<unknown>) =>
	promise.then(
		() => undefined,
		(reason: Error) => reason,
	);

describe('CleverReach requests', () => {
	it('creates a group as the explorer example does', async () => {
		const calls = record(() =>
			Response.json({
				id: 1939,
				name: 'Justice League',
				receiver_info: 'Superhero colleagues',
				locked: false,
				backup: true,
			}),
		);
		await api().groups.create({
			name: 'Justice League',
			receiver_info: 'Superhero colleagues',
			locked: false,
			backup: true,
		});
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe('https://rest.cleverreach.com/v3/groups');
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${key}`);
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
			name: 'Justice League',
			receiver_info: 'Superhero colleagues',
			locked: false,
			backup: true,
		});
	});

	it('sends a new receiver as the body itself, not wrapped in postdata', async () => {
		const calls = record(() => Response.json(receiver));
		await api().receivers.create({
			group_id: '1939',
			email: 'bruce@gotham.com',
			registered: 1118354400,
			source: 'Batcave Computer',
			attributes: { is_batman: '1' },
			global_attributes: { firstname: 'Bruce', lastname: 'Wayne' },
			tags: ['hero', 'rich', 'smart'],
		});
		expect(calls[0]?.url).toBe(
			'https://rest.cleverreach.com/v3/groups/1939/receivers',
		);
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
			email: 'bruce@gotham.com',
			registered: 1118354400,
			source: 'Batcave Computer',
			attributes: { is_batman: '1' },
			global_attributes: { firstname: 'Bruce', lastname: 'Wayne' },
			tags: ['hero', 'rich', 'smart'],
		});
	});

	it('sends an upsert as the JSON array of receivers', async () => {
		const calls = record(() =>
			Response.json([{ id: 42, status: 'update', log: '' }]),
		);
		await api().receivers.upsertMany({
			group_id: '1939',
			receivers: [
				{
					email: 'bruce@gotham.com',
					source: 'Batcave Computer',
					global_attributes: { firstname: 'Bruce', lastname: 'Wayne' },
					tags: ['hero', 'rich', 'smart'],
				},
			],
		});
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe(
			'https://rest.cleverreach.com/v3/groups/1939/receivers/upsert',
		);
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual([
			{
				email: 'bruce@gotham.com',
				source: 'Batcave Computer',
				global_attributes: { firstname: 'Bruce', lastname: 'Wayne' },
				tags: ['hero', 'rich', 'smart'],
			},
		]);
	});

	it('sends blacklist batch entries as objects', async () => {
		const calls = record(() =>
			Response.json({ imported: 1, skipped: 0, failed: 0 }),
		);
		await api().blacklist.addMany({
			items: [{ email: 'joker@blocklisted.com', comment: 'not to talk about' }],
		});
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
			items: [{ email: 'joker@blocklisted.com', comment: 'not to talk about' }],
		});
	});

	it('names a receiver by email in the route', async () => {
		const calls = record(() => Response.json(receiver));
		await api().receivers.get({ id: 'bruce@gotham.com', group_id: '1939' });
		expect(calls[0]?.url).toBe(
			'https://rest.cleverreach.com/v3/receivers/bruce%40gotham.com?group_id=1939',
		);
	});

	it('sends filter rules as objects', async () => {
		const calls = record(() =>
			Response.json({ id: 66, name: 'My Filter', description: '', rules: [] }),
		);
		await api().filters.create({
			group_id: '1939',
			name: 'My Filter',
			operator: 'OR',
			rules: [
				{ field: 'email', logic: 'contains', condition: '@gotham.com' },
				{ field: 'firstname', logic: 'eq', condition: 'bruce' },
			],
		});
		expect(JSON.parse(calls[0]?.body ?? '')).toEqual({
			name: 'My Filter',
			operator: 'OR',
			rules: [
				{ field: 'email', logic: 'contains', condition: '@gotham.com' },
				{ field: 'firstname', logic: 'eq', condition: 'bruce' },
			],
		});
	});

	it('takes the JSON null webhooks.list answers when nothing is registered', async () => {
		record(
			() =>
				new Response('null', {
					headers: { 'content-type': 'application/json' },
				}),
		);
		await expect(api().webhooks.list({})).resolves.toBeNull();
	});
});

describe('CleverReach errors', () => {
	it("keeps CleverReach's error message and leaves the token out", async () => {
		record(() =>
			Response.json(
				{ error: { code: 404, message: 'Not Found: invalid id' } },
				{ status: 404 },
			),
		);
		const error = await failure(api().myContent.get({ id: '1' }));
		expect(error?.message).toContain('404');
		expect(error?.message).toContain('Not Found: invalid id');
		expect(error?.message).not.toContain(key);
	});
});

describe('CleverReach OAuth', () => {
	it('asks for the basic grant and every scope the operations need', () => {
		const plugin = cleverreach();
		expect(plugin.oauthConfig).toMatchObject({
			authUrl: 'https://rest.cleverreach.com/oauth/authorize.php',
			tokenUrl: 'https://rest.cleverreach.com/oauth/token.php',
			tokenAuthMethod: 'body',
			authParams: { grant: 'basic' },
		});
		expect(plugin.oauthConfig?.scopes).toEqual([
			'oa_basic',
			'oa_receivers',
			'oa_reports',
			'oa_forms',
			'oa_flows',
			'oa_mailings',
			'oa_ssl',
			'oa_webhooks',
		]);
	});
});

describe('CleverReach risk levels', () => {
	it.each([
		// POST routes that only read.
		['filters.preview', 'read'],
		['receivers.search', 'read'],
		['receivers.validateEmails', 'read'],
		['blacklist.filterEmails', 'read'],
		// Blocking mail is protective; unblocking makes people mailable again.
		['blacklist.add', 'write'],
		['blacklist.addMany', 'write'],
		['blacklist.removeMany', 'destructive'],
		['blacklist.clear', 'destructive'],
		['groups.removeFromBlacklist', 'destructive'],
		// Who can be mailed: new receivers are active without double opt-in.
		['receivers.create', 'destructive'],
		['receivers.update', 'destructive'],
		['receivers.insertMany', 'destructive'],
		['receivers.upsertMany', 'destructive'],
		['receivers.upsertManyPlus', 'destructive'],
		['receivers.updateMany', 'destructive'],
		['receivers.updateManyPlus', 'destructive'],
		['receivers.activate', 'destructive'],
		['receivers.deactivate', 'destructive'],
		['receivers.clone', 'destructive'],
		['receivers.changeEmail', 'destructive'],
		['receivers.removeTagsByOrigin', 'destructive'],
		// People's events and orders (conversion data).
		['receivers.addEvent', 'destructive'],
		['receivers.addOrder', 'destructive'],
		['receivers.updateOrderInGroup', 'destructive'],
		// Reads the feed password unmasked.
		['myContent.get', 'destructive'],
		['myContent.list', 'destructive'],
		['myContent.update', 'destructive'],
		// Replaces the content with no copy kept.
		['mailings.update', 'destructive'],
		['mailings.create', 'write'],
		['mailings.sendPreview', 'destructive'],
		// The signup page is public at once.
		['flows.create', 'destructive'],
		['flows.restoreVersion', 'destructive'],
		['flows.setCaptchaDifficulty', 'destructive'],
		['flows.resetCaptchaDifficulty', 'destructive'],
		['webhooks.register', 'destructive'],
		// May list each registration's call token (unchecked live).
		['webhooks.list', 'destructive'],
		['receivers.setAttribute', 'write'],
	])('%s is %s', (path, risk) => {
		const meta = cleverreach().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe(risk);
	});
});
