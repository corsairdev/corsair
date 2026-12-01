import { NocoDBOperationDefinitions } from './endpoints/operations';
import { NocoDBOperationTestCases } from './test-fixtures';

describe('NocoDB OpenAPI schemas', () => {
	test.each(NocoDBOperationTestCases)(
		'$key accepts its documented request and response shapes and rejects extra input',
		({ key, input, output }) => {
			const definition = NocoDBOperationDefinitions[key];

			expect(definition.inputSchema.safeParse(input).success).toBe(true);
			expect(definition.outputSchema.safeParse(output).success).toBe(true);
			expect(
				definition.inputSchema.safeParse({
					...input,
					undocumented: 'reject-me',
				}).success,
			).toBe(false);
			expect(
				definition.outputSchema.safeParse(Symbol('not-json')).success,
			).toBe(false);
		},
	);

	it('accepts user-defined NocoDB record field names and JSON values', () => {
		const schema = NocoDBOperationDefinitions.dbDataTableRowCreate.inputSchema;
		const result = schema.safeParse({
			path: { baseId: 'pbase', tableId: 'mtable' },
			body: {
				fields: { 'Customer Name': 'Ada', 'Source Value': { imported: true } },
			},
		});

		expect(result.success).toBe(true);
	});

	it('validates required upsert match fields while allowing dynamic field values', () => {
		const schema = NocoDBOperationDefinitions.dbDataTableRowUpsert.inputSchema;

		expect(
			schema.safeParse({
				path: { baseId: 'pbase', tableId: 'mtable' },
				body: {
					fieldsToMergeOn: ['Email'],
					records: { fields: { Email: 'user@sample.invalid', Age: 31 } },
				},
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({
				path: { baseId: 'pbase', tableId: 'mtable' },
				body: { fieldsToMergeOn: [], records: { fields: {} } },
			}).success,
		).toBe(false);
	});

	it('enforces the documented non-empty Table update body', () => {
		const schema = NocoDBOperationDefinitions.tableUpdate.inputSchema;

		expect(
			schema.safeParse({
				path: { baseId: 'pbase', tableId: 'mtable' },
				body: { title: 'Updated title' },
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({
				path: { baseId: 'pbase', tableId: 'mtable' },
				body: {},
			}).success,
		).toBe(false);
	});

	it('requires all v3 attachment upload fields and rejects undocumented fields', () => {
		const schema =
			NocoDBOperationDefinitions.dbDataTableRowAttachmentUpload.inputSchema;
		const path = {
			baseId: 'pbase',
			tableId: 'mtable',
			recordId: '1',
			fieldId: 'cattachment',
		};

		expect(
			schema.safeParse({
				path,
				body: {
					contentType: 'image/png',
					file: 'dGVzdA==',
					filename: 'photo.png',
				},
			}).success,
		).toBe(true);
		expect(
			schema.safeParse({
				path,
				body: {
					contentType: 'image/png',
					file: 'not-base64?',
					filename: 'photo.png',
				},
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				path,
				body: { contentType: 'image/png', file: 'dGVzdA==' },
			}).success,
		).toBe(false);
		expect(
			schema.safeParse({
				path,
				body: {
					contentType: 'image/png',
					file: 'dGVzdA==',
					filename: 'photo.png',
					path: '/private/file',
				},
			}).success,
		).toBe(false);
	});
});
