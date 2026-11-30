import { createCorsair } from 'corsair';
import { twentyfirst } from './index';

const key = 'test-key';
const { api } = createCorsair({
	encryptDataAtRest: false,
	plugins: [twentyfirst({ key })],
}).twentyfirst;

afterEach(() => jest.restoreAllMocks());

it('reads the account and sends the API key as a bearer token', async () => {
	const account = {
		user: { id: 'user-1', email: 'user@example.com' },
		team: null,
		plan: 'hobby',
		requestsRemaining: 12,
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(account));
	await expect(api.account.get({})).resolves.toEqual(account);
	const [url, init] = fetchMock.mock.calls[0] ?? [];
	expect(String(url)).toBe('https://21st.dev/api/v1/me');
	expect(new Headers(init?.headers).get('authorization')).toBe('Bearer ' + key);
});

it('searches a selected scope with the requested limit', async () => {
	const response = {
		query: 'date & time',
		scope: 'public',
		results: [
			{
				name: 'Date picker',
				slug: 'date-picker',
				description: null,
				registry: 'ui',
				install_ref: 'author/date-picker',
			},
		],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.components.search({ q: 'date & time', scope: 'public', limit: 5 }),
	).resolves.toEqual(response);
	const url = new URL(String(fetchMock.mock.calls[0]?.[0]));
	expect(url.pathname).toBe('/api/v1/components/search');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'date & time',
		scope: 'public',
		limit: '5',
	});
});

it('accepts an @-prefixed author and preserves additional runtime names', async () => {
	const response = {
		name: 'Date picker',
		slug: 'date-picker',
		registry: 'ui',
		install_ref: '@design#team/date-picker',
		runtime: 'nextjs',
		files: [
			{
				path: 'date-picker.tsx',
				type: 'registry:ui',
				content: 'export const datePicker = null;',
			},
		],
		dependencies: [],
		registry_dependencies: [],
	};
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(response));
	await expect(
		api.components.getInstallPackage({
			username: '@design#team',
			slug: 'date-picker',
		}),
	).resolves.toEqual(response);
	expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
		'https://21st.dev/api/v1/components/install/design%23team/date-picker',
	);
});

it.each(['..', '@..', '@'])(
	'rejects invalid username %s without sending the request',
	async (username) => {
		const fetchMock = jest.spyOn(globalThis, 'fetch');
		await expect(
			api.components.getInstallPackage({ username, slug: 'date-picker' }),
		).rejects.toThrow();
		expect(fetchMock).not.toHaveBeenCalled();
	},
);

it('rejects a success response without a component result list', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ query: 'calendar', scope: 'public' }),
		);
	await expect(
		api.components.search({ q: 'calendar', scope: 'public' }),
	).rejects.toThrow('unexpected response');
});
