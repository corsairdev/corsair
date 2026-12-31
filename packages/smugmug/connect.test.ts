import type { SmugMugKeyBuilderContext } from './index';
import { smugmug } from './index';

const stored = (values: Record<string, string | null>) => {
	const keys = Object.fromEntries(
		['api_key', 'api_secret', 'access_token', 'access_token_secret'].map(
			(field) => [`get_${field}`, async () => values[field] ?? null],
		),
	);
	// unknown: the full context also needs a database-backed key manager, and the
	// key builder only calls these four getters.
	return { keys } as unknown as SmugMugKeyBuilderContext;
};
const build = async (values: Record<string, string | null>) =>
	JSON.parse(
		(await smugmug().keyBuilder?.(stored(values), 'endpoint')) as string,
	);
const all = {
	api_key: ' key ',
	api_secret: 'secret',
	access_token: 'token',
	access_token_secret: 'token-secret\n',
};
const four = {
	consumerKey: 'key',
	consumerSecret: 'secret',
	accessToken: 'token',
	accessTokenSecret: 'token-secret',
};

describe('the four fields of the connect form', () => {
	it('become one signed credential, without the spaces a paste brings along', async () => {
		expect(await build(all)).toEqual(four);
	});

	it('work with the API key alone', async () => {
		expect(await build({ api_key: 'key' })).toEqual({ consumerKey: 'key' });
	});

	it.each(['api_secret', 'access_token', 'access_token_secret'])(
		'name %s when only that one is missing',
		async (field) => {
			await expect(build({ ...all, [field]: null })).rejects.toMatchObject({
				pluginId: 'smugmug',
				authType: field,
			});
		},
	);

	it('are asked for together, so one read of the account answers all four', async () => {
		let waiting = 0;
		let together = 0;
		const get = async (value: string) => {
			together = Math.max(together, ++waiting);
			await new Promise((resolve) => setTimeout(resolve, 1));
			waiting--;
			return value;
		};
		// unknown: as above, only the four getters are needed.
		const ctx = {
			keys: {
				get_api_key: () => get('key'),
				get_api_secret: () => get('secret'),
				get_access_token: () => get('token'),
				get_access_token_secret: () => get('token-secret'),
			},
		} as unknown as SmugMugKeyBuilderContext;
		await smugmug().keyBuilder?.(ctx, 'endpoint');
		expect(together).toBe(4);
	});

	it('still take the JSON an earlier version asked for', async () => {
		expect(await build({ api_key: JSON.stringify(four) })).toEqual(four);
	});
});
