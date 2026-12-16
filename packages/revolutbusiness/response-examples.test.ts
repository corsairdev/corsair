import { getRevolutBusinessOutputSchema } from './endpoints/openapi-schema';

const examples: Array<
	[operation: string, status: string, name: string, sample: unknown]
> = require('./response-examples.json');

it.each(examples)(
	'%s parses the OpenAPI %s response example %s',
	(operation, _status, _name, sample) => {
		expect(
			getRevolutBusinessOutputSchema(operation).safeParse(sample),
		).toMatchObject({ success: true });
	},
);
