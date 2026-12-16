import { frameioEndpointsNested } from './endpoints/catalog';
import { frameioOperations } from './endpoints/manifest';
import { getFrameioOutputSchema } from './endpoints/openapi-schema';
import type { FrameioContext } from './index';
import reference from './reference-examples.json';

const examples: Record<string, unknown> = reference.examples;
const cases: Record<string, { status: number; name: string }[]> =
	reference.cases;
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const token = 'frameio-test-bearer';
const ctx = { key: token, options: {}, endpoints: {} } as FrameioContext;

type Operation = (
	ctx: FrameioContext,
	args: Record<string, unknown>,
) => Promise<unknown>;

function findEndpoint(id: string): Operation {
	let current: unknown = frameioEndpointsNested;
	for (const part of id.split('.'))
		current = (current as Record<string, unknown>)[part];
	if (typeof current !== 'function') throw new Error(`Missing operation ${id}`);
	return current as Operation;
}

it.each(
	frameioOperations.map((definition) => [definition.id, definition] as const),
)('sends the %s catalog operation', async (id, definition) => {
	const documented = cases[id] ?? [];
	for (const { name } of documented) {
		const result = getFrameioOutputSchema(id).safeParse(examples[name]);
		if (!result.success)
			throw new Error(
				`${name}: ${result.error.issues.map((issue) => issue.path.join('.')).join(', ')}`,
			);
	}
	const { status, name } = documented[0] ?? {
		status: definition.response === 'empty' ? 204 : 200,
		name: '',
	};
	const body =
		status === 204 ? null : JSON.stringify(name ? examples[name] : {});
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	const args = docs.apiExamples[id]?.args ?? {};
	await findEndpoint(id)(ctx, args);
	const [target, request] = sent.mock.calls[0] ?? [];
	const url = new URL(String(target));
	const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeURIComponent(String(args[name])),
	);
	expect(url.origin).toBe('https://api.frame.io');
	expect(url.pathname).toBe(path);
	expect(request?.method).toBe(definition.method);
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
	if (definition.request === 'json') {
		const bodyFields = Object.entries(
			definition.input.properties as Record<string, Record<string, unknown>>,
		).filter(
			([name, schema]) =>
				(schema['x-corsair-in'] ?? 'body') === 'body' && name in args,
		);
		expect(JSON.parse(String(request?.body))).toEqual(
			Object.fromEntries(bodyFields.map(([name]) => [name, args[name]])),
		);
	}
});
