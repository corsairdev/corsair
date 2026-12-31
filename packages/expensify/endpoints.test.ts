import { expensifyEndpointsNested } from './endpoints/catalog';
import { expensifyOperations } from './endpoints/manifest';
import type { ExpensifyContext } from './index';

const url =
	'https://integrations.expensify.com/Integration-Server/ExpensifyIntegrations';
const credential = {
	partnerUserID: 'fixture-partner',
	partnerUserSecret: 'fixture-secret',
};
const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = (key = JSON.stringify(credential)) => ({ key }) as ExpensifyContext;

function answer(
	body: string | Record<string, unknown>,
	status = 200,
	type = 'application/json',
) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(typeof body === 'string' ? body : JSON.stringify(body), {
			status,
			headers: { 'content-type': type },
		}),
	);
}
function form(spy: jest.SpyInstance, index = 0) {
	return spy.mock.calls[index]?.[1]?.body as URLSearchParams;
}
function job(spy: jest.SpyInstance, index = 0) {
	return JSON.parse(
		form(spy, index).get('requestJobDescription') ?? '{}',
	) as Record<string, unknown>;
}
function operation(id: string) {
	const [group, name] = id.split('.');
	// A dynamic operation ID selects an endpoint with its own input shape.
	const endpoints = expensifyEndpointsNested as unknown as Record<
		string,
		Record<
			string,
			(
				ctx: ExpensifyContext,
				input: Record<string, unknown>,
			) => Promise<unknown>
		>
	>;
	const run = group && name ? endpoints[group]?.[name] : undefined;
	if (!run) throw new Error('Missing documented job');
	return run;
}

afterEach(() => jest.restoreAllMocks());

it.each(expensifyOperations.map(({ id }) => id))(
	'%s calls the Integration Server using a credentialed form',
	async (id) => {
		const mock = answer({ responseCode: 200 });
		const args = docs.apiExamples[id]?.args ?? {};
		await operation(id)(ctx(), args);
		expect(mock.mock.calls[0]?.[0]).toBe(url);
		expect(mock.mock.calls[0]?.[1]?.method).toBe('POST');
		expect(job(mock)).toMatchObject({
			type: expect.any(String),
			credentials: credential,
		});
	},
);

it('puts a report export template beside the job description and returns its file name', async () => {
	const mock = answer('report-export.csv', 200, 'text/plain');
	await expect(
		expensifyEndpointsNested.exports.createReport(ctx(), {
			template: '<#list reports as r>${r.reportID}</#list>',
			inputSettings: { filters: { reportIDList: 'R123456' } },
			outputSettings: { fileExtension: 'csv' },
		}),
	).resolves.toEqual({ filename: 'report-export.csv' });
	expect(job(mock)).toEqual({
		type: 'file',
		credentials: credential,
		onReceive: { immediateResponse: ['returnRandomFileName'] },
		inputSettings: {
			type: 'combinedReportData',
			filters: { reportIDList: 'R123456' },
		},
		outputSettings: { fileExtension: 'csv' },
	});
	expect(form(mock).get('template')).toBe(
		'<#list reports as r>${r.reportID}</#list>',
	);
});

it('accepts an approval-date-only legacy Excel export and requires a selector', async () => {
	const mock = answer('report-export.xls', 200, 'text/plain');
	const args = {
		template: 'test template',
		outputSettings: { fileExtension: 'xls' as const },
	};
	await expect(
		operation('exports.createReport')(ctx(), {
			...args,
			inputSettings: { filters: {} },
		}),
	).rejects.toThrow(/Invalid input/);
	expect(mock).not.toHaveBeenCalled();
	await expensifyEndpointsNested.exports.createReport(ctx(), {
		...args,
		inputSettings: { filters: { approvedAfter: '2026-12-01' } },
	});
	expect(job(mock)).toMatchObject({
		inputSettings: { filters: { approvedAfter: '2026-12-01' } },
		outputSettings: { fileExtension: 'xls' },
	});
});

it('downloads an exact exported JSON file and preserves its original record IDs', async () => {
	const contents = '{"id":9007199254740993,"responseCode":400}\n';
	const mock = answer(contents, 200, 'application/json');
	await expect(
		expensifyEndpointsNested.exports.download(ctx(), {
			fileName: 'export.json',
			fileSystem: 'reconciliation',
		}),
	).resolves.toMatchObject({
		filename: 'export.json',
		text: contents,
		contentType: 'application/json',
	});
	expect(job(mock)).toMatchObject({
		type: 'download',
		fileName: 'export.json',
		fileSystem: 'reconciliation',
	});
});

it('returns the exact metadata for an empty downloaded file', async () => {
	answer('', 200, 'text/csv');
	await expect(
		expensifyEndpointsNested.exports.download(ctx(), {
			fileName: 'empty.csv',
		}),
	).resolves.toMatchObject({ filename: 'empty.csv', byteLength: 0 });
});

it('keeps an HTTP rate limit and retry date when the response body fails', async () => {
	const retry = new Date(Date.now() + 95_000).toUTCString();
	const body = new ReadableStream({
		start: (controller) => controller.error(new Error('stream interrupted')),
	});
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			status: 429,
			headers: { 'Retry-After': retry },
		}),
	);
	await expect(
		expensifyEndpointsNested.policies.list(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		retryAfter: expect.any(Number),
	});
	expect(fetch).toHaveBeenCalledTimes(1);
});

it('keeps a transport failure status and scrubs echoed personal data in keys', async () => {
	const target = 'Fixture Customer Label';
	const fetch = answer(
		{ responseCode: 500, responseMessage: 'Invalid tag', [target]: 'ignored' },
		409,
	);
	const result = await expensifyEndpointsNested.policies
		.update(ctx(), {
			inputSettings: { policyID: 'fixture-policy' },
			tags: { source: 'inline', data: [{ name: target }] },
		})
		.catch((error) => error);
	expect(result).toMatchObject({ status: 409 });
	expect(JSON.stringify(result.body)).not.toContain(target);
	expect(job(fetch)).toMatchObject({
		tags: { source: 'inline', data: [{ name: target }] },
	});
});

it('rejects an HTML response to a read job', async () => {
	answer('<html>not a policy listing</html>', 200, 'text/html');
	await expect(
		expensifyEndpointsNested.policies.list(ctx(), {}),
	).rejects.toThrow(/did not match its documented schema/);
});

it('uses the OAuth access token without the partner credential pair', async () => {
	const mock = answer({ responseCode: 200, policyList: [] });
	await expensifyEndpointsNested.policies.list(
		ctx(JSON.stringify({ authToken: 'fixture-token' })),
		{ inputSettings: { adminOnly: true } },
	);
	expect(job(mock)).toEqual({
		type: 'get',
		credentials: { authToken: 'fixture-token' },
		inputSettings: { type: 'policyList', adminOnly: true },
	});
});

it('reports a refused OAuth token as 401, like a wrong partner pair', async () => {
	// What Expensify answers to a token it doesn't take, seen live: HTTP 200, code 407.
	answer({ responseMessage: 'Authentication error', responseCode: 407 });
	await expect(
		operation('policies.list')(ctx('{"authToken":"expired-token"}'), {}),
	).rejects.toMatchObject({ status: 401 });
});

it('makes a partial reimbursement result visible and does not replay the update', async () => {
	const mock = answer({
		responseCode: 207,
		reportIDs: ['R123456'],
		failedReports: [{ reportID: 'R789', message: 'Not approved' }],
	});
	await expect(
		expensifyEndpointsNested.reports.markReimbursed(ctx(), {
			inputSettings: { filters: { reportIDList: 'R123456,R789' } },
		}),
	).resolves.toMatchObject({
		responseCode: 207,
		failedReports: [{ reportID: 'R789' }],
	});
	expect(mock).toHaveBeenCalledTimes(1);
	expect(job(mock)).toMatchObject({
		type: 'update',
		inputSettings: { status: 'REIMBURSED', type: 'reportStatus' },
	});
});

it('sends employee data as a separate encoded parameter for an explicit dry-run', async () => {
	const mock = answer({ responseCode: 200, 'dry-run': true });
	const data = [
		{
			employeeEmail: 'fixture@example.test',
			managerEmail: 'manager@example.test',
			employeeID: 'test-employee-1',
			policyID: 'ABCD1234ABCD1234',
			role: 'user' as const,
		},
	];
	await expensifyEndpointsNested.employees.update(ctx(), {
		data,
		'dry-run': true,
	});
	expect(job(mock)).toMatchObject({
		type: 'update',
		'dry-run': true,
		dataSource: 'request',
		inputSettings: { type: 'employees', entity: 'generic' },
	});
	expect(JSON.parse(form(mock).get('data') ?? 'null')).toEqual(data);
	expect(job(mock)).not.toHaveProperty('data');
});

it('redacts digit-only or punctuation-only credentials echoed in HTTP 200 errors', async () => {
	answer({
		responseCode: 410,
		responseMessage: 'partner 7942 and secret !!!! failed',
		diagnostics: [7942, 52],
	});
	const keys = { partnerUserID: '7942', partnerUserSecret: '!!!!' };
	await expect(
		expensifyEndpointsNested.policies.list(ctx(JSON.stringify(keys)), {}),
	).rejects.toMatchObject({
		status: 410,
		message: 'Expensify 410: partner [REDACTED] and secret [REDACTED] failed',
		body: { diagnostics: ['[REDACTED]', 52] },
	});
});

it('preserves validation reasons with empty sensitive and ordinary fields', async () => {
	answer({
		responseCode: 410,
		responseMessage: 'The receipt values are invalid.',
	});
	await expect(
		expensifyEndpointsNested.reports.create(ctx(), {
			inputSettings: {
				employeeEmail: 'fixture@example.test',
				policyID: 'ABCD1234ABCD1234',
				report: { title: 'Example', fields: { apiKey: '', note: '' } },
				expenses: [
					{
						merchant: 'Sample supplier',
						currency: 'USD',
						date: '2026-01-01',
						amount: 52,
					},
				],
			},
		}),
	).rejects.toMatchObject({
		message: 'Expensify 410: The receipt values are invalid.',
	});
});

it('requires the manager and stable employee ID before sending a provisioning job', async () => {
	const mock = jest.spyOn(globalThis, 'fetch');
	await expect(
		operation('employees.update')(ctx(), {
			data: [
				{
					employeeEmail: 'employee@example.test',
					policyID: 'ABCD1234ABCD1234',
				},
			],
			'dry-run': true,
		}),
	).rejects.toThrow(/Invalid input/);
	expect(mock).not.toHaveBeenCalled();
});

it('refuses an empty body on a read or a report export instead of a bare receipt', async () => {
	answer('', 200);
	await expect(
		expensifyEndpointsNested.policies.list(ctx(), {}),
	).rejects.toThrow('returned an empty response');
	answer('null', 200);
	await expect(
		expensifyEndpointsNested.policies.list(ctx(), {}),
	).rejects.toThrow('returned an empty response');
	answer('', 200, 'text/plain');
	await expect(
		expensifyEndpointsNested.exports.createReport(ctx(), {
			template: '<#list reports as r>${r.reportID}</#list>',
			inputSettings: { filters: { reportIDList: 'R123456' } },
			outputSettings: { fileExtension: 'csv' },
		}),
	).rejects.toThrow('returned no file name');
	answer({ policyList: [] });
	await expect(
		expensifyEndpointsNested.policies.list(ctx(), {}),
	).resolves.toEqual({ policyList: [] });
	answer('', 200);
	await expect(
		expensifyEndpointsNested.policies.create(ctx(), {
			inputSettings: { policyName: 'Example Policy' },
		}),
	).resolves.toEqual({ ok: true, status: 200 });
});
