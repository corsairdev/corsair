import type { Token } from './tokens';
import { createPersonalTokens, endOf, stillGood, WAITS } from './tokens';

const now = 1_800_000_000_000;
beforeEach(() => jest.spyOn(Date, 'now').mockReturnValue(now));
const answer = (n: number) =>
	Response.json({
		access_token: 'access-' + n,
		refresh_token: 'refresh-' + n,
		expires_in: 3600,
		token_type: 'Bearer',
		scope: 'daylite:read daylite:write',
	});
// Daylite takes each refresh token once.
function daylite(first = 'refresh-0') {
	let good = first;
	let n = 0;
	return jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const given = new URL(String(input)).searchParams.get('refresh_token');
		if (given !== good)
			return Response.json({ error: 'invalid_grant' }, { status: 400 });
		n++;
		good = 'refresh-' + n;
		return answer(n);
	});
}
/** An account in the database. Each read and each saved field takes its time. */
function store(value?: string, ms = 0) {
	const wait = () => new Promise((done) => setTimeout(done, ms));
	const box: { refresh?: string; access?: string; end?: string } = {
		refresh: value,
	};
	return {
		box,
		read: jest.fn(async () => {
			await wait();
			const { refresh, access, end } = box;
			return { refresh, access: stillGood(refresh, access, end) };
		}),
		save: jest.fn(async (next: Token) => {
			await wait();
			box.refresh = next.refresh;
			await wait();
			box.access = next.access;
			await wait();
			box.end = endOf(next);
		}),
	};
}
// The same steps as in production, without its two seconds.
const fresh = () => createPersonalTokens([5, 10, 20, 40]);

it('renews the way the reference shows and saves both tokens', async () => {
	const spy = daylite();
	const db = store('refresh-0');
	expect(await fresh()(db)).toBe('access-1');
	expect(db.box).toMatchObject({ refresh: 'refresh-1', access: 'access-1' });
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api.marketcircle.net/v1/personal_token/refresh_token?refresh_token=refresh-0',
	);
	expect(init?.method ?? 'GET').toBe('GET');
});
it('uses an access token for its hour and then renews it', async () => {
	const spy = daylite();
	const db = store('refresh-0');
	const get = fresh();
	for (let i = 0; i < 3; i++) expect(await get(db)).toBe('access-1');
	expect(spy).toHaveBeenCalledTimes(1);
	jest.spyOn(Date, 'now').mockReturnValue(now + 3_550_000);
	expect(await get(db)).toBe('access-2');
});
it('makes one renewal for ten calls from two processes', async () => {
	const spy = daylite();
	const db = store('refresh-0');
	const [one, two] = [fresh(), fresh()];
	for (let i = 0; i < 10; i++)
		expect(await (i % 2 ? two : one)(db)).toBe('access-1');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('gives two processes that renew at the same moment the same login', async () => {
	const spy = daylite();
	const db = store('refresh-0', 15);
	const both = [fresh(), fresh()];
	expect(await Promise.all(both.map((get) => get(db)))).toEqual([
		'access-1',
		'access-1',
	]);
	// The second asked with a spent token, and then read what the first had saved.
	expect(spy).toHaveBeenCalledTimes(2);
	expect(db.box.refresh).toBe('refresh-1');
});
it('waits about two seconds for another process', () => {
	const total = WAITS.reduce((sum, ms) => sum + ms, 0);
	expect(total).toBeGreaterThanOrEqual(1_800);
	expect(total).toBeLessThanOrEqual(2_500);
});
it('renews once for calls that arrive together', async () => {
	const spy = daylite();
	const db = store('refresh-0', 1);
	const get = fresh();
	const all = await Promise.all([1, 2, 3, 4].map(() => get(db)));
	expect(new Set(all)).toEqual(new Set(['access-1']));
	expect(spy).toHaveBeenCalledTimes(1);
});
it('saves a shared renewal in every place that holds the token', async () => {
	const spy = daylite();
	const get = fresh();
	const both = [store('refresh-0', 2), store('refresh-0', 5)];
	expect(await Promise.all(both.map(get))).toEqual(['access-1', 'access-1']);
	expect(both.map((db) => db.box.refresh)).toEqual(['refresh-1', 'refresh-1']);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('keeps two accounts of one workspace apart', async () => {
	// Each account has a login of its own at Daylite.
	const good: Record<string, string> = { a: 'a-0', b: 'b-0' };
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input) => {
			const given = new URL(String(input)).searchParams.get('refresh_token')!;
			const who = given[0]!;
			if (good[who] !== given)
				return Response.json({ error: 'invalid_grant' }, { status: 400 });
			good[who] = who + '-1';
			return Response.json({
				access_token: who,
				refresh_token: who + '-1',
				expires_in: 3600,
			});
		});
	const get = fresh();
	const [a, b] = [store('a-0'), store('b-0')];
	for (let i = 0; i < 3; i++) {
		expect(await get(a)).toBe('a');
		expect(await get(b)).toBe('b');
	}
	expect(spy).toHaveBeenCalledTimes(2);
	expect([a.box.refresh, b.box.refresh]).toEqual(['a-1', 'b-1']);
});
it('gets over a read and a save that fail once right after a renewal', async () => {
	for (const field of ['read', 'save'] as const) {
		const spy = daylite();
		const db = store('refresh-0');
		if (field === 'read')
			db.read.mockResolvedValueOnce({
				refresh: 'refresh-0',
				access: undefined,
			});
		db[field].mockRejectedValueOnce(new Error('database is down'));
		expect(await fresh()(db)).toBe('access-1');
		expect(db.box.refresh).toBe('refresh-1');
		expect(spy).toHaveBeenCalledTimes(1);
		jest.restoreAllMocks();
		jest.spyOn(Date, 'now').mockReturnValue(now);
	}
});
it('keeps a token it could not save and saves it at the next call', async () => {
	for (const field of ['read', 'save'] as const) {
		const spy = daylite();
		const db = store('refresh-0');
		const get = fresh();
		if (field === 'read')
			db.read.mockResolvedValueOnce({
				refresh: 'refresh-0',
				access: undefined,
			});
		for (let i = 0; i < 4; i++)
			db[field].mockRejectedValueOnce(new Error('database is down'));
		await expect(get(db)).rejects.toThrow('database is down');
		expect(db.box.refresh).toBe('refresh-0');
		// The old one is spent, so asking Daylite again would lose the account.
		expect(await get(db)).toBe('access-1');
		expect(db.box.refresh).toBe('refresh-1');
		expect(spy).toHaveBeenCalledTimes(1);
		jest.restoreAllMocks();
		jest.spyOn(Date, 'now').mockReturnValue(now);
	}
});
it('renews a kept token that is too old by the time it can be saved', async () => {
	daylite();
	const db = store('refresh-0');
	const get = fresh();
	for (let i = 0; i < 4; i++)
		db.save.mockRejectedValueOnce(new Error('database is down'));
	await get(db).catch(() => undefined);
	jest.spyOn(Date, 'now').mockReturnValue(now + 3_600_000);
	expect(await get(db)).toBe('access-2');
	expect(db.box.refresh).toBe('refresh-2');
});
it('goes on with a token another process saved without its access token', async () => {
	daylite('refresh-7');
	const db = store('refresh-7');
	db.read.mockResolvedValueOnce({ refresh: 'old', access: undefined });
	expect(await fresh()(db)).toBe('access-1');
	expect(db.box.refresh).toBe('refresh-1');
});
it('takes a new personal token when someone connects again', async () => {
	daylite();
	const db = store('refresh-0');
	const get = fresh();
	await get(db);
	jest.restoreAllMocks();
	jest.spyOn(Date, 'now').mockReturnValue(now);
	daylite('fresh');
	// Hub replaces the refresh token alone. The old access token still has most of its hour.
	db.box.refresh = 'fresh';
	const spy = jest.spyOn(globalThis, 'fetch');
	expect(await get(db)).toBe('access-1');
	expect(spy).toHaveBeenCalledTimes(1);
	expect(db.box.refresh).toBe('refresh-1');
});
it('leaves a token alone that someone saved during the renewal', async () => {
	const db = store('refresh-0');
	const seen: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const given = new URL(String(input)).searchParams.get('refresh_token')!;
		seen.push(given);
		// Someone connects another login while the first answer is on its way.
		if (given === 'refresh-0') db.box.refresh = 'other-0';
		return answer(given === 'refresh-0' ? 1 : 9);
	});
	expect(await fresh()(db)).toBe('access-9');
	expect(seen).toEqual(['refresh-0', 'other-0']);
	expect(db.box.refresh).toBe('refresh-9');
	expect(db.save).toHaveBeenCalledTimes(1);
});
it('says what to do when the token is gone, without showing it', async () => {
	daylite();
	const db = store('used-token');
	const error = await fresh()(db).catch((e) => e);
	expect(error).toMatchObject({
		status: 401,
		body: { message: error.message },
	});
	expect(error.message).toContain('Make a new one');
	jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('used-token'));
	expect(String(await fresh()(db).catch((e) => e))).not.toContain('used-token');
	expect(db.save).not.toHaveBeenCalled();
});
it('gives a saved access token only for its own login and its own hour', () => {
	const token = { refresh: 'r', access: 'a', until: now + 3_600_000 };
	const end = endOf(token);
	expect(stillGood('r', 'a', end)).toBe('a');
	for (const [refresh, access, saved] of [
		['other', 'a', end],
		['r', 'other', end],
		['r', 'a', undefined],
		['r', 'a', 'never.' + end.split('.')[1]],
		['r', 'a', endOf({ ...token, until: now + 30_000 })],
		[undefined, 'a', end],
	] as const)
		expect(stillGood(refresh, access, saved)).toBeUndefined();
});
it('has nothing to give without a saved token', async () => {
	expect(await fresh()(store())).toBeUndefined();
});
