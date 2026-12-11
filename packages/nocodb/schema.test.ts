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
		expect(
			NocoDBOperationDefinitions.dbDataTableRowCreate.inputSchema.safeParse({
				path: { baseId: 'pbase', tableId: 'mtable' },
				body: { fields: { invalid: new Date() } },
			}).success,
		).toBe(false);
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
		for (const body of [
			{ filename: 'x.png', file: 'Zg==' },
			{ filename: 'x.png', contentType: 'image/png' },
		]) {
			expect(schema.safeParse({ path, body }).success).toBe(false);
		}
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

it('validates field creation options, required names, and unique defaults', () => {
	const field = {
		title: 'Notes',
		type: 'LongText',
		options: { rich_text: true },
	};
	const create = NocoDBOperationDefinitions.fieldCreate.inputSchema;
	const path = { baseId: 'base', tableId: 'table' };
	expect(create.safeParse({ path, body: field }).success).toBe(true);
	expect(create.safeParse({ path, body: { type: 'LongText' } }).success).toBe(
		false,
	);
	expect(create.safeParse({ path, body: { title: 'Notes' } }).success).toBe(
		false,
	);
	const invalid = {
		title: 'Title',
		type: 'SingleLineText',
		unique: true,
		default_value: 'untitled',
	};
	expect(create.safeParse({ path, body: invalid }).success).toBe(false);
	const table = NocoDBOperationDefinitions.tableCreate.inputSchema;
	for (const partial of [{}, { title: 'Notes' }, { type: 'LongText' }]) {
		expect(
			table.safeParse({
				path: { baseId: 'base' },
				body: { title: 'Table', fields: [partial] },
			}).success,
		).toBe(false);
	}
	expect(NocoDBOperationDefinitions.workspaceMembersInvite.riskLevel).toBe(
		'destructive',
	);
	expect(NocoDBOperationDefinitions.baseMembersInvite.riskLevel).toBe(
		'destructive',
	);
	expect(
		table.safeParse({
			path: { baseId: 'base' },
			body: { title: 'Table', fields: [field] },
		}).success,
	).toBe(true);
	expect(
		table.safeParse({
			path: { baseId: 'base' },
			body: { title: 'Table', fields: [invalid] },
		}).success,
	).toBe(false);
});
