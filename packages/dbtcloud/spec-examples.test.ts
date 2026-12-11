import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dbtcloudOperations } from './endpoints/manifest';
import { getDbtcloudOutputSchema } from './endpoints/openapi-schema';

// Every 2xx response example the dbt Cloud specs document (v2 and v3, from
// dbt-labs/dbt-cloud-openapi-spec), keyed `METHOD path` as in the specs and
// copied by the generator's prepare step, never from the manifest (Y13).
type Example = { status: number; media: string; body: unknown };
const examples = JSON.parse(
	readFileSync(
		join(__dirname, '__fixtures__', 'spec-response-examples.json'),
		'utf8',
	),
) as Record<string, Example[]>;

const byRoute = new Map(
	dbtcloudOperations.map((operation) => [
		`${operation.method} ${operation.path}`,
		operation.id,
	]),
);

describe('documented response examples', () => {
	const entries = Object.entries(examples).flatMap(([route, list]) =>
		list.map((example) => ({ route, id: byRoute.get(route), ...example })),
	);

	it('covers every route the specs give an example for', () => {
		expect(Object.keys(examples)).toHaveLength(3);
		expect(entries).toHaveLength(3);
		expect(entries.filter((entry) => entry.id === undefined)).toEqual([]);
		expect(entries.map((entry) => entry.id).sort()).toEqual([
			'environmentVariables.listForEnvironments',
			'environmentVariables.listForJob',
			'environmentVariables.listForUser',
		]);
	});

	it('parses every documented 2xx example with the output schema', () => {
		const failed = entries
			.map(({ id, route, status, body }) => {
				const result = getDbtcloudOutputSchema(String(id)).safeParse(body);
				return result.success
					? null
					: `${route} (${status}): ${result.error.issues
							.slice(0, 2)
							.map((issue) => `${issue.path.join('.')} ${issue.message}`)
							.join('; ')}`;
			})
			.filter((line): line is string => line !== null);
		expect(failed).toEqual([]);
	});

	it('keeps the masked secret values dbt Cloud returns for DBT_ENV_SECRET variables', () => {
		const [example] =
			examples[
				'GET /api/v3/accounts/{account_id}/projects/{project_id}/environment-variables/environment/'
			] ?? [];
		const parsed = getDbtcloudOutputSchema(
			'environmentVariables.listForEnvironments',
		).parse(example?.body) as {
			data?: { variables?: Record<string, Record<string, { value?: string }>> };
		};
		expect(parsed.data?.variables?.DBT_ENV_SECRET_1?.production?.value).toBe(
			'**********',
		);
	});
});
