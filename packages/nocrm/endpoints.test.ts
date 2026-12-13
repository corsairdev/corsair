import { ApiError, request } from 'corsair/http';
import { normalizeSubdomain } from './client';
import type { NocrmContext } from './context';
import { getSyncHelp, syncHelpSchema } from './endpoints/mailbox';
import { NOCRM_OPERATIONS } from './endpoints/operations';
import { buildCall, runOperation } from './endpoints/run';
import type { NocrmOperation } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);
const op = (name: keyof typeof NOCRM_OPERATIONS) =>
	NOCRM_OPERATIONS[name] as unknown as NocrmOperation;

// A lead as noCRM returned it in the live run (12-05), trimmed.
const LEAD = {
	id: 40379412,
	title: 'corsair-plugin-test',
	pipeline: 'Sales',
	step: 'Incoming',
	step_id: 742205,
	status: 'todo',
	amount: 1200.0,
	probability: 40,
	currency: 'USD',
	starred: true,
	description: 'Email: person@example.com',
	user_id: 261909,
	client_folder_id: null,
	tags: ['corsair-plugin-test'],
	updated_at: '2026-12-04T22:41:10.000Z',
	created_at: '2026-12-04T22:41:09.000Z',
};

function context(extra: Record<string, unknown> = {}) {
	const table = () => ({
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
		deleteByEntityId: jest.fn().mockResolvedValue(true),
	});
	const db = {
		leads: table(),
		clientFolders: table(),
		prospectingLists: table(),
		teams: table(),
		users: table(),
	};
	const ctx = {
		key: 'nk',
		options: { subdomain: 'acme', ...extra },
		database: {},
		db,
	} as unknown as NocrmContext;
	return { ctx, db };
}

function sent(n = 0) {
	const call = mockRequest.mock.calls[n];
	if (!call) throw new Error(`no request #${n}`);
	return { config: call[0], options: call[1] };
}

describe('buildCall', () => {
	it('puts path params in the path and GET inputs in the query', () => {
		const call = buildCall(op('leads.list'), {
			limit: 10,
			status: ['todo', 'standby'],
			tags: ['a', 'b'],
			includeUnassigned: true,
			userId: 'someone@example.com',
		});
		expect(call).toMatchObject({
			method: 'GET',
			path: '/api/v2/leads',
			query: {
				limit: '10',
				status: 'todo,standby',
				tags: 'a,b',
				include_unassigned: 'true',
				user_id: 'someone@example.com',
			},
		});
		expect(call.body).toBeUndefined();
	});

	it('sends write inputs as a snake_case JSON body', () => {
		const call = buildCall(op('leads.update'), {
			id: 7,
			amount: 10,
			starred: false,
			tags: ['x'],
			fields: [{ key: 'Phone', value: '1' }],
			appendDesc: 'more',
		});
		expect(call).toMatchObject({
			method: 'PUT',
			path: '/api/v2/leads/7',
			route: '/api/v2/leads/{id}',
			body: {
				amount: 10,
				starred: false,
				tags: ['x'],
				fields: [{ key: 'Phone', value: '1' }],
				append_desc: 'more',
			},
		});
	});

	it('joins delete_multiple ids into one string in the body', () => {
		const call = buildCall(op('leads.deleteMany'), { ids: [1, 2, 3] });
		expect(call).toMatchObject({
			method: 'DELETE',
			path: '/api/v2/leads/delete_multiple',
			body: { ids: '1,2,3' },
		});
	});

	it('sends a JSON query value for weighted round robin', () => {
		const call = buildCall(op('leads.assignWeightedRoundRobin'), {
			leadId: 5,
			increment: 2,
			weightConfiguration: { '131792': 3 },
		});
		expect(call.query).toEqual({
			increment: '2',
			weight_configuration: '{"131792":3}',
		});
		expect(call.path).toBe('/api/simple/leads/5/assign/weighted_round_robin');
	});

	it('encodes path values and uses PUT to assign a prospecting list', () => {
		expect(buildCall(op('users.get'), { id: 'a b@example.com' }).path).toBe(
			'/api/v2/users/a%20b%40example.com',
		);
		expect(
			buildCall(op('prospectingLists.assign'), { id: 3, userId: 9 }),
		).toMatchObject({
			method: 'PUT',
			path: '/api/v2/spreadsheets/3/assign',
			body: { user_id: 9 },
		});
	});

	it('fills the {prospect_id} template from prospectId', () => {
		const call = buildCall(op('prospects.updateComment'), {
			spreadsheetId: 1,
			prospectId: 2,
			id: 3,
			content: 'c',
		});
		expect(call.path).toBe('/api/v2/spreadsheets/1/rows/2/comments/3');
	});

	it('uploads an attachment as multipart', async () => {
		const call = buildCall(op('leadAttachments.create'), {
			leadId: 4,
			attachment: {
				filename: 'a.txt',
				contentType: 'text/plain',
				base64: Buffer.from('hi').toString('base64'),
			},
		});
		expect(call.body).toBeInstanceOf(FormData);
		const file = (call.body as FormData).get('attachment') as File;
		expect(file.name).toBe('a.txt');
		expect(await file.text()).toBe('hi');
	});

	it('sends an empty JSON object for a bodyless PUT', () => {
		expect(buildCall(op('webhooks.activate'), { id: 1 }).body).toEqual({});
	});
});

describe('runOperation', () => {
	beforeEach(() => jest.resetAllMocks());

	it('calls the account host with X-API-KEY and stores the lead without contacts', async () => {
		mockRequest.mockResolvedValue(LEAD);
		const { ctx, db } = context();
		const lead = await runOperation(ctx, 'leads.get', { id: 40379412 });
		expect(sent().config.BASE).toBe('https://acme.nocrm.io');
		expect(sent().config.HEADERS).toMatchObject({ 'X-API-KEY': 'nk' });
		expect(sent().config.HEADERS).not.toHaveProperty('X-API-PARTNER-KEY');
		expect(lead.title).toBe('corsair-plugin-test');
		expect(db.leads.upsertByEntityId).toHaveBeenCalledWith(
			'40379412',
			expect.objectContaining({
				status: 'todo',
				amount: 1200,
				stepId: '742205',
			}),
		);
		expect(JSON.stringify(db.leads.upsertByEntityId.mock.calls)).not.toContain(
			'example.com',
		);
	});

	it('reads the subdomain from the connection when no option is set', async () => {
		mockRequest.mockResolvedValue({ status: 200, message: 'ok' });
		const ctx = {
			key: 'nk',
			options: {},
			keys: { get_subdomain: async () => 'https://Other.nocrm.io/leads' },
		} as unknown as NocrmContext;
		await runOperation(ctx, 'account.ping', {});
		expect(sent().config.BASE).toBe('https://other.nocrm.io');
	});

	it('asks for the subdomain when there is none', async () => {
		const ctx = { key: 'nk', options: {} } as unknown as NocrmContext;
		await expect(runOperation(ctx, 'account.ping', {})).rejects.toThrow(
			/subdomain is not set/,
		);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('refuses a subdomain that is not a host label', () => {
		expect(() => normalizeSubdomain('evil.com/x?')).toThrow();
		expect(normalizeSubdomain('ACME')).toBe('acme');
	});

	it('needs a partner key for partner routes and sends it', async () => {
		const { ctx } = context();
		await expect(
			runOperation(ctx, 'calls.listContacts', { limit: 1, offset: 0 }),
		).rejects.toThrow(/partnerKey/);
		expect(mockRequest).not.toHaveBeenCalled();

		mockRequest.mockResolvedValue([]);
		const withPartner = context({ partnerKey: 'pk' }).ctx;
		await runOperation(withPartner, 'calls.listContacts', {
			limit: 1,
			offset: 0,
		});
		expect(sent().config.HEADERS).toMatchObject({ 'X-API-PARTNER-KEY': 'pk' });
	});

	it('removes deleted leads from the local store', async () => {
		const { ctx, db } = context();
		mockRequest.mockResolvedValue({ id: 9 });
		await runOperation(ctx, 'leads.delete', { id: 9 });
		expect(db.leads.deleteByEntityId).toHaveBeenCalledWith('9');
		expect(db.leads.upsertByEntityId).not.toHaveBeenCalled();

		mockRequest.mockResolvedValue([2]);
		await runOperation(ctx, 'leads.deleteMany', { ids: [1, 2, 3] });
		expect(db.leads.deleteByEntityId.mock.calls.map((c) => c[0])).toEqual([
			'9',
			'1',
			'3',
		]);
	});

	it('validates inputs before calling', async () => {
		const { ctx } = context();
		await expect(
			runOperation(ctx, 'leads.create', { title: 'x' }),
		).rejects.toThrow();
		await expect(runOperation(ctx, 'postSalesTasks.list', {})).rejects.toThrow(
			/leadId or userId/,
		);
		await expect(
			runOperation(ctx, 'leads.logCall', { leadId: 1, direction: 'outbound' }),
		).rejects.toThrow(/calledNumber/);
		await expect(
			runOperation(ctx, 'steps.list', { direction: 'up' }),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('accepts nulls and new fields, and throws on a different shape', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue([{ ...LEAD, amount: null, brand_new: 1 }]);
		const list = await runOperation(ctx, 'leads.list', {});
		expect(list[0]).toHaveProperty('brand_new');

		mockRequest.mockResolvedValue({ not: 'a list' });
		await expect(runOperation(ctx, 'leads.list', {})).rejects.toThrow(
			/unexpected response to GET \/api\/v2\/leads/,
		);
	});

	it('keeps status, retryAfter and the reason, drops bodies and the URL', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: '/api/v2/leads',
					body: { description: 'person@example.com' },
				},
				{
					url: 'https://acme.nocrm.io/api/v2/leads/9',
					ok: false,
					status: 429,
					statusText: 'Too Many Requests',
					body: {
						error: '429',
						message: 'slow down',
						type: 'too_many_requests',
					},
				},
				'Too Many Requests: slow down',
				{ retryAfter: 30 },
			),
		);
		const { ctx } = context();
		const error = await runOperation(ctx, 'leads.get', { id: 9 }).catch(
			(e) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(429);
		expect(error.retryAfter).toBe(30);
		expect(error.message).toBe('Too Many Requests: slow down');
		expect(error.body).toBeUndefined();
		expect(error.url).toBe('https://acme.nocrm.io/api/v2/leads/{id}');
		expect(JSON.stringify(error)).not.toContain('person@example.com');
	});

	it('accepts blank (null) cells in prospect rows, in place', async () => {
		mockRequest.mockResolvedValue([
			{ id: 1, content: ['Acme', null, 'x@example.com'], spreadsheet_id: 2 },
		]);
		const { ctx } = context();
		const rows = await runOperation(ctx, 'prospects.find', {
			fieldKey: 'Company',
			fieldValue: 'Acme',
		});
		expect(rows[0]?.content).toEqual(['Acme', null, 'x@example.com']);
		expect(sent().options.query).toEqual({
			field_key: 'Company',
			field_value: 'Acme',
		});
		await expect(runOperation(ctx, 'prospects.find', {})).rejects.toThrow(
			/email, or fieldKey with fieldValue/,
		);
	});

	it('takes the documented role and numeric weights', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue([]);
		await runOperation(ctx, 'users.list', { role: 'non-admin' });
		expect(sent().options.query).toEqual({ role: 'non-admin' });
		await expect(
			runOperation(ctx, 'leads.assignWeightedRoundRobin', {
				leadId: 1,
				increment: 1,
				weightConfiguration: { '42': 'heavy' } as never,
			}),
		).rejects.toThrow();
	});

	it("stores a prospecting list's owner from user.id", async () => {
		mockRequest.mockResolvedValue({
			id: 348410,
			title: 'List',
			user: { id: 261909, email: 'owner@example.com' },
		});
		const { ctx, db } = context();
		await runOperation(ctx, 'prospectingLists.get', { id: 348410 });
		expect(db.prospectingLists.upsertByEntityId).toHaveBeenCalledWith(
			'348410',
			{
				id: '348410',
				title: 'List',
				userId: '261909',
			},
		);
	});
});

describe('mailbox.getSyncHelp', () => {
	beforeEach(() => jest.resetAllMocks());

	it('gives setup steps without reading a mailbox or sending mail', async () => {
		const { ctx } = context();
		const result = await getSyncHelp(ctx, {});
		expect(result.setup).toMatch(/Dream.*Email synchronization/);
		expect(result.alternative).toContain('Pending Bcc emails');
		expect(result.lead).toBeUndefined();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('lists only attached email summaries, newest comments first', async () => {
		const { ctx, db } = context();
		const email = {
			subject: 'Re: Proposal',
			sent_at: '2026-12-12T12:00:00Z',
			content: 'private',
			bcc: 'hidden@example.com',
		};
		mockRequest.mockResolvedValue([
			{ id: 22, content: 'note' },
			{ id: 21, action_item: { type: 'email', email } },
			{ id: 20, action_item: { type: 'call' } },
			{ id: 19, action_item: null },
		]);
		const result = await getSyncHelp(ctx, { leadId: 42 });
		expect(mockRequest).toHaveBeenCalledTimes(1);
		expect(sent().options).toEqual({
			method: 'GET',
			url: '/api/v2/leads/42/comments',
			query: { direction: 'desc' },
		});
		expect(result.lead?.emailCount).toBe(1);
		expect(result.lead?.recentEmails).toEqual([
			{ commentId: 21, subject: email.subject, sentAt: email.sent_at },
		]);
		expect(JSON.stringify(result)).not.toMatch(/private|hidden@example/);
		expect(db.leads.upsertByEntityId).not.toHaveBeenCalled();
		expect(syncHelpSchema.output.parse(result)).toEqual(result);
	});

	it('limits the summary to ten messages while counting every attached email', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue(
			Array.from({ length: 12 }, (_, id) => ({
				id,
				action_item: { type: 'email', email: { subject: 'Reply' } },
			})),
		);
		const result = await getSyncHelp(ctx, { leadId: 42 });
		expect(result.lead?.emailCount).toBe(12);
		expect(result.lead?.recentEmails).toHaveLength(10);
		expect(result.lead?.recentEmails[9]?.commentId).toBe(9);
	});

	it('reports zero records without diagnosing sync as off and rejects invalid ids', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue([]);
		const result = await getSyncHelp(ctx, { leadId: 42 });
		expect(result.lead?.emailCount).toBe(0);
		expect(result.lead?.note).toContain('cannot establish');
		await expect(getSyncHelp(ctx, { leadId: -1 })).rejects.toThrow();
		expect(mockRequest).toHaveBeenCalledTimes(1);
	});
});
