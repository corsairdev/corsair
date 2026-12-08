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

	it('sends field option spellings from the v3 write examples', async () => {
		const ctx = { key: 'fixture' };
		const fields = [
			{ title: 'Email', type: 'Email', options: { validation: true } },
			{
				title: 'Currency',
				type: 'Currency',
				options: { locale: 'en-US', code: 'USD' },
			},
		];
		const table = NocoDBOperationTestCases.find(
			(entry) => entry.key === 'tableCreate',
		);
		if (!table) throw new Error('Missing table-create fixture');
		reply(table.output);
		const body = { title: 'Table', fields };
		await executeNocoDBOperation(ctx, 'tableCreate', {
			path: { baseId: 'base' },
			body,
		});
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual(body);
		reply({});
		const number = {
			title: 'Number',
			type: 'Number',
			options: { precision: '4' },
		};
		await executeNocoDBOperation(ctx, 'fieldCreate', {
			path: { baseId: 'base', tableId: 'table' },
			body: number,
		});
		expect(JSON.parse(calls[1]?.body ?? '{}')).toEqual(number);
	});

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
