import { createCorsair } from 'corsair/core';
import { workdayadaptiveplanningEndpointsNested } from './endpoints/catalog';
import { methods } from './endpoints/methods';
import type { WorkdayAdaptivePlanningContext } from './index';
import { workdayadaptiveplanning } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const mockToken = 'mock-planning-token';
const context = {
	key: JSON.stringify({ token: mockToken }),
	options: {},
} as WorkdayAdaptivePlanningContext;

function endpointFor(id: string) {
	let endpoint: unknown = workdayadaptiveplanningEndpointsNested;
	for (const part of id.split('.'))
		endpoint = (endpoint as Record<string, unknown>)[part];
	return endpoint as (
		ctx: WorkdayAdaptivePlanningContext,
		input: unknown,
	) => Promise<unknown>;
}

describe('Workday Adaptive Planning XML requests', () => {
	afterEach(() => jest.restoreAllMocks());

	it.each(Object.entries(methods))(
		'%s dispatches %s as an XML method',
		async (id, method) => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					new Response(
						'<response success="true"><output><result id="12"/></output></response>',
					),
				);
			await expect(
				endpointFor(id)(context, docs.apiExamples[id]?.args ?? {}),
			).resolves.toEqual({
				success: true,
				status: 200,
				output: { result: { '@id': '12' } },
			});
			const [url, init] = fetchMock.mock.calls[0] ?? [];
			expect(String(url)).toBe('https://api.adaptiveplanning.com/api/v40');
			expect(init?.method).toBe('POST');
			expect(init?.redirect).toBe('manual');
			expect(init?.body).toEqual(
				expect.stringContaining(
					`<call method="${method}" callerName="Corsair">`,
				),
			);
			expect(init?.body).toEqual(
				expect.stringContaining(`<credentials token="${mockToken}"/>`),
			);
		},
	);

	it('encodes a legacy login, instance code, and model value as XML attributes', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('<response success="true"/>'));
		const c = createCorsair({
			plugins: [
				workdayadaptiveplanning({
					login: 'mock-user',
					password: 'mock<&"secret',
					instanceCode: 'Planning&Demo',
				}),
			],
		});
		await c.workdayadaptiveplanning.api.dimensions.create({
			name: 'Sales <Operations>',
		});
		const body = fetchMock.mock.calls[0]?.[1]?.body;
		expect(body).toEqual(
			expect.stringContaining(
				'<credentials login="mock-user" password="mock&lt;&amp;&quot;secret" instanceCode="Planning&amp;Demo"/>',
			),
		);
		expect(body).toEqual(
			expect.stringContaining('<dimension name="Sales &lt;Operations&gt;"/>'),
		);
	});

	it.each(['', ' ', '-'])(
		'preserves the provider reason for punctuation-only name %j',
		async (name) => {
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					new Response(
						'<response success="false"><messages><message key="invalid-name">Expected a nonempty name.</message></messages></response>',
					),
				);
			const c = createCorsair({
				plugins: [workdayadaptiveplanning({ key: mockToken })],
			});
			await expect(
				c.workdayadaptiveplanning.api.dimensions.create({ name }),
			).rejects.toThrow(
				'Workday Adaptive Planning 200: invalid-name: Expected a nonempty name.',
			);
			expect(fetchMock.mock.calls[0]?.[1]?.body).toEqual(
				expect.stringContaining(`<dimension name="${name}"/>`),
			);
		},
	);

	it('checks streamed status and preserves CSV inside CDATA', async () => {
		const csv = 'Account,Jan\nSales,30\n';
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(
					`<response><output><![CDATA[${csv}]]></output><status success="true" rowCountSent="1"/></response>`,
				),
			);
		const c = createCorsair({
			plugins: [workdayadaptiveplanning({ key: mockToken })],
		});
		await expect(
			c.workdayadaptiveplanning.api.data.export({
				versionName: 'Annual Budget',
				stream: true,
				accounts: [{ code: 'A100', includeDescendants: false }],
			}),
		).resolves.toEqual({
			success: true,
			status: 200,
			output: csv,
			rowCountSent: 1,
		});
		const body = fetchMock.mock.calls[0]?.[1]?.body;
		expect(body).toEqual(expect.stringContaining('stream="true"'));
		expect(body).toEqual(
			expect.stringContaining(
				'<accounts><account code="A100" includeDescendants="false"/></accounts>',
			),
		);
	});

	it('returns confirmed write success on an unfamiliar response and masks secrets', async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(`<out token="${mockToken}" secret="opaque-secret"/>`, {
				status: 202,
			}),
		);
		const c = createCorsair({
			plugins: [workdayadaptiveplanning({ key: mockToken })],
		});
		await expect(
			c.workdayadaptiveplanning.api.dimensions.create({ name: 'Region' }),
		).resolves.toEqual({
			success: true,
			status: 202,
			output: '<out token="[REDACTED]" secret="[REDACTED]"/>',
		});
	});
});
