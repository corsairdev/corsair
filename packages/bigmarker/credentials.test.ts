import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { bigmarker } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			channels: [
				{
					channel_id: 'xxxxxx1',
					channel_url: 'https://www.bigmarker.com/channel1_url',
					name: 'Channel 1 Name',
					overview: 'Channel 1 Overview',
				},
				{
					channel_id: 'xxxxxx2',
					channel_url: 'https://www.bigmarker.com/channel2_url',
					name: 'Channel 2 Name',
					overview: 'Channel 2 Overview',
				},
			],
		}),
	);
const sent = (spy: ReturnType<typeof mock>) => {
	const [url, init] = spy.mock.calls.at(-1)!;
	return [
		new URL(String(url)).origin,
		new Headers(init?.headers).get('API-KEY'),
	];
};
const WWW = 'https://www.bigmarker.com';
const WEB = 'https://web.bigmarker.com';

it('prefers a stored key and base URL, field by field', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'bigmarker', 'default');
		const app = createCorsair({
			plugins: [bigmarker({ key: 'option', baseUrl: WEB })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.bigmarker.issue_new_dek();
		await app.bigmarker.keys.issue_new_dek();
		await app.bigmarker.api.channels.list({});
		expect(sent(spy)).toEqual([WEB, 'option']);
		await app.bigmarker.keys.set_api_key('stored');
		await app.bigmarker.api.channels.list({});
		expect(sent(spy)).toEqual([WEB, 'stored']);
		await app.bigmarker.keys.set_base_url('events.bigmarker.com');
		await app.bigmarker.api.channels.list({});
		expect(sent(spy)).toEqual(['https://events.bigmarker.com', 'stored']);
	} finally {
		db.cleanup();
	}
});
it.each<[string | undefined, string]>([
	[undefined, WWW],
	['', WWW],
	['bigmarker.com', WWW],
	['www.bigmarker.com', WWW],
	['https://bigmarker.com/', WWW],
	['https://www.bigmarker.com/api/v1/', WWW],
	['https://www.bigmarker.com/settings/api_keys?tab=1#keys', WWW],
	[' HTTPS://Web.BigMarker.com ', WEB],
	['http://web.bigmarker.com', WEB],
])('takes the base URL %j', async (baseUrl, origin) => {
	const spy = mock();
	const app = createCorsair({ plugins: [bigmarker({ key: 'key', baseUrl })] });
	await app.bigmarker.api.channels.list({});
	expect(sent(spy)).toEqual([origin, 'key']);
});
it.each([
	'https://bigmarker.com.evil.test',
	'https://evilbigmarker.com',
	'https://evil.test/bigmarker.com',
	'https://www.bigmarker.com@evil.test',
	'https://user:pass@www.bigmarker.com',
	'https://www.bigmarker.com:8443',
	'https://evil.test\\@www.bigmarker.com',
	'events.acme.test',
	'not an address',
])('never sends the key to %j', async (baseUrl) => {
	const spy = mock();
	spy.mockClear();
	const app = createCorsair({ plugins: [bigmarker({ key: 'key', baseUrl })] });
	await expect(app.bigmarker.api.channels.list({})).rejects.toThrow(
		'BigMarker base URL',
	);
	expect(spy).not.toHaveBeenCalled();
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		spy.mockClear();
		const app = createCorsair({ plugins: [bigmarker(options)] });
		await expect(app.bigmarker.api.channels.list({})).rejects.toThrow(
			'auth-missing',
		);
		expect(spy).not.toHaveBeenCalled();
	},
);
