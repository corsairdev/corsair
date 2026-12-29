// Literal requests and answers from Salesloft's platform guides (developers.salesloft.com/docs/platform):
// bulk-jobs/example-flow, guides/mapping-external-identifiers, rhythm-resources/sending-signals,
// rhythm-resources/registering-plays and cadence-imports/introduction. Each request goes through
// the real operation; the wire request and the parsed answer are checked.
import { createSalesloftOperation } from './endpoints';
import type { SalesloftContext } from './index';

const KEY = 'salesloft-test-key-5d81c0';

type Sent = { url: URL; method: string; headers: Headers; body: unknown };
let sent: Sent[] = [];

function context(): SalesloftContext {
	return {
		key: KEY,
		tenantId: 'default',
		options: {},
		db: {},
		$getAccountId: async () => '',
		keys: { get_api_key: () => Promise.resolve(KEY) },
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SalesloftContext;
}

// `unknown` because each reply is the JSON the guide shows.
function respond(...replies: Array<[number, unknown]>) {
	let call = 0;
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			headers: new Headers(init?.headers),
			body: init?.body,
		});
		const [status, body] = replies[Math.min(call++, replies.length - 1)] ?? [
			204,
			undefined,
		];
		return body === undefined
			? new Response(null, { status })
			: new Response(JSON.stringify(body), {
					status,
					headers: { 'content-type': 'application/json' },
				});
	});
}

// `unknown` because the sent body is the JSON text the client wrote.
function sentBody(index: number): unknown {
	return JSON.parse(String(sent[index]?.body));
}

function wire(index: number) {
	const request = sent[index];
	return `${request?.method} ${request?.url.pathname}${request?.url.search ?? ''}`;
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
});

describe('bulk jobs: example flow', () => {
	const job = {
		created_at: '2020-10-14T17:10:30.594437Z',
		errors: 0,
		id: 211,
		name: null,
		processed: 0,
		ready_to_execute: false,
		scopes: [],
		state: 'open',
		total: 0,
		type: 'person/upsert',
	};
	const rows = [
		{
			email_address: 'test@gmail.com',
			first_name: 'Test',
			upsert_key: 'email_address',
		},
		{
			email_address: 'test@gmail.com',
			first_name: 'Test Second Maybe',
			upsert_key: 'email_address',
		},
	];

	it('creates the job, uploads rows, starts it, polls it and reads the results', async () => {
		const executing = {
			...job,
			ready_to_execute: true,
			state: 'executing',
			total: 2,
		};
		const done = { ...executing, processed: 2, state: 'done' };
		const result = {
			error: null,
			id: 227020,
			record: rows[0],
			resource: {
				person: {
					id: 361825,
					first_name: 'Test',
					last_name: 'aaaamcgooasdfasdfasdf',
					do_not_contact: false,
					person_company_website: 'http://gmail.com',
					phone: null,
				},
			},
		};
		respond(
			[200, { data: job }],
			[200, { data: { records: 2 } }],
			[200, { data: executing }],
			[200, { data: done }],
			[200, { data: [result] }],
		);

		const created = await createSalesloftOperation('bulkJobs.create')(
			context(),
			{ type: 'person/upsert' },
		);
		expect(created).toEqual({ data: job });
		const added = await createSalesloftOperation('bulkJobs.addJobData')(
			context(),
			{ bulk_jobs_id: 211, data: rows },
		);
		expect(added).toEqual({ data: { records: 2 } });
		const started = await createSalesloftOperation('bulkJobs.update')(
			context(),
			{ id: 211, ready_to_execute: true },
		);
		expect(started).toEqual({ data: executing });
		const polled = await createSalesloftOperation('bulkJobs.get')(context(), {
			id: 211,
		});
		expect(polled).toEqual({ data: done });
		const results = await createSalesloftOperation('bulkJobs.listResults')(
			context(),
			{ bulk_jobs_id: 211 },
		);
		expect(results).toEqual({ data: [result] });

		expect(sent.map((_, index) => wire(index))).toEqual([
			'POST /v2/bulk_jobs',
			'POST /v2/bulk_jobs/211/job_data',
			'PUT /v2/bulk_jobs/211',
			'GET /v2/bulk_jobs/211',
			'GET /v2/bulk_jobs/211/results',
		]);
		expect(sentBody(0)).toEqual({ type: 'person/upsert' });
		expect(sentBody(1)).toEqual({ data: rows });
		expect(sentBody(2)).toEqual({ ready_to_execute: true });
	});
});

describe('mapping external identifiers', () => {
	it('creates a configuration (API key answer)', async () => {
		const configuration = {
			deleted: false,
			external_type: 'external_id',
			object_type: 'accounts',
			id: 123,
			source_id: null,
			source_type: null,
		};
		respond([201, { data: configuration }]);
		const result = await createSalesloftOperation(
			'externalConfigurations.create',
		)(context(), { external_type: 'external_id', object_type: 'accounts' });
		expect(result).toEqual({ data: configuration });
		expect(wire(0)).toBe('POST /v2/external/configurations');
		expect(sentBody(0)).toEqual({
			external_type: 'external_id',
			object_type: 'accounts',
		});
	});

	it('maps a person to an id from another system', async () => {
		const request = {
			external_type: 'crm_lead',
			object_type: 'people',
			external_id: 'CONTACT3456',
			object_id: 578495206,
		} as const;
		const mapping = {
			deleted: false,
			...request,
			inserted_at: '2024-02-01T12:00:00Z',
			tenant_id: 100013,
		};
		respond([201, { data: mapping }]);
		const result = await createSalesloftOperation('externalMappings.create')(
			context(),
			request,
		);
		expect(result).toEqual({ data: mapping });
		expect(wire(0)).toBe('POST /v2/external/mappings');
		expect(sentBody(0)).toEqual(request);
	});

	it('looks up mappings for one Salesloft object', async () => {
		respond([200, { data: [] }]);
		await createSalesloftOperation('externalMappings.list')(context(), {
			object_type: 'accounts',
			object_id: 13,
		});
		expect(sent[0]?.url.pathname).toBe('/v2/external/mappings');
		expect(sent[0]?.url.searchParams.get('object_type')).toBe('accounts');
		expect(sent[0]?.url.searchParams.get('object_id')).toBe('13');
	});

	it('lists records by their external ids', async () => {
		const users = [
			{
				id: 13,
				email: 'christopher.doe@externalid.com',
				active: true,
				role: 'Sales Representative',
				last_name: 'Doe',
				first_name: 'Christopher',
			},
			{
				id: 14,
				email: 'christina.doe@externalid.com',
				active: true,
				role: 'Account Executive',
				last_name: 'Doe',
				first_name: 'Christina',
			},
		];
		respond([200, { data: users }]);
		const result = await createSalesloftOperation('externalIds.list')(
			context(),
			{
				external_type: 'crm',
				object_type: 'users',
				external_ids: ['abc', 'def'],
			},
		);
		expect(result).toEqual({ data: users });
		expect(sent[0]?.url.pathname).toBe('/v2/external/ids/crm/users');
		expect(sent[0]?.url.searchParams.getAll('external_ids[]')).toEqual([
			'abc',
			'def',
		]);
	});

	it('upserts a person by an external id, sending the fields as the body', async () => {
		const person = {
			email_address: 'christoper.doe@externalid.com',
			first_name: 'Christopher',
			last_name: 'Doe',
			account_id: 9872,
			city: 'Atlanta',
		};
		respond([201, { data: { id: 1, ...person } }]);
		const result = await createSalesloftOperation('externalIds.upsert')(
			context(),
			{
				external_type: 'crm_lead',
				object_type: 'people',
				external_id: 'CONTACT3456',
				body: person,
			},
		);
		expect(result).toEqual({ data: { id: 1, ...person } });
		expect(wire(0)).toBe('POST /v2/external/ids/crm_lead/people/CONTACT3456');
		expect(sentBody(0)).toEqual(person);
	});

	it('deletes a mapping and a configuration (204, no body)', async () => {
		respond([204, undefined]);
		await expect(
			createSalesloftOperation('externalMappings.delete')(context(), { id: 7 }),
		).resolves.toEqual({ success: true });
		await expect(
			createSalesloftOperation('externalConfigurations.delete')(context(), {
				id: 123,
			}),
		).resolves.toEqual({ success: true });
		expect([wire(0), wire(1)]).toEqual([
			'DELETE /v2/external/mappings/7',
			'DELETE /v2/external/configurations/123',
		]);
	});
});

describe('rhythm: signals and plays', () => {
	it('sends a product usage signal', async () => {
		const request = {
			type: 'product_usage_person',
			broadcast_notification: true,
			data: { product_name: 'Marketing Platform', product_percentage: 0.75 },
			indicators: [
				{
					key: 'passed_key_milestone',
					metadata: { product_percentage: 0.75 },
				},
			],
			idempotency_key: '4f8c3a52-8a1b-4c1e-9f7e-2b1d6c0e9a11',
			occurred_at: '2024-05-01T14:44:56.621018-04:00',
			urgency: 'medium' as const,
			attribution: { person_id: 207550815 },
		};
		const answer = {
			attribution: { person_id: 202653389 },
			broadcast_notification: true,
			data: { product_name: 'Marketing Platform', product_percentage: 0.8 },
			description: {
				'en-us': 'increased their usage of Marketing Platform by 80%',
			},
			idempotency_key: '4f8c3a52-8a1b-4c1e-9f7e-2b1d6c0e9a11',
			indicators: [
				{
					description: { 'en-us': 'Product Usage increased by 80%' },
					key: 'passed_key_milestone',
					metadata: { product_percentage: 0.8 },
				},
			],
			integration: {
				_href: 'https://api.salesloft.com/v2/integrations/5278',
				id: 5278,
			},
			occurred_at: '2024-04-25T18:44:56.621018Z',
			received_at: '2024-05-30T21:07:12.763257Z',
			registration: {
				_href:
					'https://api.salesloft.com/v2/integrations/signals/registrations/219',
				id: 219,
			},
			type: 'product_usage_person',
			urgency: 'medium',
		};
		respond([201, { data: answer }]);
		const result = await createSalesloftOperation('signals.create')(
			context(),
			request,
		);
		expect(result).toEqual({ data: answer });
		expect(wire(0)).toBe('POST /v2/signals');
		expect(sentBody(0)).toEqual(request);
	});

	it('registers the e-commerce upsell play', async () => {
		const request = {
			signal_registration_id: 219,
			name: { 'en-us': 'E-Commerce Upsell Play' },
			label: {
				'en-us': 'When a customer passes a key milestone in product usage',
			},
			description: {
				'en-us':
					"This play will help you upsell more customers by reaching out to them when they've reached a key milestone in usage.",
			},
			indicators: ['passed_key_milestone'],
			attributes: {
				task_type: 'email',
				task_subject: {
					'en-us': 'Email Follow-Up on Product Usage',
					'es-mx': '...',
				},
				email_subject: 'Congrats on reaching this new milestone',
				email_template:
					'**Congrats on reaching a new milestone. Looks like you need more email bandwidth.**',
				task_reminder_hours: 0,
			},
		};
		respond([201, { data: { id: 31, ...request } }]);
		const result = await createSalesloftOperation('playRegistrations.create')(
			context(),
			request,
		);
		expect(result).toMatchObject({
			data: { id: 31, indicators: ['passed_key_milestone'] },
		});
		expect(wire(0)).toBe('POST /v2/integrations/signals/registrations/plays');
		expect(sentBody(0)).toEqual(request);
	});
});

describe('cadence imports (more-examples)', () => {
	const answer = {
		cadence: { _href: 'https://api.salesloft.com/v2/cadences/1', id: 1 },
	};
	const phone = {
		settings: {
			name: 'Phone Cadence Example',
			target_daily_people: 10,
			remove_replied: true,
			remove_bounced: true,
			cadence_function: 'outbound',
			external_identifier: null,
		},
		sharing_settings: { team_cadence: false },
		cadence_content: {
			step_groups: [
				{
					day: 1,
					due_immediately: true,
					automated: false,
					steps: [
						{
							name: 'Phone Call',
							enabled: true,
							type: 'Phone',
							type_settings: { instructions: 'Instructions' },
						},
					],
				},
			],
		},
	};
	const emailStep = (
		name: string,
		subject: string,
		title: string,
		previous: string | null,
	) => ({
		enabled: true,
		name,
		type: 'Email',
		type_settings: {
			previous_email_step_group_reference_id: previous,
			email_template: {
				attachments: [],
				body: '<div>Email Body</div>',
				click_tracking: true,
				open_tracking: true,
				subject,
				title,
			},
		},
	});
	const email = {
		settings: { ...phone.settings, name: 'Email Cadence Example' },
		sharing_settings: { team_cadence: false },
		cadence_content: {
			step_groups: [
				{
					automated_settings: {
						time_of_day: '09:00',
						timezone_mode: 'person',
						send_type: 'at_time',
						allow_send_on_weekends: true,
					},
					automated: true,
					day: 1,
					due_immediately: false,
					reference_id: '123',
					steps: [emailStep('First Email', 'Hi there!', 'Title', null)],
				},
				{
					automated_settings: {
						time_of_day: '13:00',
						timezone_mode: 'user',
						send_type: 'at_time',
						allow_send_on_weekends: true,
					},
					automated: false,
					day: 3,
					due_immediately: false,
					reference_id: '124',
					steps: [
						emailStep('Day 3 Email', 'Test Subject', 'Test Title', '123'),
					],
				},
			],
		},
	};

	it.each([
		['Phone Step Request', phone],
		['Email Step Request', email],
	])(
		'sends the %s as written and reads back the cadence id',
		async (_, request) => {
			respond([201, { data: answer }]);
			const result = await createSalesloftOperation('cadences.import')(
				context(),
				request,
			);
			expect(result).toEqual({ data: answer });
			expect(wire(0)).toBe('POST /v2/cadence_imports');
			expect(sentBody(0)).toEqual(request);
		},
	);
});
