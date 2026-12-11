import { getSigneasyOutputSchema } from './endpoints/openapi-schema';
import examples from './reference-examples.json';

// Examples supplied in the Signeasy v3 OpenAPI reference, with private links removed.
it.each(examples)('decodes documented $id success $status', ({ id, body }) => {
	const result = getSigneasyOutputSchema(id).safeParse(body);
	expect(
		result.error?.issues.map((issue) => issue.path.join('.')) ?? [],
	).toEqual([]);
});
