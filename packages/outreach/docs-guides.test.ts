// Every JSON body in Outreach's API guides (developers.outreach.io/api/: making-requests,
// common-patterns, bulk-api, webhooks, getting-started, custom-objects), as the guides print it
// (json5 turned into JSON, `// ...` elisions left out). Outreach's OpenAPI file has no examples,
// so these are the vendor's only documented bodies (BATCH-Y Y13). Written by
// kits/plugin-gen/y1/outreach/guides_test.py from the saved guide pages.
import { ApiError } from 'corsair/http';
import { createOutreachOperation } from './endpoints';
import type { OutreachOperationId } from './endpoints/operation-types';
import type { OutreachContext } from './index';

const KEY = 'outreach-test-token-5d81c0';
const WEBHOOK_SECRET = 'whsec-outreach-test-81f2';

type Sent = { url: URL; method: string; body: unknown };
let sent: Sent[] = [];

function context(): OutreachContext {
	return {
		key: KEY,
		tenantId: 'default',
		options: {},
		db: {},
		$getAccountId: async () => '',
		keys: {
			get_access_token: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve(WEBHOOK_SECRET),
		},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OutreachContext;
}

// `unknown` because each documented answer has its own shape.
function answer(status: number, body: unknown) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		sent.push({
			url: new URL(String(input)),
			method: String(init?.method ?? 'GET'),
			body:
				init?.body === undefined ? undefined : JSON.parse(String(init.body)),
		});
		return new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/vnd.api+json' },
		});
	});
}

// `unknown` because a path walks any documented answer.
function at(value: unknown, path: readonly (string | number)[]): unknown {
	return path.reduce<unknown>(
		(current, part) =>
			current === null || typeof current !== 'object'
				? undefined
				: (current as Record<string | number, unknown>)[part],
		value,
	);
}

const run = (op: string, input: Record<string, unknown>) =>
	createOutreachOperation(op as OutreachOperationId)(
		context(),
		// `never` because each case's input is checked by the operation's own schema at run time.
		input as never,
	);

beforeEach(() => {
	sent = [];
});
afterEach(() => jest.restoreAllMocks());

// `unknown` because each documented body has its own shape.
const REQUESTS: {
	doc: string;
	op: string;
	input: Record<string, unknown>;
	body: unknown;
	note?: string;
}[] = [
	{
		doc: 'api/making-requests (line 673)',
		op: 'prospects.create',
		input: {
			attributes: {
				firstName: 'John',
			},
			relationships: {
				account: {
					data: {
						type: 'account',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'prospect',
				attributes: {
					firstName: 'John',
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/making-requests (line 760)',
		op: 'prospects.update',
		input: {
			id: 1,
			attributes: {
				firstName: 'Sal',
			},
			relationships: {
				account: {
					data: null,
				},
			},
		},
		body: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					firstName: 'Sal',
				},
				relationships: {
					account: {
						data: null,
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 36)',
		op: 'accounts.create',
		input: {
			attributes: {
				name: 'Acme',
			},
		},
		body: {
			data: {
				type: 'account',
				attributes: {
					name: 'Acme',
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 103)',
		op: 'prospects.create',
		input: {
			attributes: {
				emails: ['sally.smith@acme.example.com'],
				firstName: 'Sally',
				title: 'CEO',
			},
			relationships: {
				account: {
					data: {
						type: 'account',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'prospect',
				attributes: {
					emails: ['sally.smith@acme.example.com'],
					firstName: 'Sally',
					title: 'CEO',
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 164)',
		op: 'prospects.update',
		input: {
			id: 1,
			attributes: {
				lastName: 'Smith',
			},
			relationships: {
				owner: {
					data: {
						type: 'user',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					lastName: 'Smith',
				},
				relationships: {
					owner: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 239)',
		op: 'sequences.create',
		input: {
			attributes: {
				description: 'Primary Sales Sequence',
				name: 'Primary',
				sequenceType: 'interval',
			},
		},
		body: {
			data: {
				type: 'sequence',
				attributes: {
					description: 'Primary Sales Sequence',
					name: 'Primary',
					sequenceType: 'interval',
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 264)',
		op: 'sequenceSteps.create',
		input: {
			attributes: {
				interval: 120,
				stepType: 'call',
			},
			relationships: {
				sequence: {
					data: {
						type: 'sequence',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'sequenceStep',
				attributes: {
					interval: 120,
					stepType: 'call',
				},
				relationships: {
					sequence: {
						data: {
							type: 'sequence',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 296)',
		op: 'rulesets.create',
		input: {
			attributes: {
				autoResumeOotoProspects: true,
				name: 'Custom Ruleset',
				permitDuplicateProspects: 'onlyIfActive',
			},
		},
		body: {
			data: {
				type: 'ruleset',
				attributes: {
					autoResumeOotoProspects: true,
					name: 'Custom Ruleset',
					permitDuplicateProspects: 'onlyIfActive',
				},
			},
		},
		note: "The guide's create body also carries `id: 1`; a create sends no id.",
	},
	{
		doc: 'api/common-patterns (line 318)',
		op: 'sequences.update',
		input: {
			id: 1,
			relationships: {
				ruleset: {
					data: {
						type: 'ruleset',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'sequence',
				id: 1,
				relationships: {
					ruleset: {
						data: {
							type: 'ruleset',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 356)',
		op: 'snippets.create',
		input: {
			attributes: {
				bodyHtml: '<p>Would you please include in your response ...</p>',
				name: 'Request for Information',
			},
		},
		body: {
			data: {
				type: 'snippet',
				attributes: {
					bodyHtml: '<p>Would you please include in your response ...</p>',
					name: 'Request for Information',
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 443)',
		op: 'sequenceSteps.create',
		input: {
			attributes: {
				interval: 2880,
				stepType: 'auto_email',
			},
			relationships: {
				sequence: {
					data: {
						type: 'sequence',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'sequenceStep',
				attributes: {
					interval: 2880,
					stepType: 'auto_email',
				},
				relationships: {
					sequence: {
						data: {
							type: 'sequence',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 471)',
		op: 'sequenceTemplates.create',
		input: {
			relationships: {
				sequenceStep: {
					data: {
						type: 'sequenceStep',
						id: 1,
					},
				},
				template: {
					data: {
						type: 'template',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'sequenceTemplate',
				relationships: {
					sequenceStep: {
						data: {
							type: 'sequenceStep',
							id: 1,
						},
					},
					template: {
						data: {
							type: 'template',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 503)',
		op: 'templates.create',
		input: {
			attributes: {
				bodyHtml: '<h1>Greetings!</h1>',
				subject: 'Hello prospect',
			},
		},
		body: {
			data: {
				type: 'template',
				attributes: {
					bodyHtml: '<h1>Greetings!</h1>',
					subject: 'Hello prospect',
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 535)',
		op: 'sequenceStates.create',
		input: {
			relationships: {
				prospect: {
					data: {
						type: 'prospect',
						id: 1,
					},
				},
				sequence: {
					data: {
						type: 'sequence',
						id: 1,
					},
				},
				mailbox: {
					data: {
						type: 'mailbox',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'sequenceState',
				relationships: {
					prospect: {
						data: {
							type: 'prospect',
							id: 1,
						},
					},
					sequence: {
						data: {
							type: 'sequence',
							id: 1,
						},
					},
					mailbox: {
						data: {
							type: 'mailbox',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 661)',
		op: 'calls.create',
		input: {
			attributes: {
				answeredAt: '2017-01-01T12:00:15',
				completedAt: '2017-01-01T12:00:00',
				direction: 'outbound',
				outcome: 'completed',
			},
			relationships: {
				prospect: {
					data: {
						type: 'prospect',
						id: 1,
					},
				},
				user: {
					data: {
						type: 'user',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'call',
				attributes: {
					answeredAt: '2017-01-01T12:00:15',
					completedAt: '2017-01-01T12:00:00',
					direction: 'outbound',
					outcome: 'completed',
				},
				relationships: {
					prospect: {
						data: {
							type: 'prospect',
							id: 1,
						},
					},
					user: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 698)',
		op: 'calls.create',
		input: {
			attributes: {
				direction: 'outbound',
				outcome: 'no_answer',
			},
			relationships: {
				prospect: {
					data: {
						type: 'prospect',
						id: 1,
					},
				},
				task: {
					data: {
						type: 'task',
						id: 1,
					},
				},
				user: {
					data: {
						type: 'user',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'call',
				attributes: {
					direction: 'outbound',
					outcome: 'no_answer',
				},
				relationships: {
					prospect: {
						data: {
							type: 'prospect',
							id: 1,
						},
					},
					task: {
						data: {
							type: 'task',
							id: 1,
						},
					},
					user: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 739)',
		op: 'calls.create',
		input: {
			attributes: {
				direction: 'outbound',
				note: 'Meeting Booked!',
				outcome: 'completed',
			},
			relationships: {
				prospect: {
					data: {
						type: 'prospect',
						id: 1,
					},
				},
				task: {
					data: {
						type: 'task',
						id: 1,
					},
					meta: {
						complete: true,
					},
				},
				user: {
					data: {
						type: 'user',
						id: 1,
					},
				},
			},
		},
		body: {
			data: {
				type: 'call',
				attributes: {
					direction: 'outbound',
					note: 'Meeting Booked!',
					outcome: 'completed',
				},
				relationships: {
					prospect: {
						data: {
							type: 'prospect',
							id: 1,
						},
					},
					task: {
						data: {
							type: 'task',
							id: 1,
						},
						meta: {
							complete: true,
						},
					},
					user: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 876)',
		op: 'users.create',
		input: {
			attributes: {
				email: 'foo@bar.com',
				firstName: 'Foo',
				lastName: 'Bar',
			},
		},
		body: {
			data: {
				type: 'user',
				attributes: {
					email: 'foo@bar.com',
					firstName: 'Foo',
					lastName: 'Bar',
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 917)',
		op: 'users.create',
		input: {
			attributes: {
				email: 'foo@bar.com',
				firstName: 'Foo',
				lastName: 'Bar',
			},
			meta: {
				sendInvite: false,
			},
		},
		body: {
			data: {
				type: 'user',
				attributes: {
					email: 'foo@bar.com',
					firstName: 'Foo',
					lastName: 'Bar',
				},
				meta: {
					sendInvite: false,
				},
			},
		},
	},
	{
		doc: 'api/common-patterns (line 957)',
		op: 'complianceRequests.create',
		input: {
			attributes: {
				requester_email: 'admin@example.com',
				request_type: 'Delete',
				object_type: 'Prospect',
				request_object_email: 'prospect_email@example.com',
			},
		},
		body: {
			data: {
				type: 'complianceRequest',
				attributes: {
					requester_email: 'admin@example.com',
					request_type: 'Delete',
					object_type: 'Prospect',
					request_object_email: 'prospect_email@example.com',
				},
			},
		},
	},
	{
		doc: 'api/bulk-api (line 53)',
		op: 'batches.modifyAccounts',
		input: {
			actionParams: {
				filter: {
					id: [1, 2, 3],
				},
			},
			attributes: {
				companyType: 'Public Company',
				custom1: 'edit from bulk',
			},
		},
		body: {
			data: {
				attributes: {
					companyType: 'Public Company',
					custom1: 'edit from bulk',
				},
			},
		},
	},
	{
		doc: 'api/bulk-api (line 273)',
		op: 'imports.importAccounts',
		input: {
			attributes: {
				storageKey: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b',
				recordCount: '123',
				dupeMethod: 'skip',
				mappings: {
					companyName: 'name',
					'<your-CSV-field>': '<outreach-field>',
				},
			},
		},
		body: {
			data: {
				attributes: {
					storageKey: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b',
					recordCount: '123',
					dupeMethod: 'skip',
					mappings: {
						companyName: 'name',
						'<your-CSV-field>': '<outreach-field>',
					},
				},
			},
		},
	},
	{
		doc: 'api/bulk-api (line 379)',
		op: 'imports.bulkUpsert',
		input: {
			attributes: {
				dupeMethod: 'overwrite',
				records: [
					{
						data: {
							id: 1,
							type: 'product',
							attributes: {
								name: 'Candlestick Holder',
								classification: 'Own',
							},
							relationships: {
								owner: {
									data: {
										type: 'user',
										id: 1,
									},
								},
							},
						},
					},
					{
						data: {
							id: 2,
							type: 'product',
							attributes: {
								name: 'Brass Buttons',
								classification: 'Complementary',
							},
							relationships: {
								owner: {
									data: {
										type: 'user',
										id: 1,
									},
								},
							},
						},
					},
				],
			},
		},
		body: {
			data: {
				attributes: {
					dupeMethod: 'overwrite',
					records: [
						{
							data: {
								id: 1,
								type: 'product',
								attributes: {
									name: 'Candlestick Holder',
									classification: 'Own',
								},
								relationships: {
									owner: {
										data: {
											type: 'user',
											id: 1,
										},
									},
								},
							},
						},
						{
							data: {
								id: 2,
								type: 'product',
								attributes: {
									name: 'Brass Buttons',
									classification: 'Complementary',
								},
								relationships: {
									owner: {
										data: {
											type: 'user',
											id: 1,
										},
									},
								},
							},
						},
					],
				},
			},
		},
	},
	{
		doc: 'api/bulk-api (line 407)',
		op: 'imports.bulkUpsert',
		input: {
			attributes: {
				dupeMethod: 'skip',
				records: [
					{
						data: {
							type: 'account',
							attributes: {
								name: 'Fixtures & Furnishings',
							},
							meta: {
								sourceId: '1234',
							},
						},
					},
					{
						data: {
							type: 'account',
							attributes: {
								name: "Ben's Burnishing",
							},
							meta: {
								sourceId: '2345',
							},
						},
					},
				],
			},
		},
		body: {
			data: {
				attributes: {
					dupeMethod: 'skip',
					records: [
						{
							data: {
								type: 'account',
								attributes: {
									name: 'Fixtures & Furnishings',
								},
								meta: {
									sourceId: '1234',
								},
							},
						},
						{
							data: {
								type: 'account',
								attributes: {
									name: "Ben's Burnishing",
								},
								meta: {
									sourceId: '2345',
								},
							},
						},
					],
				},
			},
		},
	},
	{
		doc: 'api/webhooks (line 44)',
		op: 'webhooks.create',
		input: {
			attributes: {
				action: 'completed',
				resource: 'task',
				url: 'https://foo.bar/webhooks',
			},
		},
		body: {
			data: {
				type: 'webhook',
				attributes: {
					action: 'completed',
					resource: 'task',
					url: 'https://foo.bar/webhooks',
					secret: 'whsec-outreach-test-81f2',
				},
			},
		},
		note: "The plugin adds the tenant's stored signing secret (X65).",
	},
	{
		doc: 'api/webhooks (line 161)',
		op: 'webhooks.create',
		input: {
			attributes: {
				action: 'completed',
				resource: 'task',
				payloadVersion: 2,
				url: 'https://foo.bar/webhooks',
			},
		},
		body: {
			data: {
				type: 'webhook',
				attributes: {
					action: 'completed',
					resource: 'task',
					payloadVersion: 2,
					url: 'https://foo.bar/webhooks',
					secret: 'whsec-outreach-test-81f2',
				},
			},
		},
		note: "The plugin adds the tenant's stored signing secret (X65).",
	},
	{
		doc: 'api/custom-objects',
		op: 'customObjects.create',
		input: {
			objectName: 'vehicles',
			attributes: {
				vehicle_name: 'Ford T',
				speed: '45mph',
			},
			relationships: {
				main_driver: {
					data: {
						type: 'prospect',
						id: 4321,
					},
				},
			},
		},
		body: {
			data: {
				type: 'vehicles',
				attributes: {
					vehicle_name: 'Ford T',
					speed: '45mph',
				},
				relationships: {
					main_driver: {
						data: {
							type: 'prospect',
							id: 4321,
						},
					},
				},
			},
		},
	},
	{
		doc: 'api/custom-objects',
		op: 'customObjects.update',
		input: {
			objectName: 'vehicles',
			id: 123456,
			attributes: {
				speed: '117mph',
			},
		},
		body: {
			data: {
				type: 'vehicles',
				id: 123456,
				attributes: {
					speed: '117mph',
				},
			},
		},
	},
];

const RESPONSES: {
	doc: string;
	op: string;
	input: Record<string, unknown>;
	// `unknown` because each documented answer has its own shape.
	answer: unknown;
	path: (string | number)[];
	// `unknown` because the documented field can be any JSON value.
	value: unknown;
}[] = [
	{
		doc: 'api/making-requests (line 41)',
		op: 'prospects.list',
		input: {},
		answer: {
			data: [
				{
					type: 'prospect',
					id: 1,
					attributes: {
						firstName: 'Sally',
						lastName: null,
					},
					relationships: {
						account: {
							data: {
								type: 'account',
								id: 1,
							},
						},
						mailings: {
							links: {
								related:
									'https://api.outreach.io/api/v2/mailings?filter[prospect][id]=1',
							},
						},
					},
				},
			],
		},
		path: ['data', 0, 'attributes', 'firstName'],
		value: 'Sally',
	},
	{
		doc: 'api/making-requests (line 298)',
		op: 'prospects.list',
		input: {
			pageSize: 50,
			count: false,
		},
		answer: {
			data: [],
			links: {
				first: 'https://api.outreach.io/api/v2/prospects?page[size]=50',
				prev: 'https://api.outreach.io/api/v2/prospects?page[size]=50&page[before]=eyJjbiI6IkFwaVYyOjpQcm9zcGVjdHNDb250cm9sbGVyIiwic3AiOm51bGwsInN2IjpbXSwiaWQiOjEzNiwidiI6MX0',
				next: 'https://api.outreach.io/api/v2/prospects?page[size]=50&page[after]=eyJjbiI6IkFwaVYyOjpQcm9zcGVjdHNDb250cm9sbGVyIiwic3AiOm51bGwsInN2IjpbXSwiaWQiOjIyNSwidiI6MX0',
			},
		},
		path: ['links', 'next'],
		value:
			'https://api.outreach.io/api/v2/prospects?page[size]=50&page[after]=eyJjbiI6IkFwaVYyOjpQcm9zcGVjdHNDb250cm9sbGVyIiwic3AiOm51bGwsInN2IjpbXSwiaWQiOjIyNSwidiI6MX0',
	},
	{
		doc: 'api/making-requests (line 374)',
		op: 'prospects.list',
		input: {
			filter: {
				firstName: 'Sally',
			},
			count: true,
		},
		answer: {
			data: [],
			meta: {
				count: 53,
				count_truncated: false,
			},
			links: {},
		},
		path: ['meta', 'count'],
		value: 53,
	},
	{
		doc: 'api/making-requests (line 392)',
		op: 'prospects.list',
		input: {
			count: true,
		},
		answer: {
			data: [],
			meta: {
				count: 0,
				count_truncated: false,
			},
			links: {},
		},
		path: ['meta', 'count'],
		value: 0,
	},
	{
		doc: 'api/making-requests (line 413)',
		op: 'prospects.list',
		input: {
			count: true,
		},
		answer: {
			data: [],
			meta: {
				count: 2000000,
				count_truncated: true,
			},
			links: {},
		},
		path: ['meta', 'count_truncated'],
		value: true,
	},
	{
		doc: 'api/making-requests (line 431)',
		op: 'prospects.list',
		input: {
			count: true,
		},
		answer: {
			data: [],
			meta: {
				count: 0,
				count_truncated: true,
			},
			links: {},
		},
		path: ['meta', 'count_truncated'],
		value: true,
	},
	{
		doc: 'api/making-requests (line 497)',
		op: 'prospects.get',
		input: {
			id: 1,
			include: 'account.owner,stage',
		},
		answer: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					firstName: 'Sally',
					lastName: null,
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
					stage: {
						data: {
							type: 'stage',
							id: 1,
						},
					},
				},
			},
			included: [
				{
					type: 'account',
					id: 1,
					attributes: {
						domain: 'www.acme.example.com',
						name: 'Acme',
					},
					relationships: {},
				},
				{
					type: 'stage',
					id: 1,
					attributes: {
						name: 'Initial',
						order: 1,
					},
					relationships: {},
				},
				{
					type: 'user',
					id: 1,
					attributes: {
						email: 'test-user@example.com',
					},
					relationships: {},
				},
			],
		},
		path: ['included', 0, 'type'],
		value: 'account',
	},
	{
		doc: 'api/making-requests (line 588)',
		op: 'prospects.get',
		input: {
			id: 1,
			include: 'account,stage',
			fields: {
				account: 'name',
				stage: 'name',
			},
		},
		answer: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					firstName: 'Sally',
					lastName: null,
				},
			},
			included: [
				{
					type: 'account',
					id: 1,
					attributes: {
						name: 'Acme',
					},
				},
				{
					type: 'stage',
					id: 1,
					attributes: {
						name: 'Initial',
					},
				},
			],
		},
		path: ['included', 1, 'attributes', 'name'],
		value: 'Initial',
	},
	{
		doc: 'api/making-requests (line 630)',
		op: 'prospects.get',
		input: {
			id: 1,
			include: 'owner',
			fields: {
				user: 'firstName,lastName',
			},
		},
		answer: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					firstName: 'Sally',
					lastName: null,
				},
			},
			included: [
				{
					type: 'user',
					id: 1,
					attributes: {
						firstName: 'Amelia',
						lastName: 'Estevez',
					},
				},
			],
		},
		path: ['included', 0, 'attributes', 'lastName'],
		value: 'Estevez',
	},
	{
		doc: 'api/making-requests (line 695)',
		op: 'prospects.create',
		input: {
			attributes: {
				firstName: 'John',
			},
		},
		answer: {
			data: {
				type: 'prospect',
				id: 2,
				attributes: {
					firstName: 'John',
					lastName: null,
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
				},
			},
		},
		path: ['data', 'id'],
		value: 2,
	},
	{
		doc: 'api/common-patterns (line 58)',
		op: 'accounts.create',
		input: {
			attributes: {
				name: 'Acme',
			},
		},
		answer: {
			data: {
				type: 'account',
				id: 1,
				attributes: {
					createdAt: '2017-01-01T00:00:00',
					name: 'Acme',
					updatedAt: '2017-01-01T00:00:00',
				},
				relationships: {
					prospects: {
						links: {
							related:
								'https://api.outreach.io/api/v2/prospects?filter[account][id]=1',
						},
					},
				},
			},
		},
		path: ['data', 'attributes', 'name'],
		value: 'Acme',
	},
	{
		doc: 'api/common-patterns (line 127)',
		op: 'prospects.create',
		input: {
			attributes: {
				firstName: 'Sally',
			},
		},
		answer: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					createdAt: '2017-01-01T00:00:00',
					emails: ['sally.smith@acme.example.com'],
					firstName: 'Sally',
					lastName: 'Smith',
					title: 'CEO',
					updatedAt: '2017-01-01T00:00:00',
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
				},
			},
		},
		path: ['data', 'attributes', 'title'],
		value: 'CEO',
	},
	{
		doc: 'api/common-patterns (line 187)',
		op: 'prospects.update',
		input: {
			id: 1,
			attributes: {
				lastName: 'Smith',
			},
		},
		answer: {
			data: {
				type: 'prospect',
				id: 1,
				attributes: {
					createdAt: '2017-01-01T00:00:00',
					emails: ['sally.smith@acme.example.com'],
					firstName: 'Sally',
					lastName: 'Smith',
					title: 'CEO',
					updatedAt: '2017-01-01T01:00:00',
				},
				relationships: {
					account: {
						data: {
							type: 'account',
							id: 1,
						},
					},
					owner: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
		path: ['data', 'attributes', 'lastName'],
		value: 'Smith',
	},
	{
		doc: 'api/common-patterns (line 371)',
		op: 'snippets.create',
		input: {
			attributes: {
				name: 'Request for Information',
			},
		},
		answer: {
			data: {
				type: 'snippet',
				id: 1,
				attributes: {
					bodyHtml: '<p>Would you please include in your response ...</p>',
					name: 'Request for Information',
				},
				relationships: {
					owner: {
						data: {
							type: 'user',
							id: 1,
						},
					},
				},
			},
		},
		path: ['data', 'relationships', 'owner', 'data', 'id'],
		value: 1,
	},
	{
		doc: 'api/common-patterns (line 396)',
		op: 'templates.get',
		input: {
			id: 1,
		},
		answer: {
			data: {
				type: 'template',
				id: 1,
				attributes: {
					bodyHtml: "<p>I'd like to introduce you to our new product...",
					ccRecipients: ['product@company.example.com'],
					name: 'Product Announcement',
				},
				relationships: {
					mailings: {
						links: {
							related:
								'https://api.outreach.io/api/v2/mailings?filter[template][id]=1',
						},
					},
					owner: {
						data: {
							type: 'user',
							id: 1,
						},
					},
					sequenceTemplates: {
						links: {
							related:
								'https://api.outreach.io/api/v2/sequenceTemplates?filter[template][id]=1',
						},
					},
					tasks: {
						links: {
							related:
								'https://api.outreach.io/api/v2/tasks?filter[template][id]=1',
						},
					},
				},
			},
		},
		path: ['data', 'attributes', 'name'],
		value: 'Product Announcement',
	},
	{
		doc: 'api/common-patterns (line 566)',
		op: 'sequenceStates.create',
		input: {
			relationships: {
				prospect: {
					data: {
						type: 'prospect',
						id: 1,
					},
				},
			},
		},
		answer: {
			data: {
				type: 'sequenceState',
				id: 1,
				attributes: {
					createdAt: '2017-01-01T00:00:00',
					state: 'active',
					stateChangedAt: '2017-01-01T00:00:00',
					updatedAt: '2017-01-01T00:00:00',
				},
				relationships: {
					prospect: {
						data: {
							type: 'prospect',
							id: 1,
						},
					},
					sequence: {
						data: {
							type: 'sequence',
							id: 1,
						},
					},
					sequenceStep: {
						data: {
							type: 'sequenceStep',
							id: 1,
						},
					},
					mailbox: {
						data: {
							type: 'mailbox',
							id: 1,
						},
					},
				},
			},
		},
		path: ['data', 'attributes', 'state'],
		value: 'active',
	},
	{
		doc: 'api/common-patterns (line 796)',
		op: 'events.list',
		input: {
			sort: '-updatedAt',
		},
		answer: {
			data: [
				{
					type: 'event',
					id: 1,
					attributes: {
						createdAt: '2017-01-01T00:00:00',
						name: 'prospect_updated',
						updatedAt: '2017-01-01T00:00:00',
					},
				},
			],
		},
		path: ['data', 0, 'attributes', 'name'],
		value: 'prospect_updated',
	},
	{
		doc: 'api/common-patterns (line 835)',
		op: 'prospects.list',
		input: {
			fields: {
				prospect: 'clickCount,openCount,replyCount',
			},
		},
		answer: {
			data: [
				{
					type: 'prospect',
					id: 1,
					attributes: {
						clickCount: 2,
						openCount: 9,
						replyCount: 1,
					},
				},
			],
		},
		path: ['data', 0, 'attributes', 'openCount'],
		value: 9,
	},
	{
		doc: 'api/common-patterns (line 892)',
		op: 'users.create',
		input: {
			attributes: {
				email: 'new.rep@northwind.example',
			},
		},
		answer: {
			data: {
				type: 'user',
				id: 1,
				attributes: {
					email: 'foo@bar.com',
					firstName: 'Foo',
					lastName: 'Bar',
				},
			},
		},
		path: ['data', 'id'],
		value: 1,
	},
	{
		doc: 'api/common-patterns (line 974)',
		op: 'complianceRequests.create',
		input: {
			attributes: {
				requester_email: 'privacy@northwind.example',
				request_type: 'Delete',
				object_type: 'Prospect',
				request_object_email: 'sally.ng@northwind.example',
			},
		},
		answer: {
			data: {
				batch_compliance_request_id: 'f98711fe-8a03-48b9-91d3-0f7994e999cc',
			},
		},
		path: ['data', 'batch_compliance_request_id'],
		value: 'f98711fe-8a03-48b9-91d3-0f7994e999cc',
	},
	{
		doc: 'api/bulk-api (line 73)',
		op: 'batches.modifyAccounts',
		input: {
			actionParams: {
				filter: {
					id: [1, 2, 3],
				},
			},
			attributes: {
				companyType: 'Public Company',
			},
		},
		answer: {
			data: {
				type: 'batch',
				id: 1156,
				attributes: {
					action: 'bulk_modify',
					canceledAt: null,
					confirmCount: 2,
					confirmedAt: null,
					confirmedCountRequired: null,
					contextId: 0,
					contextType: '',
					createdAt: '1701880061',
					failures: 0,
					finishedAt: null,
					pending: 0,
					startedAt: null,
					state: 'pending',
					summary: null,
					total: 0,
					updatedAt: '1701880061',
				},
				relationships: {
					batchItems: {
						links: {
							related:
								'https://api.outreach.io/api/v2/batchItems?filter%5Bbatch%5D%5Bid%5D=1156',
						},
					},
				},
				links: {
					self: 'https://api.outreach.io/api/v2/batches/1156',
				},
			},
		},
		path: ['data', 'attributes', 'action'],
		value: 'bulk_modify',
	},
	{
		doc: 'api/bulk-api (line 139)',
		op: 'batches.get',
		input: {
			id: 1156,
		},
		answer: {
			data: {
				type: 'batch',
				id: 1156,
				attributes: {
					confirmCount: 2,
					confirmedCountRequired: true,
					state: 'confirming',
				},
			},
		},
		path: ['data', 'attributes', 'state'],
		value: 'confirming',
	},
	{
		doc: 'api/bulk-api (line 198)',
		op: 'imports.generateUploadLink',
		input: {},
		answer: {
			data: {
				type: 'upload',
				attributes: {
					storageKey: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b2',
					uploadUrl:
						'https://outreachimportsdata-us-east-2.s3.us-east-2.amazonaws.com/bento/folder1/folder2/folder3/data.csv?X-Amz-Algorithm=AWS4-HMAC-SHA256&otherParams...',
					uploadHeaders: [
						{
							key: 'content-type',
							value: 'text/csv',
						},
						{
							key: 'if-none-match',
							value: '*',
						},
					],
				},
			},
		},
		path: ['data', 'attributes', 'storageKey'],
		value: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b2',
	},
	{
		doc: 'api/bulk-api (line 244)',
		op: 'imports.validateUpload',
		input: {
			actionParams: {
				storageKey: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b',
				hash: 'abcde',
			},
		},
		answer: {
			data: {
				type: 'validateUpload',
				attributes: {
					headerValue: [
						{
							value: 'object name',
							header: 'name',
						},
					],
					recordCount: '123',
				},
			},
		},
		path: ['data', 'attributes', 'recordCount'],
		value: '123',
	},
	{
		doc: 'api/bulk-api (line 303)',
		op: 'imports.importAccounts',
		input: {
			attributes: {
				storageKey: 'adfaaf30-4514-49ff-ac0f-0c5bafb918b',
				recordCount: '123',
				dupeMethod: 'skip',
				mappings: {
					companyName: 'name',
				},
			},
		},
		answer: {
			data: {
				type: 'import',
				id: 639,
				attributes: {
					createdAt: '2024-03-07T13:21:47.000Z',
					dupeMethod: 'skip',
					dupes: 0,
					errorReason: null,
					externalId: null,
					externalName: null,
					externalType: null,
					failures: 0,
					fileName: 'account.csv',
					fileSize: null,
					frequency: 'once',
					loadFromPlugin: false,
					mappings: {
						Id: 'id',
						Title: 'title',
					},
					pluginId: null,
					prospectOwnerId: null,
					recurring: false,
					reportInstanceId: null,
					scheduledAt: null,
					source: null,
					stageId: null,
					state: 'progressing',
					stateChangedAt: '2024-03-07T13:21:49.000Z',
					syncedUntil: null,
					timeZone: null,
					total: 1,
					type: 'ImportAccount::Csv',
					updatedAt: '2024-03-07T13:21:49.000Z',
				},
			},
		},
		path: ['data', 'id'],
		value: 639,
	},
	{
		doc: 'api/bulk-api (line 430)',
		op: 'batchItems.list',
		input: {
			filter: {
				batch: {
					id: 1156,
				},
			},
		},
		answer: {
			data: [
				{
					type: 'batchItem',
					id: 101,
					attributes: {
						data: '{"data":{"type":"account","attributes":{"name":"Fixtures & Furnishings"}},"meta":{"sourceId":"1234"}}',
						itemId: 1,
					},
				},
				{
					type: 'batchItem',
					id: 102,
					attributes: {
						data: '{"data":{"type":"account","attributes":{"name":"Ben\'s Burnishing"}},"meta":{"sourceId":"2345"}}',
						itemId: 2,
					},
				},
			],
		},
		path: ['data', 1, 'attributes', 'itemId'],
		value: 2,
	},
	{
		doc: 'api/webhooks (line 60)',
		op: 'webhooks.create',
		input: {
			attributes: {
				action: 'completed',
				resource: 'task',
				url: 'https://foo.bar/webhooks',
			},
		},
		answer: {
			data: {
				type: 'webhook',
				id: 1,
				attributes: {
					action: 'completed',
					active: true,
					cleanupToken: 'eyJh....',
					createdAt: '2025-10-21T22:54:57.000Z',
					creatorAppId: '<client id>',
					creatorAppName: '<integration name>',
					disabledReason: null,
					disabledSince: null,
					disabledUntil: null,
					payloadVersion: 1,
					resource: 'task',
					secret: 'abcd1234',
					updatedAt: '2025-10-21T22:54:57.000Z',
					url: 'https://foo.bar/webhooks',
				},
			},
		},
		path: ['data', 'attributes', 'url'],
		value: 'https://foo.bar/webhooks',
	},
	{
		doc: 'api/custom-objects',
		op: 'customObjects.list',
		input: {
			objectName: 'vehicles',
		},
		answer: {
			data: [
				{
					type: 'vehicles',
					id: 123456,
					attributes: {
						createdAt: '2024-07-25T13:18:30.736332Z',
						vehicle_name: 'DeLorean',
						speed: '130mph',
						updatedAt: '2024-07-25T13:18:30.736332Z',
					},
					relationships: {
						main_driver: {
							data: {
								type: 'prospect',
								id: 123,
							},
						},
					},
					links: {
						self: 'https://api.outreach-staging.com/api/v2/customObjects/vehicles/123456',
					},
				},
			],
			meta: {
				count: 10,
				count_truncated: false,
			},
			links: {
				first:
					'https://api.outreach-staging.com/api/v2/customObjects/vehicles?page%5Bsize%5D=50',
				next: 'https://api.outreach-staging.com/api/v2/customObjects/vehicles?page%5Bafter%5D=Wzk3Mjc1XQ%3D%3D&page%5Bsize%5D=50',
			},
		},
		path: ['data', 0, 'attributes', 'vehicle_name'],
		value: 'DeLorean',
	},
	{
		doc: 'api/custom-objects',
		op: 'customObjects.get',
		input: {
			objectName: 'vehicles',
			id: 123456,
			include: 'main_driver',
		},
		answer: {
			data: {
				type: 'vehicles',
				id: 123456,
				attributes: {
					createdAt: '2024-07-25T13:18:30.736332Z',
					vehicle_name: 'DeLorean',
					speed: '117mph',
					updatedAt: '2024-07-25T13:18:30.736332Z',
				},
				relationships: {
					main_driver: {
						data: {
							type: 'prospect',
							id: 123,
						},
					},
					brand: {
						data: {
							type: 'vehicle_brands',
							id: 1,
						},
					},
				},
				links: {
					self: 'https://api.outreach-staging.com/api/v2/customObjects/vehicles/123456',
				},
			},
			included: [
				{
					type: 'prospect',
					id: 123,
					attributes: {
						name: 'John',
					},
				},
			],
		},
		path: ['included', 0, 'attributes', 'name'],
		value: 'John',
	},
	{
		doc: 'api/custom-objects',
		op: 'schema.get',
		input: {},
		answer: {
			$schema: 'http://json-schema.org/draft-07/hyper-schema#',
			definitions: {
				account: {
					$schema: 'http://json-schema.org/draft-07/hyper-schema#',
					definitions: {
						name: {
							filterable: true,
							sortable: true,
							type: 'string',
						},
					},
					stability: 'prototype',
					type: 'object',
				},
				myCustomObject: {
					$schema: 'http://json-schema.org/draft-07/hyper-schema#',
					definitions: {
						my_object_name: {
							filterable: true,
							sortable: true,
							type: 'string',
						},
					},
					stability: 'prototype',
					type: 'object',
				},
			},
		},
		path: ['definitions', 'myCustomObject', 'stability'],
		value: 'prototype',
	},
	{
		doc: 'openapi.json info.description, Custom field types',
		op: 'schema.customFields',
		input: {},
		answer: {
			data: [
				{
					type: 'prospect',
					meta: {
						validations: {
							custom1: {
								type: 'inclusion',
								required: false,
								label: 'Region',
								definition: ['EMEA', 'AMER'],
							},
							custom2: {
								type: 'currency',
								required: true,
								label: 'Deal size',
								definition: 'USD',
							},
						},
					},
				},
			],
		},
		path: ['data', 0, 'meta', 'validations', 'custom1', 'definition', 1],
		value: 'AMER',
	},
];

const ERRORS: {
	doc: string;
	status: number;
	op: string;
	input: Record<string, unknown>;
	// `unknown` because each documented error body has its own shape.
	answer: unknown;
	message: string;
}[] = [
	{
		doc: 'api/making-requests (line 10)',
		status: 415,
		op: 'prospects.list',
		input: {},
		answer: {
			errors: [
				{
					id: 'unsupportedMediaType',
					title: 'Unsupported Media Type',
					details:
						"Expected Content-Type header to be 'application/vnd.api+json'.",
				},
			],
		},
		message:
			"Outreach 415: unsupportedMediaType: Expected Content-Type header to be 'application/vnd.api+json'.",
	},
	{
		doc: 'api/making-requests (line 462)',
		status: 404,
		op: 'prospects.get',
		input: {
			id: 1,
		},
		answer: {
			errors: [
				{
					id: 'resourceNotFound',
					title: 'Resource Not Found',
					detail: "Could not find 'prospect' with ID '1'.",
				},
			],
		},
		message:
			"Outreach 404: resourceNotFound: Could not find 'prospect' with ID '[REDACTED]'.",
	},
	{
		doc: 'api/making-requests (line 725)',
		status: 422,
		op: 'accounts.create',
		input: {
			attributes: {
				domain: 'acme.example',
			},
		},
		answer: {
			errors: [
				{
					id: 'validationError',
					title: 'Validation Error',
					detail: "Name can't be blank.",
					source: {
						pointer: '/data/attributes/name',
					},
				},
			],
		},
		message:
			"Outreach 422: validationError: /data/attributes/name: Name can't be blank.",
	},
	{
		doc: 'api/getting-started (line 158)',
		status: 403,
		op: 'prospects.list',
		input: {},
		answer: {
			errors: [
				{
					id: 'unauthorizedOauthScope',
					title: 'Unauthorized OAuth Scope',
					detail:
						"Your authorization does not include the required scope 'prospects.read'.",
				},
			],
		},
		message:
			"Outreach 403: unauthorizedOauthScope: Your authorization does not include the required scope 'prospects.read'.",
	},
	{
		doc: 'api/getting-started (line 179)',
		status: 403,
		op: 'prospects.list',
		input: {},
		answer: {
			errors: [
				{
					id: 'unauthorizedRequest',
					title: 'Unauthorized Request',
					detail: 'You are not authorized to perform that request.',
				},
			],
		},
		message:
			'Outreach 403: unauthorizedRequest: You are not authorized to perform that request.',
	},
	{
		doc: 'api/getting-started (line 199)',
		status: 503,
		op: 'prospects.list',
		input: {},
		answer: {
			errors: [
				{
					id: 'scheduledServerMaintenance',
					title: 'Scheduled Server Maintenance',
					detail:
						'Scheduled server maintenance is under way; please try again at 2017-01-01T00:00:00',
				},
			],
		},
		message:
			'Outreach 503: scheduledServerMaintenance: Scheduled server maintenance is under way; please try again at 2017-01-01T00:00:00',
	},
];

describe('request bodies from the guides', () => {
	it('covers 28 documented requests', () => {
		expect(REQUESTS).toHaveLength(28);
	});

	it.each(REQUESTS.map((c) => [`${c.op} (${c.doc})`, c] as const))(
		'%s sends the documented document',
		async (_name, c) => {
			answer(201, { data: { type: 'x', id: 1 } });
			await run(c.op, c.input);
			expect(sent).toHaveLength(1);
			expect(sent[0]?.body).toEqual(c.body);
		},
	);
});

describe('answers from the guides', () => {
	it('covers 31 documented answers', () => {
		expect(RESPONSES).toHaveLength(31);
	});

	it.each(RESPONSES.map((c) => [`${c.op} (${c.doc})`, c] as const))(
		'%s parses and keeps the documented field',
		async (_name, c) => {
			answer(200, c.answer);
			const result = await run(c.op, c.input);
			expect(at(result, c.path)).toEqual(c.value);
		},
	);

	it('drops the webhook secret and cleanup token from the documented create answer', async () => {
		const c = RESPONSES.find((r) => r.op === 'webhooks.create');
		answer(200, c?.answer);
		const result = await run('webhooks.create', c?.input ?? {});
		expect(JSON.stringify(c?.answer)).toContain('cleanupToken');
		expect(JSON.stringify(result)).not.toContain('cleanupToken');
	});
});

describe('errors from the guides (Y10)', () => {
	it.each(ERRORS.map((c) => [`${c.status} (${c.doc})`, c] as const))(
		'%s keeps the documented reason',
		async (_name, c) => {
			answer(c.status, c.answer);
			const error = await run(c.op, c.input).catch((caught: unknown) => caught);
			expect(error).toBeInstanceOf(ApiError);
			expect((error as ApiError).status).toBe(c.status);
			expect((error as ApiError).message).toBe(c.message);
			expect(sent).toHaveLength(1);
		},
	);
});
