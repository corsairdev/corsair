import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { sellfyEndpointOutputSchemas as outputs } from './endpoints';

// Success examples from https://api.sellfy.com/openapi.json
// Credential values are replaced. Keep multiple examples for the same operation.
// The operation selects the schema that narrows each JSON example.
const examples: { op: keyof typeof outputs; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it('covers the published response examples', () =>
	expect(examples).toHaveLength(1));
it.each(examples)('parses $op response %#', ({ op, body }) => {
	const result = outputs[op].safeParse(body);
	if (!result.success)
		throw new Error(
			result.error.issues
				.map((issue) => issue.path.join('.') + ' ' + issue.code)
				.join(', '),
		);
	expect(result.success).toBe(true);
});

it('preserves safe extensions while removing sensitive fields at every depth', () => {
	expect(
		outputs['ping.ping'].parse({
			message: 'pong',
			license_key: 'omit',
			extra: {
				color: 'green',
				email: 'omit',
				records: [
					{ id: 1, access_token: 'omit', nested: { label: 'ok', headers: {} } },
				],
			},
		}),
	).toEqual({
		message: 'pong',
		extra: { color: 'green', records: [{ id: 1, nested: { label: 'ok' } }] },
	});
});
