import { createCorsair } from 'corsair';
import { databuddy } from './index';

const plugin = databuddy({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).databuddy;
afterEach(() => jest.restoreAllMocks());

it('keeps POST-based reads separate from writes and destructive operations', () => {
	expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(105);
	expect(plugin.endpointMeta?.['flags.list']?.riskLevel).toBe('read');
	expect(plugin.endpointMeta?.['flags.create']?.riskLevel).toBe('write');
	expect(plugin.endpointMeta?.['flags.delete']?.riskLevel).toBe('destructive');
	expect(plugin.endpointMeta?.['statusPage.createIncident']?.riskLevel).toBe(
		'destructive',
	);
});

it('reads the managed website list with the organization filter', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json([]));
	await expect(
		api.websites.listManaged({ body: { organizationId: 'example' } }),
	).resolves.toEqual([]);
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://api.databuddy.cc/websites/list');
	expect(options?.method).toBe('POST');
	expect(options?.body).toBe('{"organizationId":"example"}');
	expect(new Headers(options?.headers).get('x-api-key')).toBe('test-key');
});

it('validates feature flag inputs before sending writes', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		api.flags.create({
			body: {
				key: 'new_flag',
				type: 'boolean',
				status: 'active',
				defaultValue: false,
				rolloutPercentage: 101,
			},
		}),
	).rejects.toThrow();
	expect(fetchMock).not.toHaveBeenCalled();
});
