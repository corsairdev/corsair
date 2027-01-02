import { gmicloud } from './index';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
	AuthMissingError: class AuthMissingError extends Error {},
}));

const fetchMock = jest.fn<Promise<Response>, [string, RequestInit]>();

beforeAll(() => {
	// unknown: the jest mock lacks fetch's static members, so it needs a two-step cast.
	global.fetch = fetchMock as unknown as typeof fetch;
});

it('sandboxes.create sends the isolation, access and product options', async () => {
	fetchMock.mockResolvedValue(
		new Response(
			JSON.stringify({
				request_id: 'r',
				data: {
					id: 's',
					sandbox_key: 'i1',
					domain: 'd',
					template_id: 'tpl-python',
					sandbox_access_token: 'x',
				},
			}),
			{ headers: { 'Content-Type': 'application/json' } },
		),
	);
	const options = {
		template_id: 'tpl-python',
		product: 'gmi.sandbox.large',
		secure: true,
		auto_pause: true,
		egress_control: true,
		egress: {
			allowed_hostnames: ['*.example.com'],
			allowed_cidrs: ['203.0.113.0/24'],
		},
		default_user: { username: 'root', uid: 0 },
	};
	// unknown: the test calls one endpoint with a stub context.
	const create = gmicloud().endpoints!.sandboxes.create as unknown as (
		ctx: unknown,
		input: unknown,
	) => Promise<unknown>;
	const table = { upsertByEntityId: jest.fn(), findByEntityId: jest.fn() };

	await create(
		{ key: 'gmi-test-key', options: {}, db: { sandboxes: table } },
		options,
	);

	const init = fetchMock.mock.calls[0]![1];
	expect(JSON.parse(String(init.body))).toEqual(options);
});
