import { createCorsair } from 'corsair';
import { twentyfirst } from './index';

const plugin = twentyfirst({ key: 'test-key', permissions: { mode: 'open' } });
const { api } = createCorsair({
	plugins: [plugin],
	encryptDataAtRest: false,
}).twentyfirst;
afterEach(() => jest.restoreAllMocks());

it('registers all 32 operations from the published API', () => {
	expect(Object.keys(plugin.endpointSchemas ?? {})).toHaveLength(32);
	expect(plugin.endpointMeta?.['components.publish']?.riskLevel).toBe(
		'destructive',
	);
	expect(plugin.endpointMeta?.['drafts.delete']?.riskLevel).toBe('destructive');
	expect(plugin.endpointMeta?.['libraries.list']?.riskLevel).toBe('read');
});

it('sends component files as binary multipart parts and metadata as JSON', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ success: true, component_id: 1 }));
	const metadata = {
		name: 'Example',
		description: 'Example',
		runtime: 'react' as const,
		registry: 'ui' as const,
		demos: [],
	};
	await expect(
		api.components.publish({
			body: { metadata, files: [{ filename: 'example.tsx', base64: 'YQ==' }] },
		}),
	).resolves.toMatchObject({ success: true, component_id: 1 });
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	expect(url).toBe('https://21st.dev/api/v1/components/publish');
	expect(options?.method).toBe('POST');
	expect(options?.body).toBeInstanceOf(FormData);
	const form = options?.body as FormData;
	expect(JSON.parse(String(form.get('metadata')))).toEqual(metadata);
	const file = form.get('files') as File;
	expect(file.name).toBe('example.tsx');
	await expect(file.text()).resolves.toBe('a');
});

it('uses the numeric template ID and preserves a zero price', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ id: 25, updated: true }));
	await expect(
		api.templates.update({ id: 25, body: { price: 0 } }),
	).resolves.toEqual({ id: 25, updated: true });
	expect(fetchMock.mock.calls[0]?.[0]).toBe(
		'https://21st.dev/api/v1/templates/25',
	);
	expect(fetchMock.mock.calls[0]?.[1]?.body).toBe('{"price":0}');
});
