import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mathpix, mathpixEndpointSchemas } from './index';

const plugin = mathpix({ appId: 'my-app', key: 'test-key' });
const api = createCorsair({ plugins: [plugin] }).mathpix.api;
const docs = require('./plugin-docs.yaml') as {
	overviewNote: string;
	connect: { fields: { region: { optional: boolean } } };
	// Documentation covers heterogeneous input types checked per operation.
	apiExamples: Record<string, { args: unknown }>;
};
type Operation = keyof typeof mathpixEndpointSchemas;
type Wire = {
	args: object;
	method: string;
	path: string;
	query: Record<string, string>;
	// Vendor samples differ for each endpoint and include files.
	fixture: unknown;
	body?: object;
	multipart?: boolean;
	risk: string;

	code?: number;
	accept?: string;
	content?: string;
	// Normalized output is checked against each operation-specific example.
	expect?: unknown;
	raw?: string;
};
const cases = require('./wire.json') as Record<Operation, Wire>;

// Both operations persist the signing secret. Exercise the SDK's account
// context and read it back from an isolated encrypted store.
async function invokeSigningKeyOperation(
	name: 'notifications.configure' | 'notifications.rotate',
	args: object,
) {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'mathpix');
		const { mathpix: account } = createCorsair({
			plugins: [plugin],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		if (name === 'notifications.rotate')
			await account.keys.set_webhook_signature('previous');
		const result =
			name === 'notifications.configure'
				? await account.api.notifications.configure(
						mathpixEndpointSchemas[name].input.parse(args),
					)
				: await account.api.notifications.rotate(
						mathpixEndpointSchemas[name].input.parse(args),
					);
		expect(await account.keys.get_webhook_signature()).toBe('whsec_REDACTED');
		return result;
	} finally {
		cleanup();
	}
}

// Keep the wire fixtures independent of the plugin route builder.
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function invoke(name: Operation, args: object): Promise<unknown> {
	const [group, action] = name.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	// The test dynamically selects an SDK group by its fixture name.
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	// Dynamic lookup may return a value other than a function.
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
it('exercises every operation and example', () => {
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(mathpixEndpointSchemas).sort(),
	);
	expect(Object.keys(cases).sort()).toEqual(
		Object.keys(docs.apiExamples).sort(),
	);
});

for (const [
	name,
	{
		multipart,
		args,
		fixture,
		raw,
		method,
		path,
		query,
		body,
		code = 200,
		accept = 'application/json',
		content,
		risk,
		expect: expected,
	},
] of Object.entries(cases)) {
	it(name + ' matches the vendor request and approval level', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			new Response(code === 204 ? null : (raw ?? JSON.stringify(fixture)), {
				status: code,
				headers: { 'Content-Type': accept },
			}),
		);
		expect(docs.apiExamples[name]?.args).toEqual(args);
		const result =
			name === 'notifications.configure' || name === 'notifications.rotate'
				? await invokeSigningKeyOperation(name, args)
				: await invoke(name as Operation, args);

		if (raw) {
			expect(result).toMatchObject({ byteLength: Buffer.byteLength(raw) });
		} else if (typeof result === 'object' && result && 'file' in result) {
			const output = result.file as { text: string };
			expect(JSON.parse(output.text)).toEqual(fixture);
		} else expect(result).toEqual(expected !== undefined ? expected : fixture);
		expect(plugin.endpointMeta?.[name as Operation]?.riskLevel).toBe(risk);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		const address = new URL(String(url));
		expect(address.origin + address.pathname).toBe(
			'https://api.mathpix.com/' + path,
		);
		expect(Array.from(address.searchParams.entries())).toEqual(
			Object.entries(query).flatMap(([k, v]) =>
				(Array.isArray(v) ? v : [v]).map((x) => [
					k,
					typeof x === 'boolean' ? (x ? 'True' : 'False') : String(x),
				]),
			),
		);
		expect(init?.method).toBe(method);
		expect(init?.redirect).toBe('error');
		const headers = new Headers(init?.headers);
		expect(headers.get('Accept')).toBe(accept);
		expect(headers.get('Content-Type')).toBe(
			content ?? (body === undefined || multipart ? null : 'application/json'),
		);

		expect(headers.get('app_key')).toBe('test-key');
		expect(headers.get('app_id')).toBe(
			path.startsWith('files/') ||
				['v3/app-tokens', 'v3/ocr-results', 'v3/pdf-results'].includes(path)
				? null
				: 'my-app',
		);

		if (multipart) {
			const form = init?.body as FormData;
			const file = form.get('file') as File;
			expect(file.name).toEqual(Reflect.get(args, 'file').filename);
			expect(file.type).toEqual(Reflect.get(args, 'file').contentType);
			expect(Buffer.from(await file.arrayBuffer()).toString('base64')).toEqual(
				Reflect.get(args, 'file').base64,
			);
			expect(JSON.parse(String(form.get('options_json')))).toEqual(body);
		} else
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				body,
			);
	});
}
it('documents Cloud region selection and self-hosted callback support', () => {
	expect(docs.connect.fields.region).toMatchObject({ optional: true });
	expect(docs.overviewNote).toContain('self-hosted SDK');
	expect(docs.overviewNote).toContain('Corsair Cloud cannot receive');
});
it('warns about bulk billing and identifies the status check for each download', () => {
	const meta = plugin.endpointMeta;
	expect(meta?.['batches.submit']?.description).toMatch(/5 MB.*each image/i);
	expect(meta?.['jobs.submit']?.description).toMatch(/200,000.*each document/i);
	for (const group of ['documents', 'files', 'conversions'] as const)
		expect(meta?.[`${group}.download`]?.description).toContain(group + '.get');
});
