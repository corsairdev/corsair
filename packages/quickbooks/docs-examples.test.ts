import { requestSchema } from './endpoints/schema-mode';
import { quickbooksEndpointSchemas } from './index';

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	apiExamples?: Record<string, { call: string }>;
};

// changeDataCapture.changes takes a date from the last 30 days, so its example is read as of the day it names.
const EXAMPLES_DAY = Date.parse('2026-11-19T00:00:00Z');

describe('plugin-docs.yaml API examples', () => {
	beforeEach(() => {
		jest.spyOn(Date, 'now').mockReturnValue(EXAMPLES_DAY);
	});
	afterEach(() => jest.restoreAllMocks());

	it('gives every operation an example', () => {
		expect(Object.keys(docs.apiExamples ?? {}).sort()).toEqual(
			Object.keys(quickbooksEndpointSchemas).sort(),
		);
	});

	it.each(
		Object.entries(docs.apiExamples ?? {}).filter(
			// Batch items are checked by envelope at runtime; its example is covered in samples.test.ts.
			([id]) => id !== 'batch.execute',
		),
	)('%s example passes the input check the operation runs', (id, entry) => {
		const schemas = quickbooksEndpointSchemas[id];
		expect(schemas).toBeDefined();
		// unknown because the parsed example JSON is untrusted until the operation's input schema checks it.
		const args: unknown = JSON.parse(entry.call);
		const result = requestSchema(schemas!.input).safeParse(args);
		expect(result.error?.issues ?? []).toEqual([]);
	});
});
