import { microsoftfabricOperations } from './endpoints/manifest';
import {
	getMicrosoftFabricInputSchema,
	getMicrosoftFabricOutputSchema,
} from './endpoints/openapi-schema';

/** Routes that answer with a file: their sample shows the text, not JSON. */
const FILE_ROUTES = new Set(
	microsoftfabricOperations
		.filter((operation) => operation.response === 'file')
		.map((operation) => operation.id),
);

// Microsoft's own request/response examples (the `x-ms-examples` files of
// github.com/microsoft/fabric-rest-api-specs), mapped to this plugin's inputs by
// emit.py: every documented request must pass the input schema and every
// documented 2xx body the output schema (Y13).
const fixtures = require('./__fixtures__/spec-examples.json') as Record<
	string,
	{
		title: string;
		// `unknown` because example args and bodies are free-form JSON from the spec.
		args: Record<string, unknown>;
		status: number | null;
		body: unknown;
	}[]
>;

type Failure = { id: string; title: string; where: string; issues: string[] };

function issues(error: {
	issues: { path: PropertyKey[]; message: string }[];
}): string[] {
	return error.issues
		.slice(0, 3)
		.map((issue) => `${issue.path.map(String).join('.')}: ${issue.message}`);
}

describe("Fabric's documented examples", () => {
	const rows = Object.entries(fixtures).flatMap(([id, list]) =>
		list.map((row) => ({ id, ...row })),
	);

	it('covers the documented examples', () => {
		expect(rows.length).toBeGreaterThan(1000);
	});

	it('accepts every documented request', () => {
		const failures: Failure[] = [];
		for (const row of rows) {
			const parsed = getMicrosoftFabricInputSchema(row.id).safeParse(row.args);
			if (!parsed.success) {
				failures.push({
					id: row.id,
					title: row.title,
					where: 'input',
					issues: issues(parsed.error),
				});
			}
		}
		expect(failures).toEqual([]);
	});

	it('parses every documented 2xx body', () => {
		const failures: Failure[] = [];
		for (const row of rows) {
			if (
				row.body === null ||
				row.body === undefined ||
				FILE_ROUTES.has(row.id)
			) {
				continue;
			}
			const parsed = getMicrosoftFabricOutputSchema(row.id).safeParse(row.body);
			if (!parsed.success) {
				failures.push({
					id: row.id,
					title: row.title,
					where: 'output',
					issues: issues(parsed.error),
				});
			}
		}
		expect(failures).toEqual([]);
	});
});
