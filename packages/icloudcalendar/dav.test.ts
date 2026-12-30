import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import {
	account,
	dav,
	forgetAccounts,
	parseXml,
	retryAfterMs,
	signInName,
} from './dav';
import { errorHandlers } from './error-handlers';
import { APPLE_ID, FakeICloud, HOME, PASSWORD, ROOT } from './fake-icloud';
import { icloudcalendar } from './index';

const key = `Basic ${Buffer.from(`${APPLE_ID}:${PASSWORD}`).toString('base64')}`;
let icloud: FakeICloud;
beforeEach(() => {
	forgetAccounts();
	icloud = new FakeICloud();
	jest.spyOn(globalThis, 'fetch').mockImplementation(icloud.fetch);
	// unknown: setTimeout's type also carries Node's promisify variant, which nothing here
	// calls. Typing the stand-in for it would mean writing that variant too.
	jest.spyOn(globalThis, 'setTimeout').mockImplementation(((
		run: () => void,
	) => {
		run();
		return 0;
	}) as unknown as typeof setTimeout);
});
const get = (extra: object = {}) =>
	dav(key, {
		op: 'events.get',
		method: 'GET',
		url: `${HOME}home/a.ics`,
		...extra,
	});
const answer =
	(
		status: number,
		headers: Record<string, string> = {},
		body: string | null = null,
	) =>
	() =>
		new Response(body, { status, headers });

describe('signing in', () => {
	it.each([
		['ana@example.com', 'ana@example.com'],
		[' Ana.Silva+x@icloud.com ', 'Ana.Silva+x@icloud.com'],
		// iCloud takes a phone number as digits only: it answers 401 to the same one with a "+".
		['+91 98765 43210', '919876543210'],
		['0091-98765-43210', '919876543210'],
		['1 (415) 555-0100', '14155550100'],
		['ana', null],
		['ana@example.com:x', null],
		['ana@exämple.com', null],
		['12345', null],
		['', null],
		[undefined, null],
	])('reads %j as %j', (typed, name) => {
		expect(signInName(typed)).toBe(name);
	});

	it('refuses a name built to take for ever at once', () => {
		const begin = Date.now();
		expect(signInName('!@'.repeat(200_000))).toBeNull();
		expect(signInName('a@b@c.com')).toBeNull();
		expect(Date.now() - begin).toBeLessThan(200);
	});

	it('uses the stored login of each account, and the options only for the owner', async () => {
		const { db } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'icloudcalendar', 'other');
			const corsair = createCorsair({
				plugins: [
					icloudcalendar({
						appleId: 'owner@example.com',
						key: 'owner-password',
					}),
				],
				database: db,
				kek: '0123456789abcdef0123456789abcdef',
				multiTenancy: true,
			});
			await corsair.keys.icloudcalendar.issue_new_dek();
			const other = corsair.withTenant('other').icloudcalendar;
			await other.keys.issue_new_dek();
			await expect(other.api.account.get({})).rejects.toThrow();
			expect(icloud.sent).toEqual([]);
			await other.keys.set_apple_id(APPLE_ID);
			// Copied from Apple's page with a space around it.
			await other.keys.set_api_key(` ${PASSWORD} `);
			expect((await other.api.account.get({})).name).toBe('Ana Silva');
		} finally {
			await db.destroy();
		}
	});

	it.each([401, 403])(
		'explains a refused login (%i) without repeating it',
		async (status) => {
			icloud.queue.push(answer(status));
			const error = await account(key).catch((e) => e);
			expect(error).toBeInstanceOf(ApiError);
			expect(error.status).toBe(status);
			expect(error.message).toMatch(
				/refused the sign-in.*country code.*app-specific password/,
			);
			expect(JSON.stringify([error, error.message])).not.toMatch(
				/abcd-efgh|ana@example|Basic/,
			);
			// A refusal is not remembered.
			expect((await account(key)).name).toBe('Ana Silva');
		},
	);

	it('looks the account up once, and never mixes two logins', async () => {
		await Promise.all([account(key), account(key)]);
		await account(key);
		expect(icloud.sent).toHaveLength(2);
		await expect(account('Basic b3RoZXI6b25l')).rejects.toThrow(/refused/);
		expect(icloud.sent).toHaveLength(3);
	});

	it('never sends the login outside iCloud', async () => {
		for (const url of [
			'https://evil.example/',
			'http://p42-caldav.icloud.com/',
			'https://icloud.com.evil.example/',
			'https://xicloud.com/',
		])
			await expect(get({ url })).rejects.toThrow(/outside iCloud/);
		icloud.queue.push(answer(301, { location: 'https://evil.example/' }));
		await expect(get()).rejects.toThrow(/outside iCloud/);
		expect(
			icloud.sent.every(({ url }) =>
				url.startsWith('https://p42-caldav.icloud.com/'),
			),
		).toBe(true);
		icloud.queue.push(
			answer(301, { location: 'https://p7-caldav.icloud.com.cn/x' }),
			answer(200, {}, 'moved'),
		);
		expect((await get()).text).toBe('moved');
	});
});

describe('limits and failures', () => {
	it('waits and tries again when iCloud says to, but only so often', async () => {
		icloud.put('home', 'a.ics', 'x');
		icloud.queue.push(answer(429, { 'retry-after': '2' }), answer(503));
		expect((await get()).text).toBe('x');
		expect(
			jest
				.mocked(setTimeout)
				.mock.calls.map(([, ms]) => ms)
				.filter((ms) => ms !== undefined && ms < 60_000),
		).toEqual([2000, 2000]);
		icloud.queue.push(
			...Array.from({ length: 4 }, () => answer(429, { 'retry-after': '1' })),
		);
		const error = await get().catch((e) => e);
		expect(error).toMatchObject({ status: 429, retryAfter: 1000 });
		expect(await errorHandlers.RATE_LIMIT_ERROR.handler()).toEqual({
			maxRetries: 0,
		});
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
		// Too long to sit and wait for.
		const before = icloud.sent.length;
		icloud.queue.push(answer(429, { 'retry-after': '3600' }));
		await expect(get()).rejects.toMatchObject({ retryAfter: 3_600_000 });
		expect(icloud.sent).toHaveLength(before + 1);
	});

	it('does not repeat a write that may have landed, and says to check', async () => {
		const put = () =>
			get({ op: 'events.create', method: 'PUT', body: 'x', write: true });
		icloud.queue.push(answer(503));
		await expect(put()).rejects.toThrow(/503.*check before you try again/);
		expect(icloud.sent).toHaveLength(1);
		jest.mocked(fetch).mockRejectedValueOnce(new Error(`socket ${PASSWORD}`));
		const error = await put().catch((e) => e);
		expect(error.message).toMatch(
			/Could not reach iCloud Calendar.*check before/,
		);
		expect(error.message).not.toContain(PASSWORD);
	});

	it.each([
		[
			403,
			'<error xmlns="DAV:"><need-privileges/></error>',
			/read-only for you/,
		],
		[403, '', /may be read-only/],
		[404, 'secret notes', /nothing with that id/],
		[400, '<error><valid-calendar-data/></error>', /could not read the event/],
		[507, '<error><quota-not-exceeded/></error>', /out of storage/],
	])('explains %i %s', async (status, body, message) => {
		icloud.queue.push(answer(status, {}, body));
		const error = await get().catch((e) => e);
		expect(error.message).toMatch(message);
		expect(JSON.stringify(error)).not.toContain('secret notes');
	});

	it('refuses replies it cannot read, or that are far too large', async () => {
		icloud.queue.push(answer(200, {}, 'x'.repeat(33 * 1024 * 1024)));
		await expect(get()).rejects.toMatchObject({ status: 413 });
		// iCloud may have saved it by then, so this is no refusal.
		icloud.queue.push(answer(201, {}, 'x'.repeat(33 * 1024 * 1024)));
		const saved = get({ op: 'events.create', method: 'PUT', write: true });
		await expect(saved).rejects.toMatchObject({
			status: 502,
			message: expect.stringMatching(/over 32 MB.*check before you try again/),
		});
		icloud.queue.push(answer(207, {}, '<multistatus><response>'));
		await expect(account(key)).rejects.toThrow(/can't be read/);
	});

	it('reads Retry-After as seconds or a date', () => {
		expect(retryAfterMs('7')).toBe(7000);
		expect(retryAfterMs(null)).toBeUndefined();
		expect(retryAfterMs('soon')).toBeUndefined();
		expect(
			retryAfterMs(new Date(Date.now() + 60_000).toUTCString()),
		).toBeGreaterThan(50_000);
	});
});

it('drops character codes XML forbids, but not text that only looks like one', () => {
	const root = parseXml(
		'<a>x&#0;y&#xB;z<b><![CDATA[note &#0; stays]]></b></a>',
	);
	expect(root.children[0]?.text).toBe('xyz');
	expect(root.children[0]?.children[0]?.text).toBe('note &#0; stays');
});

it('reads text in and out of CDATA the way XML means it', () => {
	const root = parseXml(
		'<a xmlns="DAV:"><b>1 &amp; 2 &#x2F;</b><c><![CDATA[x &amp; <y>]]></c></a>',
	);
	expect(
		root.children[0]?.children.map(({ name, text }) => [name, text]),
	).toEqual([
		['b', '1 & 2 /'],
		['c', 'x &amp; <y>'],
	]);
	expect(() => parseXml('<!DOCTYPE a [<!ENTITY x "y">]><a>&x;</a>')).toThrow();
	expect(ROOT).toBe('https://caldav.icloud.com/');
});
