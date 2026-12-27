import { createPersonalTokens } from './tokens';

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
function store(value?: string) {
	const box = { value };
	return {
		box,
		read: async () => box.value,
		save: jest.fn(async (next: string) => {
			box.value = next;
		}),
	};
}

it('renews the way the reference shows and saves the next token', async () => {
	const spy = daylite();
	const { read, save, box } = store('refresh-0');
	expect(await createPersonalTokens()('t', read, save)).toBe('access-1');
	expect(box.value).toBe('refresh-1');
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe(
		'https://api.marketcircle.net/v1/personal_token/refresh_token?refresh_token=refresh-0',
	);
	expect(init?.method ?? 'GET').toBe('GET');
});
it('keeps an access token for its hour and then renews it', async () => {
	const spy = daylite();
	const { read, save } = store('refresh-0');
	const get = createPersonalTokens();
	for (let i = 0; i < 3; i++)
		expect(await get('t', read, save)).toBe('access-1');
	expect(spy).toHaveBeenCalledTimes(1);
	jest.spyOn(Date, 'now').mockReturnValue(now + 3_550_000);
	expect(await get('t', read, save)).toBe('access-2');
});
it('renews once for calls that arrive together', async () => {
	const spy = daylite();
	const { read, save } = store('refresh-0');
	const get = createPersonalTokens();
	await get('t', read, save);
	jest.spyOn(Date, 'now').mockReturnValue(now + 3_600_000);
	const all = await Promise.all([1, 2, 3, 4].map(() => get('t', read, save)));
	expect(new Set(all)).toEqual(new Set(['access-2']));
	expect(spy).toHaveBeenCalledTimes(2);
});
it('goes on with the token another process saved', async () => {
	daylite('refresh-7');
	const box = store('old');
	const read = jest.fn(async () => 'refresh-7').mockResolvedValueOnce('old');
	expect(await createPersonalTokens()('t', read, box.save)).toBe('access-1');
	expect(box.save).toHaveBeenCalledWith('refresh-1');
});
it('takes a new personal token when someone connects again', async () => {
	daylite();
	const mine = store('refresh-0');
	const get = createPersonalTokens();
	await get('t', mine.read, mine.save);
	jest.restoreAllMocks();
	daylite('fresh');
	mine.box.value = 'fresh';
	expect(await get('t', mine.read, mine.save)).toBe('access-1');
});
it('says what to do when the token is gone, without showing it', async () => {
	daylite();
	const { read, save } = store('used-token');
	const error = await createPersonalTokens()('t', read, save).catch((e) => e);
	expect(error).toMatchObject({ status: 401 });
	expect(error.message).toContain('Make a new one');
	jest.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('used-token'));
	expect(
		String(await createPersonalTokens()('t', read, save).catch((e) => e)),
	).not.toContain('used-token');
	expect(save).not.toHaveBeenCalled();
});
it('keeps a token it could not save and saves it at the next call', async () => {
	const spy = daylite();
	const { read, save, box } = store('refresh-0');
	const get = createPersonalTokens();
	save.mockRejectedValueOnce(new Error('database is down'));
	await expect(get('t', read, save)).rejects.toThrow('database is down');
	expect(box.value).toBe('refresh-0');
	// The old one is spent, so asking Daylite again would lose the account.
	expect(await get('t', read, save)).toBe('access-1');
	expect(box.value).toBe('refresh-1');
	expect(spy).toHaveBeenCalledTimes(1);
});
it('renews a kept token that is too old by the time it can be saved', async () => {
	daylite();
	const { read, save, box } = store('refresh-0');
	const get = createPersonalTokens();
	save.mockRejectedValueOnce(new Error('database is down'));
	await get('t', read, save).catch(() => undefined);
	jest.spyOn(Date, 'now').mockReturnValue(now + 3_600_000);
	expect(await get('t', read, save)).toBe('access-2');
	expect(box.value).toBe('refresh-2');
});
it('leaves a token alone that someone saved during the renewal', async () => {
	const { read, save, box } = store('refresh-0');
	const seen: string[] = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
		const given = new URL(String(input)).searchParams.get('refresh_token')!;
		seen.push(given);
		// Someone connects another login while the first answer is on its way.
		if (given === 'refresh-0') box.value = 'other-0';
		return answer(given === 'refresh-0' ? 1 : 9);
	});
	expect(await createPersonalTokens()('t', read, save)).toBe('access-9');
	expect(seen).toEqual(['refresh-0', 'other-0']);
	expect(box.value).toBe('refresh-9');
	expect(save).not.toHaveBeenCalledWith('refresh-1');
});
it('has nothing to give without a saved token', async () => {
	const { read, save } = store();
	expect(await createPersonalTokens()('t', read, save)).toBeUndefined();
});
