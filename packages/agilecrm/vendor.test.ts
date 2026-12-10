// Literal requests and responses for Agile CRM's REST API: routes, bodies and payloads from the
// README of github.com/agilecrm/rest-api (8748e70b), and, where the live API answered differently
// (12-08 test account), the real response trimmed to the fields the test reads.
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createAgileCRMOperation } from './endpoints';
import type { AgileCRMContext } from './index';
import { agilecrm } from './index';

const KEY = 'agile-test-key-4b8d1e';
const EMAIL = 'ops@northwindlabs.co';
const BASIC = `Basic ${Buffer.from(`${EMAIL}:${KEY}`).toString('base64')}`;

type Sent = { url: string; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(
	options: Record<string, string> = { email: EMAIL, domain: 'northwind' },
	key = KEY,
	tenantId?: string,
): AgileCRMContext {
	return {
		key,
		options,
		...(tenantId ? { tenantId } : {}),
		db: {},
		$getAccountId: async () => '',
	} as unknown as AgileCRMContext;
}

function respond(...replies: Array<[number, unknown, string?]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const request = input instanceof Request ? input : undefined;
		sent.push({
			url: String(request?.url ?? input),
			method: String(init?.method ?? request?.method ?? 'GET'),
			headers: new Headers(init?.headers ?? request?.headers),
			body: init?.body,
		});
		const [status, body, type] = replies[
			Math.min(call++, replies.length - 1)
		] ?? [204, undefined];
		if (body === undefined) return new Response(null, { status });
		return typeof body === 'string'
			? new Response(body, {
					status,
					headers: { 'content-type': type ?? 'text/plain' },
				})
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				});
	});
}

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because the key builder is read off the plugin object without its generics.
type KeyBuilder = (ctx: unknown, source: string) => Promise<string>;

describe('Agile CRM REST API, literal docs examples', () => {
	it('signs in with the stored email and key on the stored domain', async () => {
		const keyBuilder = agilecrm().keyBuilder as unknown as KeyBuilder;
		const bound = await keyBuilder(
			{
				keys: {
					get_api_key: async () => KEY,
					get_email: async () => EMAIL,
					get_domain: async () => 'acme',
				},
			},
			'endpoint',
		);
		respond([200, []]);
		await createAgileCRMOperation('contacts.list')(context({}, bound), {
			page_size: 20,
		});
		expect(sent[0]?.url).toBe(
			'https://acme.agilecrm.com/dev/api/contacts?page_size=20',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(BASIC);
		expect(sent[0]?.headers.get('accept')).toBe('application/json');
	});

	it('keeps a stored domain when the stored email is missing, so the domain check still runs', async () => {
		const keyBuilder = agilecrm({ email: EMAIL, domain: 'northwind' })
			.keyBuilder as unknown as KeyBuilder;
		const bound = await keyBuilder(
			{
				keys: {
					get_api_key: async () => KEY,
					get_email: async () => null,
					get_domain: async () => 'acme',
				},
			},
			'endpoint',
		);
		respond([200, []]);
		await expect(
			createAgileCRMOperation('tracks.list')(
				context({ email: EMAIL, domain: 'northwind' }, bound),
				{},
			),
		).rejects.toThrow('Agile CRM credential belongs to a different account');
		expect(sent).toHaveLength(0);
	});

	it('uses the email and domain options only for the default tenant', async () => {
		respond([200, []]);
		await createAgileCRMOperation('tracks.list')(
			context({ email: EMAIL, domain: 'https://Northwind.agilecrm.com/' }),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/milestone/pipelines',
		);
		await expect(
			createAgileCRMOperation('tracks.list')(
				context({ email: EMAIL, domain: 'northwind' }, KEY, 'tenant-7'),
				{},
			),
		).rejects.toBeInstanceOf(AuthMissingError);
		const stored = JSON.stringify({ key: KEY, email: EMAIL, domain: 'acme' });
		await expect(
			createAgileCRMOperation('tracks.list')(
				context({ email: EMAIL, domain: 'northwind' }, stored),
				{},
			),
		).rejects.toThrow('Agile CRM credential belongs to a different account');
		await expect(
			createAgileCRMOperation('tracks.list')(
				context({ email: EMAIL, domain: 'evil.com/x?' }),
				{},
			),
		).rejects.toThrow('Invalid Agile CRM domain');
		expect(sent).toHaveLength(1);
	});

	it("sends a named tenant's calls to its stored domain, whatever the domain option says", async () => {
		respond([200, []]);
		const stored = JSON.stringify({ key: KEY, email: EMAIL, domain: 'acme' });
		await createAgileCRMOperation('tracks.list')(
			context({ email: EMAIL, domain: 'northwind' }, stored, 'acme'),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://acme.agilecrm.com/dev/api/milestone/pipelines',
		);
		expect(sent[0]?.headers.get('authorization')).toBe(BASIC);
	});

	it('pages contacts with the cursor from the last contact', async () => {
		respond(
			[
				200,
				[
					{
						id: 5073269292007424,
						type: 'PERSON',
						created_time: 1445941332,
						updated_time: 1451545213,
						star_value: 0,
						lead_score: 0,
						tags: ['Sample based', 'tag1'],
						properties: [
							{ type: 'SYSTEM', name: 'first_name', value: 'April' },
							{ type: 'CUSTOM', name: 'TeamNumbers', value: '5' },
						],
					},
					{
						cursor:
							'CjsSNWoRc35hZ2lsZS1jcm0tY2xvdWRyFAsSB0NvbnRhY3QYgICA8MTNhAkMogEJZ2hhbnNoeWFtGAAgAA',
						id: 5086805955182592,
						type: 'PERSON',
						created_time: 1448516471,
						star_value: 4,
						lead_score: 92,
						tags: ['Lead', 'Likely Buyer'],
						properties: [],
					},
				],
			],
			[200, []],
		);
		const list = createAgileCRMOperation('contacts.list');
		const page = await list(context(), { page_size: 2 });
		expect(Array.isArray(page) && page.length).toBe(2);
		const last = Array.isArray(page) ? page[page.length - 1] : undefined;
		expect(last?.cursor).toBe(
			'CjsSNWoRc35hZ2lsZS1jcm0tY2xvdWRyFAsSB0NvbnRhY3QYgICA8MTNhAkMogEJZ2hhbnNoeWFtGAAgAA',
		);
		await list(context(), { page_size: 2, cursor: last?.cursor ?? undefined });
		expect(sent.map((s) => s.url)).toEqual([
			'https://northwind.agilecrm.com/dev/api/contacts?page_size=2',
			'https://northwind.agilecrm.com/dev/api/contacts?page_size=2&cursor=CjsSNWoRc35hZ2lsZS1jcm0tY2xvdWRyFAsSB0NvbnRhY3QYgICA8MTNhAkMogEJZ2hhbnNoeWFtGAAgAA',
		]);
	});

	it('sends the README contact body as JSON', async () => {
		const body = {
			star_value: '4',
			lead_score: '92',
			tags: ['Lead', 'Likely Buyer'],
			properties: [
				{ type: 'SYSTEM', name: 'first_name', value: 'Samson' },
				{ type: 'SYSTEM', name: 'last_name', value: 'Nolan' },
				{
					type: 'SYSTEM',
					name: 'email',
					subtype: 'work',
					value: 'samson@walt.ltd',
				},
				{ name: 'phone', value: '8888888889', subtype: 'work' },
				{
					name: 'My custom field of type date',
					type: 'CUSTOM',
					value: 1479580200,
				},
			],
		};
		respond([
			200,
			{
				id: 5651589849399296,
				type: 'PERSON',
				...body,
				star_value: 4,
				lead_score: 92,
			},
		]);
		const created = await createAgileCRMOperation('contacts.create')(
			context(),
			body,
		);
		expect(sent[0]?.method).toBe('POST');
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/contacts',
		);
		expect(sent[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(String(sent[0]?.body))).toEqual(body);
		expect(created).toMatchObject({ id: 5651589849399296, lead_score: 92 });
	});

	it('form-encodes tag lists and filter rules as JSON values, like the README curls', async () => {
		respond(
			[200, [{ tag: 'testingtesto', createdTime: 1765210000000 }]],
			[200, []],
		);
		await createAgileCRMOperation('contacts.addTagsByEmail')(context(), {
			email: 'samson@walt.ltd',
			tags: ['testingtesto'],
		});
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/contacts/email/tags/add',
		);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/x-www-form-urlencoded',
		);
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[0]?.body))),
		).toEqual({
			email: 'samson@walt.ltd',
			tags: '["testingtesto"]',
		});

		await createAgileCRMOperation('filters.run')(context(), {
			page_size: 25,
			global_sort_key: '-created_time',
			filterJson: {
				rules: [{ LHS: 'tags', CONDITION: 'EQUALS', RHS: 'linkedin prospect' }],
				contact_type: 'PERSON',
			},
		});
		expect(
			Object.fromEntries(new URLSearchParams(String(sent[1]?.body))),
		).toEqual({
			page_size: '25',
			global_sort_key: '-created_time',
			filterJson:
				'{"rules":[{"LHS":"tags","CONDITION":"EQUALS","RHS":"linkedin prospect"}],"contact_type":"PERSON"}',
		});
	});

	it('deletes a contact (204) and reads a missing one as an empty answer', async () => {
		respond([204, undefined], [204, undefined]);
		await expect(
			createAgileCRMOperation('contacts.delete')(context(), {
				id: '5718800850878464',
			}),
		).resolves.toEqual({ success: true });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/contacts/5718800850878464',
		);
		// README 1.2: "Status 204: No contact with the specified ID in your account."
		await expect(
			createAgileCRMOperation('contacts.get')(context(), {
				id: '5718800850878464',
			}),
		).resolves.toEqual({ success: true });
	});

	it("keeps Agile CRM's 400 reason and drops the values sent", async () => {
		// The live 400 for an unknown doc_type, cut before Jackson's parser position.
		respond([
			400,
			"Can not construct instance of com.agilecrm.document.Document$DOC_TYPE from String value 'MAIN': value not one of declared Enum instance names\n at [Source: HttpInput@1519893412; line: 1, column: 91]",
		]);
		const error = await createAgileCRMOperation('documents.create')(context(), {
			name: 'Address proof',
			url: 'https://s3.amazonaws.com/agilecrm/panel/uploaded-logo/ghanshyam/1489549880850/chrome-window2.PNG?id=uploadDocumentForm',
			doc_type: 'MAIN',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(400);
		expect((error as ApiError).message).toBe(
			"AgileCRM 400: Can not construct instance of com.agilecrm.document.Document$DOC_TYPE from String value '[REDACTED]': value not one of declared Enum instance names",
		);
		expect(JSON.stringify((error as ApiError).request)).not.toContain(
			'chrome-window2.PNG',
		);
		expect(JSON.stringify(error)).not.toContain(KEY);
	});

	it('drops a long number the call sent when Agile CRM echoes it back, whatever its field name', async () => {
		respond([400, 'Invalid value 2025550100']);
		const error = await createAgileCRMOperation('contacts.setPropertyByEmail')(
			context(),
			{
				email: 'samson@walt.ltd',
				type: 'SYSTEM',
				name: 'phone',
				value: 2025550100,
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe(
			'AgileCRM 400: Invalid value [REDACTED]',
		);
	});

	it('reads only a body-less answer as success on a list that may answer with none', async () => {
		respond([200, { success: true }]);
		await expect(
			createAgileCRMOperation('contacts.list')(context(), { page_size: 20 }),
		).rejects.toThrow('did not match its documented schema');
		respond([204, undefined]);
		await expect(
			createAgileCRMOperation('contacts.list')(context(), { page_size: 20 }),
		).resolves.toEqual({ success: true });
	});

	it('refuses the empty-answer marker as a contact body; a 204 still reads as no contact', async () => {
		respond([200, { success: true }]);
		await expect(
			createAgileCRMOperation('contacts.get')(context(), {
				id: '5718800850878464',
			}),
		).rejects.toThrow('did not match its documented schema');
		respond([
			200,
			{ id: 5718800850878464, type: 'PERSON', tags: ['Lead'], lead_score: 0 },
		]);
		await expect(
			createAgileCRMOperation('contacts.get')(context(), {
				id: '5718800850878464',
			}),
		).resolves.toMatchObject({ id: 5718800850878464, tags: ['Lead'] });
	});

	it('refuses a body on a route the README documents as a body-less 204 (4.4)', async () => {
		const input = {
			contact_id: '5718800850878464',
			note_id: '5641751750508544',
		};
		respond([200, { status: 'failed' }]);
		await expect(
			createAgileCRMOperation('notes.deleteForContact')(context(), input),
		).rejects.toThrow(
			'answered with a body; the route is documented without one',
		);
		respond([204, undefined]);
		await expect(
			createAgileCRMOperation('notes.deleteForContact')(context(), input),
		).resolves.toEqual({ success: true });
		expect(sent[1]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/contacts/5718800850878464/notes/5641751750508544',
		);
	});

	it('drops a number the call sent from the error body when Agile CRM echoes it as a number', async () => {
		respond([400, { message: 'Invalid value', rejectedValue: 2025550100 }]);
		const error = await createAgileCRMOperation('contacts.setPropertyByEmail')(
			context(),
			{
				email: 'samson@walt.ltd',
				type: 'SYSTEM',
				name: 'phone',
				value: 2025550100,
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toBe('AgileCRM 400: Invalid value');
		expect(JSON.stringify((error as ApiError).body)).not.toContain(
			'2025550100',
		);
	});

	it('drops a one-letter value the call sent when Agile CRM quotes it', async () => {
		respond([400, 'Invalid last name Q for this contact']);
		const error = await createAgileCRMOperation('contacts.setPropertyByEmail')(
			context(),
			{
				email: 'samson@walt.ltd',
				type: 'SYSTEM',
				name: 'last_name',
				value: 'Q',
			},
		).catch((e: unknown) => e);
		expect((error as ApiError).message).toBe(
			'AgileCRM 400: Invalid last name [REDACTED] for this contact',
		);
	});

	it("names the status itself, never the provider's status line", async () => {
		jest.spyOn(globalThis, 'fetch').mockResolvedValue(
			new Response(null, {
				status: 404,
				statusText: 'No contact samson@walt.ltd',
			}),
		);
		const error = await createAgileCRMOperation('contacts.getByEmail')(
			context(),
			{
				email: 'samson@walt.ltd',
			},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).statusText).toBe('Not Found');
		expect((error as ApiError).message).toBe('AgileCRM 404: Not Found');
		expect(JSON.stringify(error)).not.toContain('samson@walt.ltd');
	});

	it('reads the ticket delete acknowledgement from the README (10.3)', async () => {
		respond([200, { status: 'success' }]);
		await expect(
			createAgileCRMOperation('tickets.delete')(context(), { id: '100' }),
		).resolves.toEqual({ status: 'success' });
		expect(sent[0]?.method).toBe('DELETE');
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/tickets/100',
		);
	});

	it('sends the README BETWEEN rule with RHS and RHS_NEW (12.5)', async () => {
		respond([200, []]);
		await createAgileCRMOperation('filters.run')(context(), {
			page_size: 25,
			global_sort_key: '-created_time',
			filterJson: {
				rules: [],
				or_rules: [
					{
						LHS: 'updated_time',
						CONDITION: 'BETWEEN',
						RHS: 1574053200000,
						RHS_NEW: 1574312399999,
					},
				],
				contact_type: 'PERSON',
			},
		});
		expect(new URLSearchParams(String(sent[0]?.body)).get('filterJson')).toBe(
			'{"rules":[],"or_rules":[{"LHS":"updated_time","CONDITION":"BETWEEN","RHS":1574053200000,"RHS_NEW":1574312399999}],"contact_type":"PERSON"}',
		);
	});

	it('creates a ticket with labels: null, as the README example sends it (10.2)', async () => {
		respond([200, { id: 5639274879778816, subject: 'Test not working ??' }]);
		await createAgileCRMOperation('tickets.create')(context(), {
			requester_name: 'yeki',
			requester_email: 'yeki@yopmail.com',
			subject: 'Test not working ??',
			priority: 'LOW',
			status: 'OPEN',
			groupID: '5756098678095872',
			html_text:
				'Hello I am testing your docs and find that Test is not working. Please help me',
			labels: null,
		});
		expect(JSON.parse(String(sent[0]?.body))).toMatchObject({ labels: null });
	});

	it('names the likely causes of a bare 403 (a plan limit sent as text under a JSON type)', async () => {
		// Live answer to tracks.create on the Free plan; core can't parse it, so no reason survives.
		respond([
			403,
			'Sorry, Your current plan does not have this option.',
			'application/json',
		]);
		const error = await createAgileCRMOperation('tracks.create')(context(), {
			name: 'Renewals',
			milestones: 'New,Proposal,Won,Lost',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(403);
		expect((error as ApiError).message).toBe(
			"AgileCRM 403: Forbidden (the account's plan or the user's role does not include this)",
		);
	});

	it('returns the deal when it adds a deal note (live answer)', async () => {
		respond([
			200,
			{
				id: 6106740667645952,
				name: 'corsair-plugin-test',
				expected_value: 10.0,
				milestone: 'New',
				pipeline_id: 5629499534213120,
				contact_ids: [],
				notes: [
					{
						id: 6190109640294400,
						created_time: 1765209600,
						subject: 'corsair-plugin-test',
						description: 'x',
						entity_type: 'note',
					},
				],
				note_ids: ['6190109640294400'],
			},
		]);
		const deal = await createAgileCRMOperation('notes.createForDeal')(
			context(),
			{
				subject: 'corsair-plugin-test',
				description: 'x',
				deal_ids: ['6106740667645952'],
			},
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			subject: 'corsair-plugin-test',
			description: 'x',
			deal_ids: ['6106740667645952'],
		});
		expect(deal).toMatchObject({
			id: 6106740667645952,
			notes: [{ id: 6190109640294400 }],
		});
	});

	it('returns the deal when it updates a deal note (README 4.6, live answer)', async () => {
		const input = {
			id: '6190109640294400',
			subject: 'corsair-plugin-test-2',
			description: 'x',
			deal_ids: ['6106740667645952'],
		};
		respond([200, { id: 42, name: false }]);
		await expect(
			createAgileCRMOperation('notes.updateForDeal')(context(), input),
		).rejects.toThrow('did not match its documented schema');
		respond([
			200,
			{
				id: 6106740667645952,
				name: 'corsair-plugin-test',
				milestone: 'New',
				notes: [{ id: 6190109640294400, subject: 'corsair-plugin-test-2' }],
				note_ids: ['6190109640294400'],
			},
		]);
		await expect(
			createAgileCRMOperation('notes.updateForDeal')(context(), input),
		).resolves.toMatchObject({ id: 6106740667645952, milestone: 'New' });
		expect(sent[1]?.method).toBe('PUT');
	});

	it('reads the remaining tags as tag objects after removing tags (live answer)', async () => {
		respond([
			200,
			[
				{
					tag: 'corsair_plugin_test',
					createdTime: 1796745829543,
					availableCount: 0,
					entity_type: 'tag',
				},
			],
		]);
		const tags = await createAgileCRMOperation('contacts.removeTags')(
			context(),
			{
				id: '5569451365433344',
				tags: ['Webinar'],
			},
		);
		expect(sent[0]?.method).toBe('PUT');
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/contacts/delete/tags',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			id: '5569451365433344',
			tags: ['Webinar'],
		});
		expect(tags).toEqual([
			{
				tag: 'corsair_plugin_test',
				createdTime: 1796745829543,
				availableCount: 0,
				entity_type: 'tag',
			},
		]);
	});

	it('repeats the ticket id from the path in a ticket message body', async () => {
		respond([
			200,
			{
				id: 5639274879778816,
				subject: 'Cannot export invoices',
				status: 'OPEN',
			},
		]);
		await createAgileCRMOperation('tickets.addMessage')(context(), {
			ticket_id: '5639274879778816',
			html_text: 'Note description',
			note_type: 'PRIVATE',
		});
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/notes/5639274879778816',
		);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			ticket_id: '5639274879778816',
			html_text: 'Note description',
			note_type: 'PRIVATE',
		});
	});

	it('reads deals grouped by milestone, with the string dates Agile CRM sends there', async () => {
		respond([
			200,
			{
				New: [
					{
						cursor: '',
						count: '1',
						id: 6106740667645952,
						name: 'corsair-plugin-test',
						close_date: '',
						won_date: '',
						expected_value: 10.0,
						milestone: 'New',
					},
				],
				Prospect: [],
				Won: [],
				Lost: [],
			},
		]);
		const grouped = await createAgileCRMOperation('deals.listByMilestone')(
			context(),
			{},
		);
		expect(sent[0]?.url).toBe(
			'https://northwind.agilecrm.com/dev/api/opportunity/byMilestone',
		);
		expect(grouped).toMatchObject({
			New: [{ id: 6106740667645952, close_date: '' }],
		});
	});
});
