import { ApiError, request } from 'corsair/http';
import type { FormcarryContext } from './context';
import { legacyOperations } from './endpoints/legacy';
import { v1Operations } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);
const formPath = '/v1/forms/{form_id}';
const submissionsPath = `${formPath}/submissions`;
const webhooksPath = `${formPath}/webhooks`;
const deliveryPath = `${webhooksPath}/{webhook_id}/deliveries`;
const form = { form_id: 'form1' };
const webhook = { ...form, webhook_id: 'hook1' };
const submission = { ...form, submission_id: 'sub1' };
const delivery = { ...webhook, submission_id: 'sub1' };
const formResult = { id: 'form1', name: 'Test form' };
const submissionResult = {
	id: 'sub1',
	name: 'Test submission holder',
	fields: [{ key: 'private', value: 'test field value' }],
};
const page = { data: [], next_cursor: null, has_more: false };
const operations = { ...v1Operations, ...legacyOperations };

function context(): FormcarryContext {
	return {
		key: 'test-key',
		database: {},
		db: {
			records: { upsertByEntityId: jest.fn(), deleteByEntityId: jest.fn() },
		},
	} as unknown as FormcarryContext;
}

const cases: ReadonlyArray<
	readonly [
		keyof typeof operations,
		string,
		string,
		Record<string, unknown>,
		unknown,
	]
> = [
	['auth.verify', 'GET', '/v1/me', {}, { type: 'key' }],
	['health.check', 'GET', '/v1/health', {}, { status: 'ok' }],
	[
		'forms.list',
		'GET',
		'/v1/forms',
		{ cursor: 'next', limit: 5 },
		{ ...page, data: [formResult] },
	],
	[
		'forms.create',
		'POST',
		'/v1/forms',
		{ body: { name: 'Test form' } },
		formResult,
	],
	['forms.get', 'GET', formPath, form, formResult],
	[
		'forms.update',
		'PATCH',
		formPath,
		{ ...form, body: { active: true } },
		formResult,
	],
	['forms.delete', 'DELETE', formPath, form, { id: 'form1', deleted: true }],
	[
		'recipients.add',
		'POST',
		`${formPath}/self-email-notification/recipients`,
		{ ...form, body: { email: 'test@example.com' } },
		{ recipients: [], pending_approval: [] },
	],
	[
		'recipients.remove',
		'DELETE',
		`${formPath}/self-email-notification/recipients/{email}`,
		{ ...form, email: 'test@example.com' },
		{ recipients: [], pending_approval: [] },
	],
	[
		'forms.uploadImage',
		'POST',
		`${formPath}/images`,
		{ ...form, body: { file: 'AQID', use: 'after_submit_logo' } },
		{ url: 'https://example.com/image.png' },
	],
	[
		'forms.listFields',
		'GET',
		`${formPath}/fields`,
		form,
		{ data: [], submissions_read: 0 },
	],
	['webhooks.list', 'GET', webhooksPath, form, { data: [] }],
	[
		'webhooks.create',
		'POST',
		webhooksPath,
		{ ...form, body: { url: 'https://example.com/hook' } },
		{ id: 'hook1', secret: 'test-signing-secret' },
	],
	[
		'webhooks.get',
		'GET',
		`${webhooksPath}/{webhook_id}`,
		webhook,
		{ id: 'hook1' },
	],
	[
		'webhooks.update',
		'PATCH',
		`${webhooksPath}/{webhook_id}`,
		{ ...webhook, body: { enabled: false } },
		{ id: 'hook1', enabled: false },
	],
	[
		'webhooks.delete',
		'DELETE',
		`${webhooksPath}/{webhook_id}`,
		webhook,
		{ id: 'hook1', deleted: true },
	],
	[
		'webhookDeliveries.list',
		'GET',
		deliveryPath,
		{ ...webhook, before: '2026-01-01T00:00:00Z' },
		{ data: [], has_more: false },
	],
	[
		'webhookDeliveries.get',
		'GET',
		`${deliveryPath}/{submission_id}`,
		delivery,
		{ status: 'delivered' },
	],
	[
		'webhookDeliveries.redeliver',
		'POST',
		`${deliveryPath}/{submission_id}/redeliver`,
		delivery,
		{ queued: true },
	],
	['emailServers.list', 'GET', '/v1/email-servers', {}, { data: [] }],
	[
		'submissions.list',
		'GET',
		submissionsPath,
		{ ...form, cursor: 'cursor1' },
		{ ...page, data: [submissionResult] },
	],
	[
		'submissions.summary',
		'GET',
		`${submissionsPath}/summary`,
		form,
		{ total: 0 },
	],
	[
		'submissions.listDeliveries',
		'GET',
		`${submissionsPath}/deliveries`,
		{ ...form, submission_ids: 'sub1,sub2' },
		{ data: [] },
	],
	[
		'submissions.get',
		'GET',
		`${submissionsPath}/{submission_id}`,
		submission,
		submissionResult,
	],
	[
		'submissions.delete',
		'DELETE',
		`${submissionsPath}/{submission_id}`,
		submission,
		{ id: 'sub1', deleted: true },
	],
	[
		'submissions.spam',
		'POST',
		`${submissionsPath}/{submission_id}/spam`,
		submission,
		{ ...submissionResult, spam: true },
	],
	[
		'submissions.restore',
		'POST',
		`${submissionsPath}/{submission_id}/restore`,
		submission,
		{ ...submissionResult, spam: false },
	],
	[
		'submissions.search',
		'GET',
		'/v1/submissions',
		{ q: 'query', limit: 5 },
		{ data: [], complete: true },
	],
	['legacy.verify', 'GET', '/api/auth', {}, { status: 'success' }],
	[
		'legacy.createForm',
		'PUT',
		'/api/form',
		{ body: { name: 'Test form' } },
		{ code: 200, type: 'success', formUrl: 'https://formcarry.com/s/form1' },
	],
	[
		'legacy.deleteForm',
		'DELETE',
		'/api/form/{form_id}',
		form,
		{ code: 200, type: 'success' },
	],
	[
		'legacy.listSubmissions',
		'GET',
		'/api/form/{form_id}/submissions',
		{ ...form, page: 2, limit: 3 },
		{ submissions: [], pagination: { next_page: null } },
	],
];

beforeEach(() => jest.resetAllMocks());

it('tests every catalog operation', () => {
	expect(cases.map(([name]) => name).sort()).toEqual(
		Object.keys(operations).sort(),
	);
});

it.each(cases)(
	'%s uses its documented method, path and authorization',
	async (name, method, url, input, response) => {
		mockRequest.mockResolvedValue(response);
		const { endpoint } = operations[name] as {
			endpoint: (
				ctx: FormcarryContext,
				args: Record<string, unknown>,
			) => Promise<unknown>;
		};
		await expect(endpoint(context(), input)).resolves.toEqual(response);
		const [config, opts] = mockRequest.mock.calls[0] ?? [];
		expect(opts).toMatchObject({ method, url });
		const pathFields = Object.fromEntries(
			Object.entries(input).filter(([key]) => url.includes(`{${key}}`)),
		);
		expect(opts?.path).toEqual(pathFields);
		const query = Object.fromEntries(
			Object.entries(input).filter(
				([key]) => key !== 'body' && !(key in pathFields),
			),
		);
		expect(opts?.query).toEqual(query);
		if (name.startsWith('legacy.')) {
			expect(config).toMatchObject({
				BASE: 'https://formcarry.com',
				HEADERS: { api_key: 'test-key' },
			});
		} else {
			expect(config?.BASE).toBe('https://api.formcarry.com');
			expect(config?.HEADERS).toEqual(
				name === 'health.check'
					? { Accept: 'application/json' }
					: { Accept: 'application/json', Authorization: 'Bearer test-key' },
			);
		}
		if (name === 'forms.uploadImage') {
			expect(opts?.formData).toMatchObject({
				file: expect.any(File),
				use: 'after_submit_logo',
			});
		} else {
			expect(opts?.body).toEqual(input.body);
		}
	},
);

it('passes cursors through and only stores the submission id', async () => {
	mockRequest.mockResolvedValue({
		...page,
		next_cursor: 'next',
		has_more: true,
		data: [submissionResult],
	});
	const ctx = context();
	const result = await v1Operations['submissions.list'].endpoint(ctx, form);
	expect(result.next_cursor).toBe('next');
	expect(ctx.db.records.upsertByEntityId).toHaveBeenCalledWith(
		'submission:sub1',
		{ id: 'sub1' },
	);
});

it('requires an actual deletion acknowledgement', async () => {
	mockRequest.mockResolvedValue({
		code: 400,
		type: 'error',
		message: 'sensitive value',
	});
	const ctx = context();
	await expect(
		legacyOperations['legacy.deleteForm'].endpoint(ctx, form),
	).rejects.toThrow('Formcarry returned an invalid response');
	expect(ctx.db.records.deleteByEntityId).not.toHaveBeenCalled();
	mockRequest.mockResolvedValue({ id: 'form1', deleted: true });
	await v1Operations['forms.delete'].endpoint(ctx, form);
	expect(ctx.db.records.deleteByEntityId).toHaveBeenCalledWith('form:form1');
});

it.each([401, 429])(
	'keeps HTTP %s status and retry metadata while removing provider details',
	async (status) => {
		mockRequest.mockRejectedValue(
			Object.assign(
				new ApiError(
					{ method: 'GET', url: '/v1/forms' },
					{
						status,
						statusText: 'Error',
						ok: false,
						body: { message: 'sensitive value' },
						url: 'https://api.formcarry.com/v1/forms',
					},
					'sensitive value',
				),
				{ retryAfter: 1000 },
			),
		);
		await expect(
			v1Operations['forms.list'].endpoint(context(), {}),
		).rejects.toMatchObject({
			status,
			retryAfter: 1000,
			body: undefined,
			request: undefined,
			message: `Formcarry request failed with status ${status}`,
		});
	},
);

it('can retry local cleanup after a successful provider delete', async () => {
	const ctx = context();
	const absent = new ApiError(
		{ method: 'DELETE', url: formPath },
		{
			url: 'https://api.formcarry.com/v1/forms/form1',
			status: 404,
			statusText: 'Not found',
			ok: false,
			body: undefined,
		},
		'Not found',
	);
	mockRequest
		.mockResolvedValueOnce({ id: 'form1', deleted: true })
		.mockRejectedValueOnce(absent);
	jest
		.mocked(ctx.db.records.deleteByEntityId)
		.mockRejectedValueOnce(new Error('Test DB failure'));
	await expect(
		v1Operations['forms.delete'].endpoint(ctx, form),
	).rejects.toThrow('local record could not be removed');
	await expect(
		v1Operations['forms.delete'].endpoint(ctx, form),
	).rejects.toMatchObject({ status: 404 });
	expect(ctx.db.records.deleteByEntityId).toHaveBeenNthCalledWith(
		2,
		'form:form1',
	);
});

it('keeps the provider 404 when local cleanup also fails', async () => {
	const ctx = context();
	const absent = new ApiError(
		{ method: 'DELETE', url: formPath },
		{
			url: 'https://api.formcarry.com/v1/forms/form1',
			status: 404,
			statusText: 'Not found',
			ok: false,
			body: undefined,
		},
		'Not found',
	);
	mockRequest.mockRejectedValueOnce(absent);
	jest
		.mocked(ctx.db.records.deleteByEntityId)
		.mockRejectedValueOnce(new Error('Test DB failure'));
	const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
	await expect(v1Operations['forms.delete'].endpoint(ctx, form)).rejects.toBe(
		absent,
	);
	expect(ctx.db.records.deleteByEntityId).toHaveBeenCalledWith('form:form1');
	warn.mockRestore();
});
