import { executeNocoDBOperation } from './endpoints/operation';
import { NocoDBOperationDefinitions } from './endpoints/operations';
import type {
	NocoDBOperationInput,
	NocoDBOperationOutput,
} from './endpoints/types';
import { NocoDBOperationTestCases } from './test-fixtures';

type CapturedRequest = {
	url: string;
	method: string;
	headers: Record<string, string>;
	body: string | undefined;
};

let calls: CapturedRequest[] = [];

function reply(body: NocoDBOperationOutput): void {
	const noContent = body === undefined;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (resource, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(resource),
			method: init?.method ?? 'GET',
			headers,
			body: typeof init?.body === 'string' ? init.body : undefined,
		});
		return new Response(noContent ? null : JSON.stringify(body), {
			status: noContent ? 204 : 200,
			headers: noContent ? {} : { 'content-type': 'application/json' },
		});
	});
}

function expectedPath(
	key: keyof typeof NocoDBOperationDefinitions,
	input: NocoDBOperationInput,
): string {
	return NocoDBOperationDefinitions[key].path.replace(
		/\{([^}]+)\}/g,
		(_match, name: string) => {
			const value = Object.getOwnPropertyDescriptor(input.path, name)?.value;
			return typeof value === 'string' ? encodeURIComponent(value) : '';
		},
	);
}

function expectedQueryValue(value: string | number | boolean | object): string {
	if (
		typeof value === 'string' ||
		typeof value === 'number' ||
		typeof value === 'boolean'
	) {
		return String(value);
	}
	if (
		Array.isArray(value) &&
		value.every((item) => item === null || typeof item !== 'object')
	) {
		return value.map((item) => String(item)).join(',');
	}
	return JSON.stringify(value);
}

beforeEach(() => {
	calls = [];
	jest.restoreAllMocks();
});

describe('NocoDB operation registry', () => {
	test.each(NocoDBOperationTestCases)(
		'$key sends the documented method, path, query and body and validates the response',
		async ({ key, input, output }) => {
			reply(output);

			const result = await executeNocoDBOperation(
				{ key: 'nc_pat_test' },
				key,
				input,
			);

			expect(result).toEqual(output);
			expect(calls).toHaveLength(1);
			expect(calls[0]?.method).toBe(NocoDBOperationDefinitions[key].method);
			expect(new URL(calls[0]?.url ?? 'https://app.nocodb.com').pathname).toBe(
				expectedPath(key, input),
			);
			expect(calls[0]?.headers['xc-token']).toBe('nc_pat_test');
			if (input.query) {
				const url = new URL(calls[0]?.url ?? 'https://app.nocodb.com');
				for (const [name, value] of Object.entries(input.query)) {
					const queryName =
						key === 'workspaceRead' && name === 'include' ? 'include[]' : name;
					expect(url.searchParams.get(queryName)).toBe(
						expectedQueryValue(value),
					);
				}
			}
			if (input.body !== undefined) {
				expect(calls[0]?.body).toBe(JSON.stringify(input.body));
			} else {
				expect(calls[0]?.body).toBeUndefined();
			}
		},
	);

	test.each(NocoDBOperationTestCases)(
		'$key rejects undocumented top-level input before network I/O',
		async ({ key, input }) => {
			reply({ ok: true });
			const invalidInput = { ...input, undocumented: 'reject-me' };

			await expect(
				executeNocoDBOperation({ key: 'nc_pat_test' }, key, invalidInput),
			).rejects.toThrow();
			expect(globalThis.fetch).not.toHaveBeenCalled();
		},
	);

	it.each(['tableCreate', 'fieldCreate', 'fieldUpdate'] as const)(
		'%s validates numeric options and sends canonical field options',
		async (key) => {
			const fixture = NocoDBOperationTestCases.find(
				(entry) => entry.key === key,
			);
			if (!fixture) throw new Error(`Missing fixture for ${key}`);
			reply(fixture.output);
			const { path } = fixture.input;
			function send(type: string, options: object) {
				const field = { title: 'Example', type, options };
				const body =
					key === 'tableCreate' ? { title: 'Table', fields: [field] } : field;
				return executeNocoDBOperation({ key: 'fixture' }, key, { path, body });
			}
			for (const precision of [4, '4']) {
				await expect(send('Number', { precision })).rejects.toThrow();
			}
			await expect(send('Decimal', { precision: '4' })).rejects.toThrow();
			expect(globalThis.fetch).not.toHaveBeenCalled();

			const cases: [string, object, object][] = [
				[
					'Number',
					{ separator: 'locale', locale_string: true },
					{ separator: 'locale', locale_string: true },
				],
				['Decimal', { precision: 4 }, { precision: 4 }],
				[
					'Currency',
					{ locale: 'de-DE', code: 'EUR' },
					{ currency_locale: 'de-DE', currency_code: 'EUR' },
				],
				[
					'Currency',
					{ code: 'USD', currency_code: 'EUR' },
					{ currency_code: 'EUR' },
				],
				['Email', { validation: true }, { validate: true }],
				['URL', { validation: false }, { validate: false }],
				[
					'PhoneNumber',
					{ validation: true, validate: false },
					{ validate: false },
				],
				['SingleLineText', { code: 'custom' }, { code: 'custom' }],
			];
			for (const [type, options, expected] of cases) {
				await send(type, options);
				const wire = JSON.parse(calls[calls.length - 1]?.body ?? '{}');
				const field = { title: 'Example', type, options: expected };
				expect(wire).toEqual(
					key === 'tableCreate' ? { title: 'Table', fields: [field] } : field,
				);
			}
		},
	);

	it.each(['tableCreate', 'fieldCreate', 'fieldUpdate'] as const)(
		'%s sends NocoDB 2026.05.3 option names in legacy mode',
		async (key) => {
			const fixture = NocoDBOperationTestCases.find(
				(entry) => entry.key === key,
			);
			if (!fixture) throw new Error(`Missing fixture for ${key}`);
			reply(fixture.output);
			const cases: [string, object, object][] = [
				[
					'Currency',
					{ currency_locale: 'de-DE', currency_code: 'EUR' },
					{ locale: 'de-DE', code: 'EUR' },
				],
				['Email', { validate: false }, { validation: false }],
				['URL', { validation: true }, { validation: true }],
				[
					'PhoneNumber',
					{ validate: false, validation: true },
					{ validation: false },
				],
			];
			for (const [type, options, expected] of cases) {
				const field = { title: type, type, options };
				const body =
					key === 'tableCreate' ? { title: 'Table', fields: [field] } : field;
				await executeNocoDBOperation(
					{ key: 'fixture', options: { fieldOptionNames: 'legacy' } },
					key,
					{
						path: fixture.input.path,
						body,
					},
				);
				const wire = JSON.parse(calls[calls.length - 1]?.body ?? '{}');
				expect(key === 'tableCreate' ? wire.fields[0] : wire).toEqual({
					...field,
					options: expected,
				});
			}
		},
	);

	it.each(['.', '..'])(
		'rejects reserved segment %s before fetching',
		async (baseId) => {
			reply({});
			await expect(
				executeNocoDBOperation({ key: 'fixture' }, 'baseRead', {
					path: { baseId },
				}),
			).rejects.toThrow('Invalid NocoDB path parameter');
			expect(globalThis.fetch).not.toHaveBeenCalled();
		},
	);

	it('accepts a self-hosted base and sends Bearer credentials for attachment upload', async () => {
		const upload = NocoDBOperationTestCases.find(
			(testCase) => testCase.key === 'dbDataTableRowAttachmentUpload',
		);
		if (!upload) throw new Error('Attachment upload fixture is missing');
		reply(upload.output);

		await executeNocoDBOperation(
			{
				key: 'nc_pat_test',
				options: {
					baseUrl: 'http://localhost:8080',
					authHeader: 'bearer',
				},
			},
			upload.key,
			upload.input,
		);

		expect(calls[0]?.url.startsWith('http://localhost:8080/api/v3/data/')).toBe(
			true,
		);
		expect(calls[0]?.headers.authorization).toBe('Bearer nc_pat_test');
		expect(calls[0]?.headers['xc-token']).toBeUndefined();
		expect(calls[0]?.body).toContain('"contentType"');
		expect(calls[0]?.body).toContain('"filename"');
	});

	it('does not expose row values through console logging', async () => {
		const fixture = NocoDBOperationTestCases.find(
			(testCase) => testCase.key === 'dbDataTableRowCreate',
		);
		if (!fixture) throw new Error('Record create fixture is missing');
		const log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
		const info = jest
			.spyOn(console, 'info')
			.mockImplementation(() => undefined);
		reply(fixture.output);

		await executeNocoDBOperation(
			{ key: 'nc_pat_test' },
			fixture.key,
			fixture.input,
		);

		expect(log).not.toHaveBeenCalled();
		expect(info).not.toHaveBeenCalled();
	});
});
