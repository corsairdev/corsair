import { tokenStore } from './tokens';

beforeEach(() => {
	jest.useFakeTimers({ now: 1_000_000 });
});
afterEach(() => {
	jest.useRealTimers();
});
let made = 0;
/** A sign-in whose token lasts this long. */
const HOUR = 3_600_000;
const storeOf = (limit: number) =>
	tokenStore(limit, (error) => (error as Error).message === 'refused');
const lasts = (ms: number) =>
	jest.fn(async () => ({ value: `token-${++made}`, until: Date.now() + ms }));

test('never gives a token again after it ran out', async () => {
	const store = storeOf(10);
	const signIn = lasts(1000);
	const first = await store.get('a', signIn);
	jest.setSystemTime(1_000_999);
	expect(await store.get('a', signIn)).toBe(first);
	jest.setSystemTime(1_001_000);
	expect(await store.get('a', signIn)).not.toBe(first);
	expect(signIn).toHaveBeenCalledTimes(2);
});

test('drops the old tokens of everyone, not only its own', async () => {
	const store = storeOf(10);
	await store.get('old customer', lasts(1000));
	await store.get('changed secret', lasts(1000));
	await store.get('still good', lasts(HOUR));
	expect(store.keys()).toHaveLength(3);
	jest.setSystemTime(1_002_000 + HOUR);
	await store.get('new customer', lasts(1000));
	expect(store.keys()).toEqual(['still good', 'new customer']);
});

test('keeps no more tokens than its limit', async () => {
	const store = storeOf(3);
	for (const key of ['a', 'b', 'c', 'd', 'e'])
		await store.get(key, lasts(5000));
	expect(store.keys()).toEqual(['c', 'd', 'e']);
	// One that made room signs in again.
	const again = lasts(5000);
	await store.get('a', again);
	expect(again).toHaveBeenCalledTimes(1);
});

test('forgets a refused token only while it is the current one', async () => {
	const store = storeOf(3);
	const signIn = lasts(5000);
	const refused = await store.get('a', signIn);
	store.forget('a', refused);
	const current = await store.get('a', signIn);
	store.forget('a', refused);
	expect(await store.get('a', signIn)).toBe(current);
	expect(signIn).toHaveBeenCalledTimes(2);
});

test('keeps no failed sign-in', async () => {
	const store = storeOf(3);
	const fails = () => Promise.reject(new Error('refused'));
	await expect(store.get('a', fails)).rejects.toThrow('refused');
	expect(store.keys()).toEqual([]);
});

test('renews with the refresh token, and keeps it through a wait or a fault', async () => {
	const store = storeOf(3);
	const signIn = jest.fn(async (_refresh?: string) => ({
		value: `token-${++made}`,
		until: Date.now() + 1000,
		refresh: `next-${made}`,
	}));
	await store.get('a', signIn);
	const refresh = `next-${made}`;
	jest.setSystemTime(1_002_000);
	await expect(
		store.get('a', () => Promise.reject(new Error('wait'))),
	).rejects.toThrow('wait');
	await store.get('a', signIn);
	expect(signIn).toHaveBeenLastCalledWith(refresh);
	jest.setSystemTime(1_004_000);
	await expect(
		store.get('a', () => Promise.reject(new Error('refused'))),
	).rejects.toThrow('refused');
	await store.get('a', signIn);
	expect(signIn).toHaveBeenLastCalledWith(undefined);
});

test('never throws out a sign-in that is under way', async () => {
	const store = storeOf(2);
	const slow = (value: string) => {
		let finish = () => {};
		const signIn = jest.fn(
			() =>
				new Promise<{ value: string; until: number }>((resolve) => {
					finish = () => resolve({ value, until: Date.now() + 5000 });
				}),
		);
		return { signIn, finish: () => finish() };
	};
	const [a, b, c] = [slow('a'), slow('b'), slow('c')];
	const calls = [a, b, c].map(({ signIn }, n) => store.get(`key ${n}`, signIn));
	// The limit is passed for a moment, and a second call for the first key waits for the same sign-in.
	calls.push(store.get('key 0', a.signIn));
	expect(a.signIn).toHaveBeenCalledTimes(1);
	for (const { finish } of [a, b, c]) finish();
	expect(await Promise.all(calls)).toEqual(['a', 'b', 'c', 'a']);
	// Finished ones make room for the next, the oldest first.
	await store.get('key 3', lasts(5000));
	expect(store.keys()).toEqual(['key 2', 'key 3']);
});
