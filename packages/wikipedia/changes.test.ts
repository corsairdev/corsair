// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// Credential tests supply partial account contexts to exercise missing getters and keys.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { wikipedia } from './index';

const transport = jest.spyOn(globalThis, 'fetch');
const key = 'test-only-credential';
const {
	wikipedia: { api },
} = createCorsair({ plugins: [wikipedia({ key })] });
const publicOnly = createCorsair({ plugins: [wikipedia()] }).wikipedia.api;
const reply = (value: unknown) =>
	new Response(JSON.stringify(value), {
		headers: { 'Content-Type': 'application/json' },
	});
beforeEach(() => {
	transport.mockReset();
	transport.mockRejectedValue(new Error('Unexpected request'));
});
afterAll(() => transport.mockRestore());

it('account.me uses a scoped authenticated GET', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { userinfo: { id: 123, name: 'Example' } } }),
	);
	expect(await api.account.me({})).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(1);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('/w/api.php?action=query&meta=userinfo');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'GET', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
});

it('editing.create uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.create({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Example',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('createonly')).toBe('1');
	expect(body.get('text')).toBe('Example');
});

it('editing.replace uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.replace({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Updated',
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('text')).toBe('Updated');
});

it('editing.append uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.append({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Extra',
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('appendtext')).toBe('Extra');
});

it('editing.prepend uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.prepend({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Intro',
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('prependtext')).toBe('Intro');
});

it('editing.addSection uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.addSection({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Body',
			heading: 'Notes',
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('section')).toBe('new');
});

it('editing.replaceSection uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.replaceSection({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			text: 'Revised',
			section: 1,
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('section')).toBe('1');
});

it('editing.undo uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			edit: {
				result: 'Success',
				title: 'User:Example/sandbox',
				pageid: 12,
				newrevid: 124,
			},
		}),
	);
	expect(
		await api.editing.undo({
			title: 'User:Example/sandbox',
			lang: 'fr',
			summary: 'Update sandbox',
			revision: 122,
			baserevid: 123,
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	const body = new URLSearchParams(String(init?.body));
	expect(body.get('token')).toBe('temporary');
	expect(body.get('action')).toBe('edit');
	expect(body.get('assert')).toBe('user');
	expect(body.get('nocreate')).toBe('1');
	expect(body.get('baserevid')).toBe('123');
	expect(body.get('undo')).toBe('122');
});

it('watchlist.watch uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { watchtoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({ watch: [{ title: 'User:Example/sandbox', ns: 2, watched: true }] }),
	);
	expect(
		await api.watchlist.watch({ title: 'User:Example/sandbox', lang: 'fr' }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(String(transport.mock.calls[0]?.[0])).toContain('type=watch');
	expect(new URLSearchParams(String(init?.body)).has('unwatch')).toBe(false);
});

it('watchlist.unwatch uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { watchtoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			watch: [{ title: 'User:Example/sandbox', ns: 2, unwatched: true }],
		}),
	);
	expect(
		await api.watchlist.unwatch({ title: 'User:Example/sandbox', lang: 'fr' }),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(String(transport.mock.calls[0]?.[0])).toContain('type=watch');
	expect(new URLSearchParams(String(init?.body)).has('unwatch')).toBe(true);
});

it('editing.move uses a scoped authenticated POST', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { csrftoken: 'temporary' } } }),
	);
	transport.mockResolvedValueOnce(
		reply({
			move: { from: 'User:Example/sandbox', to: 'User:Example/sandbox2' },
		}),
	);
	expect(
		await api.editing.move({
			lang: 'fr',
			from: 'User:Example/sandbox',
			to: 'User:Example/sandbox2',
			reason: 'Rename sandbox',
		}),
	).toBeDefined();
	expect(transport).toHaveBeenCalledTimes(2);
	const [url, init] = transport.mock.calls.at(-1)!;
	expect(String(url)).toContain('https://fr.wikipedia.org/w/api.php');
	expect(String(url)).not.toContain(key);
	expect(init).toMatchObject({ method: 'POST', redirect: 'manual' });
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
	expect(new URLSearchParams(String(init?.body)).get('action')).toBe('move');
});

it('ignores invalid credentials for anonymous reads only', async () => {
	const client = createCorsair({ plugins: [wikipedia({ key: key + ' ' })] })
		.wikipedia.api;
	transport.mockResolvedValueOnce(
		reply({ query: { pages: [{ title: 'Moon', ns: 0, missing: true }] } }),
	);
	await client.pages.info({ title: 'Moon' });
	expect(
		new Headers(transport.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(client.account.me({})).rejects.toBeInstanceOf(AuthMissingError);
	expect(transport).toHaveBeenCalledTimes(1);
});
it('never tries an anonymous mutation', async () => {
	await expect(
		publicOnly.watchlist.watch({ title: 'User:Example/sandbox', lang: 'fr' }),
	).rejects.toThrow();
	expect(transport).not.toHaveBeenCalled();
});
it('stops on a rejected request without following redirects or exposing provider text', async () => {
	transport.mockResolvedValueOnce(
		new Response(key, {
			status: 307,
			headers: { Location: 'https://example.invalid' },
		}),
	);
	await expect(
		api.watchlist.watch({ title: 'User:Example/sandbox', lang: 'fr' }),
	).rejects.toMatchObject({ status: 307 });
	expect(transport).toHaveBeenCalledTimes(1);
});
it('never uses a constructor credential for another tenant or selected account', async () => {
	const build = wikipedia({ key }).keyBuilder!;
	const base = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys: { get_api_key: async () => null },
	};
	const resolve = (ctx: unknown) =>
		build(ctx as Parameters<typeof build>[0], 'endpoint');
	expect(await resolve(base)).toBe(key);
	const lookup = jest
		.fn()
		.mockRejectedValue(new Error('key store unavailable'));
	expect(
		await resolve({
			...base,
			meteredOperationId: 'pages.sections',
			keys: { get_api_key: lookup },
		}),
	).toBe('');
	expect(lookup).not.toHaveBeenCalled();
	expect(await resolve({ ...base, tenantId: 'another' })).toBe('');
	expect(await resolve({ ...base, hasExplicitAccount: true })).toBe('');
	expect(
		await resolve({ ...base, keys: { get_api_key: async () => 'stored' } }),
	).toBe('stored');
});

it('stops before writing on a failed token request', async () => {
	transport.mockResolvedValueOnce(
		reply({ error: { code: 'assertuserfailed' } }),
	);
	await expect(api.watchlist.watch({ title: 'Example' })).rejects.toThrow();
	expect(transport).toHaveBeenCalledTimes(1);
});
it('rejects a failed edit even when the response is HTTP 200', async () => {
	transport
		.mockResolvedValueOnce(
			reply({ query: { tokens: { csrftoken: 'temporary' } } }),
		)
		.mockResolvedValueOnce(reply({ error: { code: 'editconflict' } }));
	await expect(
		api.editing.replace({
			title: 'Example',
			summary: 'Update',
			text: 'Updated',
			baserevid: 1,
		}),
	).rejects.toThrow('rejected');
	expect(transport).toHaveBeenCalledTimes(2);
});
it('round-trips a short OAuth edit token from an authenticated session', async () => {
	const token = '+\\';
	transport
		.mockResolvedValueOnce(reply({ query: { tokens: { csrftoken: token } } }))
		.mockResolvedValueOnce(
			reply({
				edit: { result: 'Success', pageid: 1, title: 'Example', newrevid: 2 },
			}),
		);
	await api.editing.replace({
		title: 'Example',
		summary: 'Update',
		text: 'Updated',
		baserevid: 1,
	});
	const [url, init] = transport.mock.calls[1]!;
	const form = new URLSearchParams(String(init?.body));
	expect(form.get('token')).toBe(token);
	expect(form.get('baserevid')).toBe('1');
	expect(form.get('assert')).toBe('user');
	expect(String(url)).not.toContain('token');
});
it('does not submit a change if MediaWiki returns an empty token', async () => {
	transport.mockResolvedValueOnce(
		reply({ query: { tokens: { watchtoken: '' } } }),
	);
	await expect(api.watchlist.watch({ title: 'Example' })).rejects.toThrow();
	expect(transport).toHaveBeenCalledTimes(1);
});
