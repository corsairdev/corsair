import { request } from 'corsair/http';
import type { SenderContext } from './context';
import * as endpoints from './endpoints';
import { SENDER_ROUTES } from './endpoints/operations';
import type { SenderOperationId } from './endpoints/types';
import { EndpointOutputSchemas } from './endpoints/types';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));
jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(),
}));

const mockRequest = jest.mocked(request);

function context(): SenderContext & {
	db: Record<string, { upsertByEntityId: jest.Mock }>;
} {
	const db: Record<string, { upsertByEntityId: jest.Mock }> = {};
	for (const table of [
		'campaigns',
		'fields',
		'groups',
		'segments',
		'transactionalCampaigns',
		'webhooks',
		'workflows',
	]) {
		db[table] = { upsertByEntityId: jest.fn().mockResolvedValue(undefined) };
	}
	return {
		key: 'test_key_123',
		database: {},
		db,
	} as unknown as SenderContext & {
		db: Record<string, { upsertByEntityId: jest.Mock }>;
	};
}

type Case = {
	id: SenderOperationId;
	fn: keyof typeof endpoints;
	method: string;
	input: Record<string, unknown>;
	path: string;
	query: Record<string, unknown>;
	body: Record<string, unknown> | null;
	response: unknown;
};

/** One case per operation: the documented example response, a sample input and the request it must make. Generated. */
const CASES: Case[] = [
	{
		id: 'subscribers.list',
		fn: 'subscribersList',
		method: 'GET',
		input: {
			limit: 10,
		},
		path: '/v2/subscribers',
		query: {
			limit: 10,
		},
		body: null,
		response: {
			data: [
				{
					id: 'o2lk68Y',
					email: 'person@example.com',
					firstname: 'Sender',
					lastname: 'Support',
					phone: '+370XXXXXXXX',
					phone_country: {
						phone_code: 370,
						country_code: 'LT',
					},
					created: '2021-04-08 11:06:34',
					status: {
						email: 'unsubscribed',
						temail: 'active',
					},
					bounced_at: null,
					unsubscribed_at: null,
					location: null,
					subscriber_tags: [
						{
							id: 'eZVD4w',
							title: 'Test group',
						},
						{
							id: 'b2vAR1',
							title: 'My Renamed Group',
						},
					],
					columns: {
						bDqoKd: 1,
						avAlVe: 'Support',
						dwBVJb: 'Sender',
					},
				},
			],
			links: {
				first: 'https://api.sender.net/v2/subscribers?page=1',
				last: 'https://api.sender.net/v2/subscribers?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/subscribers?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/subscribers',
				per_page: 10,
				to: 1,
				total: 1,
			},
			has_more_not_deleted_subscribers: true,
		},
	},
	{
		id: 'subscribers.get',
		fn: 'subscribersGet',
		method: 'GET',
		input: {
			subscriber: 'o2lk68Y',
		},
		path: '/v2/subscribers/o2lk68Y',
		query: {},
		body: null,
		response: {
			data: {
				id: 'o2lk68Y',
				email: 'person@example.com',
				firstname: 'Sender',
				lastname: 'Support',
				phone: '+370XXXXXXXX',
				phone_country: {
					phone_code: 370,
					country_code: 'LT',
				},
				created: '2021-04-08 11:06:34',
				location: null,
				status: {
					email: 'unsubscribed',
					temail: 'active',
				},
				ip_address: null,
				subscriber_tags: [
					{
						id: 'eZVD4w',
						title: 'Test group',
					},
					{
						id: 'b2vAR1',
						title: 'My Renamed Group',
					},
				],
				columns: [
					{
						id: 'bDqoKd',
						title: 'test num',
						type: 'number',
						default: true,
						value: 1,
					},
					{
						id: 'avAlVe',
						title: 'First name',
						type: 'text',
						default: true,
						value: 'Support',
					},
				],
			},
		},
	},
	{
		id: 'subscribers.create',
		fn: 'subscribersCreate',
		method: 'POST',
		input: {
			email: 'person@example.com',
			firstname: 'Test',
			groups: ['eZVD4w'],
			trigger_automation: false,
		},
		path: '/v2/subscribers',
		query: {},
		body: {
			email: 'person@example.com',
			firstname: 'Test',
			groups: ['eZVD4w'],
			trigger_automation: false,
		},
		response: {
			success: true,
			message: [],
			data: {
				id: 'o2lk68Y',
				email: 'person@example.com',
				firstname: 'Sender',
				lastname: 'Support',
				phone: '+370XXXXXXXX',
				phone_country: {
					phone_code: 370,
					country_code: 'LT',
				},
				created: '2021-04-08 11:06:34',
				location: null,
				status: {
					email: 'active',
					temail: 'active',
				},
				ip_address: null,
				subscriber_tags: [
					{
						id: 'eZVD4w',
						title: 'Test group',
					},
					{
						id: 'b2vAR1',
						title: 'My Renamed Group',
					},
				],
				columns: [
					{
						id: 'bDqoKd',
						title: 'test num',
						type: 'number',
						default: true,
						value: 1,
					},
					{
						id: 'avAlVe',
						title: 'First name',
						type: 'text',
						default: true,
						value: 'Support',
					},
				],
				sms_campaign: {
					sent_count: 0,
					clicked_count: 0,
					delivered_count: 0,
					failed_count: 0,
					unsubscribed_at: null,
					unsubscribed: 0,
				},
				email_campaign: {
					sent_count: 4,
					opened_count: 0,
					clicked_count: 0,
					unsubscribed: 0,
					bounced: 0,
					spam_reported: 0,
				},
			},
		},
	},
	{
		id: 'subscribers.update',
		fn: 'subscribersUpdate',
		method: 'PATCH',
		input: {
			subscriber: 'o2lk68Y',
			lastname: 'Tester',
		},
		path: '/v2/subscribers/o2lk68Y',
		query: {},
		body: {
			lastname: 'Tester',
		},
		response: {
			success: true,
			message: 'Success',
			data: [],
		},
	},
	{
		id: 'subscribers.delete',
		fn: 'subscribersDelete',
		method: 'DELETE',
		input: {
			subscribers: ['person@example.com'],
		},
		path: '/v2/subscribers',
		query: {},
		body: {
			subscribers: ['person@example.com'],
		},
		response: {
			message: 'Selected subscribers will be deleted shortly',
			delete_instance: 'instance_reference_id',
		},
	},
	{
		id: 'subscribers.events',
		fn: 'subscribersEvents',
		method: 'GET',
		input: {
			subscriber: 'o2lk68Y',
			actions: ['got'],
		},
		path: '/v2/subscribers/o2lk68Y/events',
		query: {
			actions: '["got"]',
		},
		body: null,
		response: {
			email: {
				got: [
					{
						campaign_id: 'bojJ7k',
						subscriber_id: 'o2lk68Y',
						title: 'Example email subject',
						created_at: '2021-05-12 05:09:29',
					},
					{
						campaign_id: 'bkrXzE',
						subscriber_id: 'o2lk68Y',
						title: 'Follow up campaign example subject',
						created_at: '2021-05-11 10:46:15',
					},
				],
			},
			sms: [],
			temail: {
				sent: [],
			},
			sms_campaign: {
				sent_count: 0,
				clicked_count: 0,
				delivered_count: 0,
				failed_count: 0,
				unsubscribed_at: null,
				unsubscribed: 0,
			},
			email_campaign: {
				sent_count: 4,
				opened_count: 0,
				clicked_count: 0,
				unsubscribed: 0,
				bounced: 0,
				spam_reported: 0,
			},
		},
	},
	{
		id: 'subscribers.addToGroup',
		fn: 'subscribersAddToGroup',
		method: 'POST',
		input: {
			groupId: 'eZVD4w',
			subscribers: ['person@example.com'],
			trigger_automation: false,
		},
		path: '/v2/subscribers/groups/eZVD4w',
		query: {},
		body: {
			subscribers: ['person@example.com'],
			trigger_automation: false,
		},
		response: {
			success: true,
			message: {
				subscribers_added_to_group: ['person@example.com'],
				non_existing_subscribers: ['person@example.com'],
			},
		},
	},
	{
		id: 'subscribers.removeFromGroup',
		fn: 'subscribersRemoveFromGroup',
		method: 'DELETE',
		input: {
			groupId: 'eZVD4w',
			subscribers: ['person@example.com'],
		},
		path: '/v2/subscribers/groups/eZVD4w',
		query: {},
		body: {
			subscribers: ['person@example.com'],
		},
		response: {
			success: true,
			message: 'Removed tag',
		},
	},
	{
		id: 'subscribers.removePhone',
		fn: 'subscribersRemovePhone',
		method: 'DELETE',
		input: {
			id: 'o2lk68Y',
		},
		path: '/v2/subscribers/o2lk68Y/remove_phone',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Subscriber phone removed',
		},
	},
	{
		id: 'groups.list',
		fn: 'groupsList',
		method: 'GET',
		input: {},
		path: '/v2/groups',
		query: {},
		body: null,
		response: {
			data: [
				{
					id: 'b2vAR1',
					title: 'My Renamed Group',
					recipient_count: 4,
					active_subscribers: 2,
					unsubscribed_count: 1,
					bounced_count: 1,
					phone_count: 1,
					active_phone_count: 1,
					account_id: 'eEqqve',
					user_id: 'egp79a',
					created: '2021-05-11 08:38:19',
					modified: '2023-09-07 04:47:43',
					is_recalculating_subscribers: false,
				},
				{
					id: 'elxJK6',
					title: 'My Test Group',
					recipient_count: 6,
					active_subscribers: 4,
					unsubscribed_count: 1,
					bounced_count: 1,
					phone_count: 1,
					active_phone_count: 1,
					account_id: 'eEqqve',
					user_id: 'egp79a',
					created: '2022-06-02 09:56:05',
					modified: '2023-09-07 04:43:57',
					is_recalculating_subscribers: false,
				},
			],
			links: {
				first: 'https://api.sender.net/v2/groups?page=1',
				last: 'https://api.sender.net/v2/groups?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/groups?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/groups',
				per_page: 10,
				to: 2,
				total: 2,
			},
		},
	},
	{
		id: 'groups.get',
		fn: 'groupsGet',
		method: 'GET',
		input: {
			id: 'elxJK6',
		},
		path: '/v2/groups/elxJK6',
		query: {},
		body: null,
		response: {
			data: {
				id: 'elxJK6',
				title: 'My Test Group',
				recipient_count: 6,
				active_subscribers: 4,
				unsubscribed_count: 1,
				bounced_count: 1,
				phone_count: 1,
				active_phone_count: 1,
				account_id: 'eEqqve',
				user_id: 'egp79a',
				created: '2022-06-02 09:56:05',
				modified: '2023-09-07 04:43:57',
				is_recalculating_subscribers: false,
			},
		},
	},
	{
		id: 'groups.create',
		fn: 'groupsCreate',
		method: 'POST',
		input: {
			title: 'corsair-plugin-test',
		},
		path: '/v2/groups',
		query: {},
		body: {
			title: 'corsair-plugin-test',
		},
		response: {
			success: true,
			message: 'Success',
			data: {
				id: 'elxJK6',
				title: 'My Test Group',
				recipient_count: 0,
				active_subscribers: 0,
				opens_rate: 0,
				click_rate: 0,
				unsubscribed_count: 0,
				bounced_count: 0,
				phone_count: 0,
				active_phone_count: 0,
				account_id: 'eEqqve',
				user_id: 'egp79a',
				created: '2022-06-02 09:56:05',
				modified: null,
			},
		},
	},
	{
		id: 'groups.update',
		fn: 'groupsUpdate',
		method: 'PATCH',
		input: {
			id: 'elxJK6',
			title: 'renamed',
		},
		path: '/v2/groups/elxJK6',
		query: {},
		body: {
			title: 'renamed',
		},
		response: {
			success: true,
			message: 'Group updated!',
		},
	},
	{
		id: 'groups.delete',
		fn: 'groupsDelete',
		method: 'DELETE',
		input: {
			id: 'elxJK6',
		},
		path: '/v2/groups/elxJK6',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Group deleted',
		},
	},
	{
		id: 'groups.subscribers',
		fn: 'groupsSubscribers',
		method: 'GET',
		input: {
			id: 'b2vAR1',
			page: 2,
		},
		path: '/v2/groups/b2vAR1/subscribers',
		query: {
			page: 2,
		},
		body: null,
		response: {
			data: [
				{
					id: '2kprMB1',
					email: 'person@example.com',
					firstname: 'Joe',
					lastname: 'Doe',
					phone: '+370XXXXXXXX',
					phone_country: null,
					created: '2021-05-12 01:12:41',
					status: {
						email: 'active',
					},
					bounced_at: null,
					unsubscribed_at: null,
					location: null,
					subscriber_tags: [
						{
							id: 'b2vAR1',
							title: 'My Renamed Group',
						},
					],
					columns: {
						avAlVe: 'Joe',
						dwBVJb: 'Doe',
					},
				},
			],
			links: {
				first: 'https://api.sender.net/v2/groups/b2vAR1/subscribers?page=1',
				last: 'https://api.sender.net/v2/groups/b2vAR1/subscribers?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/groups/b2vAR1/subscribers?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/groups/b2vAR1/subscribers',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'segments.list',
		fn: 'segmentsList',
		method: 'GET',
		input: {},
		path: '/v2/segments',
		query: {},
		body: null,
		response: {
			data: [
				{
					id: 'elY9Ma',
					account_id: 'eEqqve',
					name: 'First segment',
					conditions: [
						{
							type: 'tag',
							operator: 'have',
							operand: [
								{
									id: 'eZVD4w',
									title: 'Test group',
									recipient_count: 2,
									active_subscribers: 2,
									opens_rate: 0,
									click_rate: 0,
									unsubscribed_count: 0,
									bounced_count: 0,
									account_id: 'eEqqve',
									user_id: 'egp79a',
									created: '2021-05-11 15:37:45',
									modified: null,
								},
							],
							operators: [
								{
									id: 'have',
									'operand-view': 'tag-select',
									title: 'Belongs to',
								},
								{
									id: 'not-have',
									'operand-view': 'tag-select',
									title: 'Does not belong to',
								},
							],
							group: '5ae78738-9412-44db-9026-aee1b92fc92a',
							outside_concat: 'and',
							inside_concat: 'and',
						},
					],
					created: '2021-04-30 07:04:51',
					modified: '2021-05-12 05:24:39',
					subscribers: 1,
					phone_count: 1,
					active_subscribers: 0,
					active_phone_count: 0,
				},
			],
			links: {
				first: 'https://api.sender.net/v2/segments?page=1',
				last: 'https://api.sender.net/v2/segments?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/segments?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/segments',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'segments.get',
		fn: 'segmentsGet',
		method: 'GET',
		input: {
			id: 'elY9Ma',
		},
		path: '/v2/segments/elY9Ma',
		query: {},
		body: null,
		response: {
			data: {
				id: 'elY9Ma',
				account_id: 'eEqqve',
				name: 'First segment',
				conditions: [
					{
						type: 'tag',
						operator: 'have',
						operand: [
							{
								id: 'eZVD4w',
								title: 'Test group',
								recipient_count: 2,
								active_subscribers: 2,
								opens_rate: 0,
								click_rate: 0,
								unsubscribed_count: 0,
								bounced_count: 0,
								account_id: 'eEqqve',
								user_id: 'egp79a',
								created: '2021-05-11 15:37:45',
								modified: null,
							},
						],
						operators: [
							{
								id: 'have',
								'operand-view': 'tag-select',
								title: 'Belongs to',
							},
							{
								id: 'not-have',
								'operand-view': 'tag-select',
								title: 'Does not belong to',
							},
						],
						group: '5ae78738-9412-44db-9026-aee1b92fc92a',
						outside_concat: 'and',
						inside_concat: 'and',
					},
				],
				created: '2021-04-30 07:04:51',
				modified: '2021-05-12 05:24:39',
				subscribers: null,
				phone_count: null,
				active_subscribers: null,
				active_phone_count: null,
			},
		},
	},
	{
		id: 'segments.delete',
		fn: 'segmentsDelete',
		method: 'DELETE',
		input: {
			id: 'elY9Ma',
		},
		path: '/v2/segments/elY9Ma',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Filter deleted',
		},
	},
	{
		id: 'segments.subscribers',
		fn: 'segmentsSubscribers',
		method: 'GET',
		input: {
			id: 'elY9Ma',
		},
		path: '/v2/segments/elY9Ma/subscribers',
		query: {},
		body: null,
		response: {
			data: [
				{
					id: 'o2lk68Y',
					email: 'person@example.com',
					firstname: 'Support',
					lastname: 'Sender',
					unsubscribed_at: null,
					bounced_at: null,
					created: '2021-04-08 11:06:34',
					unsubscribed: 0,
					location: null,
					bounced: 0,
					spam_reported: 0,
					subscriber_tags: ['eZVD4w', 'b2vAR1'],
					columns: {
						bDqoKd: 1,
					},
				},
			],
			links: {
				first: 'https://api.sender.net/v2/segments/elY9Ma/subscribers?page=1',
				last: 'https://api.sender.net/v2/segments/elY9Ma/subscribers?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/segments/elY9Ma/subscribers?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/segments/elY9Ma/subscribers',
				per_page: 10,
				to: 1,
				total: 1,
			},
			has_more_not_deleted_subscribers: true,
		},
	},
	{
		id: 'fields.list',
		fn: 'fieldsList',
		method: 'GET',
		input: {},
		path: '/v2/fields',
		query: {},
		body: null,
		response: {
			data: {
				id: null,
				title: 'Phone number',
				account_id: null,
				user_id: null,
				created: null,
				modified: null,
				type: 'text',
				show: null,
				field_name: '{$phone}',
				position: null,
				default: true,
			},
			links: {
				first: 'https://api.sender.net/v2/fields?page=1',
				last: 'https://api.sender.net/v2/fields?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/fields?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/fields',
				per_page: 10,
				to: 8,
				total: 8,
			},
		},
	},
	{
		id: 'fields.create',
		fn: 'fieldsCreate',
		method: 'POST',
		input: {
			title: 'corsair-plugin-test',
			type: 'text',
		},
		path: '/v2/fields',
		query: {},
		body: {
			title: 'corsair-plugin-test',
			type: 'text',
		},
		response: {
			success: true,
			message: 'Field successfully created',
			data: {
				id: 'epxZye',
				title: 'New text field',
				account_id: 'eEqqve',
				user_id: 'egp79a',
				created: '2022-06-02 10:12:25',
				modified: '2022-06-02 10:12:25',
				type: 'text',
				show: 0,
				field_name: '{$new_text_field}',
				position: 0,
				default: false,
			},
		},
	},
	{
		id: 'fields.update',
		fn: 'fieldsUpdate',
		method: 'PATCH',
		input: {
			id: 'epxZye',
			title: 'renamed',
		},
		path: '/v2/fields/epxZye',
		query: {},
		body: {
			title: 'renamed',
		},
		response: {
			success: true,
			message: 'Field successfully updated',
		},
	},
	{
		id: 'fields.delete',
		fn: 'fieldsDelete',
		method: 'DELETE',
		input: {
			id: 'epxZye',
		},
		path: '/v2/fields/epxZye',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Field successfully deleted',
		},
	},
	{
		id: 'campaigns.list',
		fn: 'campaignsList',
		method: 'GET',
		input: {
			limit: 10,
			status: 'DRAFT',
		},
		path: '/v2/campaigns',
		query: {
			limit: 10,
			status: 'DRAFT',
		},
		body: null,
		response: {
			data: {
				id: 'ej06yl',
				subject: 'Scheduled campaign example subject',
				reply_to: 'person@example.com',
				language: 'en',
				recipient_count: 1,
				from: 'Sender Support',
				schedule_time: null,
				last_action: 'editor',
				sent_time: null,
				status: 'DRAFT',
				created: '2021-05-11 10:43:01',
				modified: '2021-05-11 10:48:33',
				title: 'Scheduled campaign example subject',
				domain_id: 'bDPoxb',
				preheader: 'Scheduled campaign example preview text',
				auto_followup_active: 0,
				auto_followup_subject:
					'Follow up of Scheduled campaign example subject',
				auto_followup_delay: null,
				editor: 'text',
				opens: 0,
				clicks: 0,
				bounces_count: 0,
				send_to_all: 0,
				html: {
					id: 'bojGOK',
					thumbnail_url:
						'https://cdn.sender.net/email_images/9918/540045/html_PbMuBzY0fv9T.png?timestamp=1620744202',
					has_preview: true,
					html_content:
						'<p style="font-size: 14px; font-family: Arial, Helvetica, sans-serif;">Hello</p>',
					html_body: null,
				},
				sent_count: 0,
				campaign_groups: ['b2vAR1'],
				segments: [],
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns?page=1',
				last: 'https://api.sender.net/v2/campaigns?page=2',
				prev: null,
				next: 'https://api.sender.net/v2/campaigns?page=2',
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 2,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns',
				per_page: 10,
				to: 10,
				total: 12,
			},
			has_more_resources: true,
		},
	},
	{
		id: 'campaigns.get',
		fn: 'campaignsGet',
		method: 'GET',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV',
		query: {},
		body: null,
		response: {
			data: {
				id: 'e1GpjV',
				subject: 'Example campaign',
				reply_to: 'person@example.com',
				language: 'eng',
				recipient_count: 1,
				from: 'Sender Support',
				schedule_time: null,
				last_action: 'step4',
				sent_time: '2021-05-13 17:08:02',
				status: 'SENT',
				created: '2021-05-13 17:07:07',
				modified: '2021-05-13 17:08:02',
				title: 'Example campaign',
				domain_id: 'bDPoxb',
				preheader: 'Example campaign',
				auto_followup_active: 0,
				auto_followup_subject: 'Follow up of test',
				auto_followup_delay: null,
				editor: 'html',
				opens: 1,
				clicks: 0,
				bounces_count: 0,
				send_to_all: 0,
				html: {
					id: 'eZzAG6',
					thumbnail_url:
						'https://cdn.sender.net/email_images/9918/542151/html_0QtlS2YgaF56.png?timestamp=1620939553',
					has_preview: true,
					html_content:
						'<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml">\n  <head>\n    <meta http-equiv="Content-Type" content="tex...',
					html_body:
						'<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml"> <head> <meta http-equiv="Content-Type" content="text/html;...',
				},
				sent_count: 1,
				campaign_groups: ['dN9n8z'],
				segments: [],
			},
		},
	},
	{
		id: 'campaigns.create',
		fn: 'campaignsCreate',
		method: 'POST',
		input: {
			subject: 'corsair-plugin-test',
			from: 'Corsair',
			reply_to: 'test@example.com',
			content_type: 'text',
			content: 'Hello',
		},
		path: '/v2/campaigns',
		query: {},
		body: {
			subject: 'corsair-plugin-test',
			from: 'Corsair',
			reply_to: 'test@example.com',
			content_type: 'text',
			content: 'Hello',
		},
		response: {
			success: true,
			message: 'Campaign created',
			data: {
				id: 'e1VMRZ',
				subject: 'Example campaign subject',
				reply_to: 'person@example.com',
				language: 'eng',
				recipient_count: null,
				from: 'Sender support',
				schedule_time: null,
				last_action: 'api',
				sent_time: null,
				status: 'DRAFT',
				created: '2022-06-06 05:59:50',
				modified: '2022-06-06 05:59:50',
				title: 'Example campaign',
				domain_id: 'bDPoxb',
				preheader: 'Preview text of my campaign',
				auto_followup_active: true,
				auto_followup_subject: 'Example follow up subject',
				auto_followup_delay: 72,
				editor: 'text',
				opens: 0,
				clicks: 0,
				bounces_count: 0,
				send_to_all: null,
				html: {
					id: 'azxXQq',
					thumbnail_url:
						'https://cdn.sender.net/email_images/9918/886278/html_l5fbNNTWji6R.png?timestamp=1654509593',
					has_preview: true,
					html_content: 'Adding the first content of my campaign',
					html_body: null,
				},
				sent_count: 0,
				campaign_groups: ['eZVD4w', 'dN9n8z'],
				segments: ['elY9Ma'],
			},
		},
	},
	{
		id: 'campaigns.copy',
		fn: 'campaignsCopy',
		method: 'POST',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV/copy',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Campaign duplicated',
			data: {
				id: 'eZZgjQ',
				subject: 'Example campaign',
				reply_to: 'person@example.com',
				language: 'eng',
				recipient_count: 0,
				from: 'Sender Support',
				schedule_time: null,
				last_action: 'step1',
				sent_time: null,
				status: 'DRAFT',
				created: '2022-06-06 05:59:49',
				modified: '2022-06-06 05:59:49',
				title: 'Example campaign (COPY)',
				domain_id: 'bDPoxb',
				preheader: 'Example campaign',
				auto_followup_active: 0,
				auto_followup_subject: 'Follow up of test',
				auto_followup_delay: null,
				editor: 'html',
				opens: 0,
				clicks: 0,
				bounces_count: 0,
				send_to_all: 0,
				html: {
					id: 'dyJX76',
					thumbnail_url:
						'https://cdn.sender.net/email_images/9918/542151/html_0QtlS2YgaF56.png?timestamp=1620939553',
					has_preview: true,
					html_content:
						'<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml">\n  <head>\n    <meta http-equiv="Content-Type" content="tex...',
					html_body:
						'<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml"> <head> <meta http-equiv="Content-Type" content="text/html;...',
				},
				sent_count: 0,
				campaign_groups: ['dN9n8z'],
				segments: [],
			},
		},
	},
	{
		id: 'campaigns.send',
		fn: 'campaignsSend',
		method: 'POST',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV/send',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Campaign started to send',
		},
	},
	{
		id: 'campaigns.schedule',
		fn: 'campaignsSchedule',
		method: 'POST',
		input: {
			id: 'e1GpjV',
			schedule_time: '2030-01-01 10:00:00',
		},
		path: '/v2/campaigns/e1GpjV/schedule',
		query: {},
		body: {
			schedule_time: '2030-01-01 10:00:00',
		},
		response: {
			success: true,
			message: 'Success scheduled',
		},
	},
	{
		id: 'campaigns.cancelSchedule',
		fn: 'campaignsCancelSchedule',
		method: 'DELETE',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV/schedule',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Campaign scheduled canceled',
		},
	},
	{
		id: 'campaigns.cancelFollowup',
		fn: 'campaignsCancelFollowup',
		method: 'POST',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV/cancel_followup',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Campaign auto followup canceled',
		},
	},
	{
		id: 'campaigns.delete',
		fn: 'campaignsDelete',
		method: 'DELETE',
		input: {
			ids: ['eE0x14', 'eE0x15'],
		},
		path: '/v2/campaigns',
		query: {
			ids: '[eE0x14,eE0x15]',
		},
		body: null,
		response: {
			success: true,
			message: 'Deleted',
		},
	},
	{
		id: 'campaigns.errors',
		fn: 'campaignsErrors',
		method: 'GET',
		input: {
			id: 'e1GpjV',
		},
		path: '/v2/campaigns/e1GpjV/errors',
		query: {},
		body: null,
		response: {
			errors: [
				{
					title: 'No subscribers selected',
					details: 'Please select at least one subscriber group',
					route: 'campaigns/883133/subscribers',
				},
			],
			warnings: [
				{
					title: 'Add email preview text',
					details:
						'We recommend using email preview text - this can improve your open rate',
					route: 'campaigns/883133/edit',
				},
				{
					title: 'SPF record is not verified',
					details:
						'To improve your email deliverability, we advise you to set up SPF email authentication',
					route: 'settings/domains',
				},
			],
		},
	},
	{
		id: 'campaigns.opens',
		fn: 'campaignsOpens',
		method: 'GET',
		input: {
			id: 'ej0gRP',
		},
		path: '/v2/campaigns/ej0gRP/opens',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: 'W6EX1PJ',
				email: 'person@example.com',
				created_at: '2021-05-13 16:15:12',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/ej0gRP/opens?page=1',
				last: 'https://api.sender.net/v2/campaigns/ej0gRP/opens?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/ej0gRP/opens?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/ej0gRP/opens',
				per_page: 10,
				to: 3,
				total: 3,
			},
		},
	},
	{
		id: 'campaigns.clicks',
		fn: 'campaignsClicks',
		method: 'GET',
		input: {
			id: 'epkoYp',
		},
		path: '/v2/campaigns/epkoYp/clicks',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: 'W6EX1PJ',
				link_id: 'o2XYWj',
				created_at: '2021-05-13 17:00:07',
				email: 'person@example.com',
				url: 'www.sender.net',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/epkoYp/clicks?page=1',
				last: 'https://api.sender.net/v2/campaigns/epkoYp/clicks?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/epkoYp/clicks?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/epkoYp/clicks',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'campaigns.sent',
		fn: 'campaignsSent',
		method: 'GET',
		input: {
			id: 'ej0gRP',
		},
		path: '/v2/campaigns/ej0gRP/emails-sent',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: 'W6EX1PJ',
				email: 'person@example.com',
				created_at: '2021-05-13 16:15:12',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/ej0gRP/emails-sent?page=1',
				last: 'https://api.sender.net/v2/campaigns/ej0gRP/emails-sent?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/ej0gRP/emails-sent?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/ej0gRP/emails-sent',
				per_page: 10,
				to: 3,
				total: 3,
			},
		},
	},
	{
		id: 'campaigns.unsubscribes',
		fn: 'campaignsUnsubscribes',
		method: 'GET',
		input: {
			id: 'ej0gRP',
		},
		path: '/v2/campaigns/ej0gRP/unsubscribes',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: 'W6EX1PJ',
				email: 'person@example.com',
				created_at: '2021-05-13 16:16:02',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/ej0gRP/unsubscribes?page=1',
				last: 'https://api.sender.net/v2/campaigns/ej0gRP/unsubscribes?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/ej0gRP/unsubscribes?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/ej0gRP/unsubscribes',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'campaigns.hardBounces',
		fn: 'campaignsHardBounces',
		method: 'GET',
		input: {
			id: 'bYyY6M',
		},
		path: '/v2/campaigns/bYyY6M/hard_bounces',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: 'gJqN9mj',
				email: 'person@example.com',
				message: null,
				created_at: '2021-05-13 17:05:03',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/bYyY6M/hard_bounces?page=1',
				last: 'https://api.sender.net/v2/campaigns/bYyY6M/hard_bounces?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/bYyY6M/hard_bounces?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/bYyY6M/hard_bounces',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'campaigns.softBounces',
		fn: 'campaignsSoftBounces',
		method: 'GET',
		input: {
			id: 'bojJ7k',
		},
		path: '/v2/campaigns/bojJ7k/soft_bounces',
		query: {},
		body: null,
		response: {
			data: {
				recipient_id: '2kprMB1',
				email: 'person@example.com',
				message: null,
				created_at: '2021-05-12 05:09:29',
			},
			links: {
				first: 'https://api.sender.net/v2/campaigns/bojJ7k/soft_bounces?page=1',
				last: 'https://api.sender.net/v2/campaigns/bojJ7k/soft_bounces?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/bojJ7k/soft_bounces?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/bojJ7k/soft_bounces',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'campaigns.complaints',
		fn: 'campaignsComplaints',
		method: 'GET',
		input: {
			id: 'ej0gRP',
		},
		path: '/v2/campaigns/ej0gRP/complaints',
		query: {},
		body: null,
		response: {
			data: [],
			links: {
				first: 'https://api.sender.net/v2/campaigns/ej0gRP/complaints?page=1',
				last: 'https://api.sender.net/v2/campaigns/ej0gRP/complaints?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: null,
				last_page: 1,
				links: [
					{
						url: null,
						label: 'pagination.previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/campaigns/ej0gRP/complaints?page=1',
						label: 1,
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/campaigns/ej0gRP/complaints',
				per_page: 10,
				to: null,
				total: 0,
			},
		},
	},
	{
		id: 'campaigns.groupStats',
		fn: 'campaignsGroupStats',
		method: 'GET',
		input: {
			id: 'ej0gRP',
		},
		path: '/v2/campaigns/ej0gRP/groups',
		query: {},
		body: null,
		response: [
			{
				tag_id: 'b2vAR1',
				opens: 5,
				link_opens: 3,
				tag_title: 'My Renamed Group',
				recipient_count: 6,
				percentage: {
					opens: 83.33,
					link_opens: 50,
				},
			},
			{
				tag_id: 'elxJK6',
				opens: 5,
				link_opens: 3,
				tag_title: 'My Test Group',
				recipient_count: 8,
				percentage: {
					opens: 62.5,
					link_opens: 37.5,
				},
			},
		],
	},
	{
		id: 'transactional.list',
		fn: 'transactionalList',
		method: 'GET',
		input: {
			limit: 10,
		},
		path: '/v2/transactional',
		query: {
			limit: 10,
		},
		body: null,
		response: {
			data: [
				{
					id: 'dN0ol8',
					user_id: 'b2zzjb',
					account_id: 'boEyke',
					title: 'Test transactional campaign',
					subject: 'Test transactional campaign subject',
					from: 'Sender support',
					reply_to: 'person@example.com',
					domain_id: 'bkRz2N',
					created: '2025-07-24 19:09:37',
					modified: '2025-07-24 19:09:41',
					type: 'API',
					last_action: 'editor',
					editor: 'plain',
					disable_click_tracking: false,
					html: {
						id: 'aMYlw5',
						thumbnail_url:
							'https://cdn.sender.net/thumbnails/boEyke/html/aMYlw5.webp?v=1753362578',
						has_preview: true,
						has_snapshots: false,
						styles:
							'<style>p { font-size: 16px; font-family: Arial, Helvetica, sans-serif; line-height: 1.5; margin: 0 !important;} h1 { ...',
					},
					bounced: 0,
					unsubscribeCount: 0,
					opens: 0,
					clicks: 0,
					sent: 0,
					purchaseCount: 0,
				},
			],
			links: {
				first: 'https://api.sender.net/v2/transactional?page=1',
				last: 'https://api.sender.net/v2/transactional?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [
					{
						url: null,
						label: '« Previous',
						active: false,
					},
					{
						url: 'https://api.sender.net/v2/transactional?page=1',
						label: '1',
						active: true,
					},
				],
				path: 'https://api.sender.net/v2/transactional',
				per_page: 10,
				to: 1,
				total: 1,
			},
			has_more_resources: false,
		},
	},
	{
		id: 'transactional.get',
		fn: 'transactionalGet',
		method: 'GET',
		input: {
			id: 'dN0ol8',
		},
		path: '/v2/transactional/dN0ol8',
		query: {},
		body: null,
		response: {
			data: {
				id: 'dN0ol8',
				user_id: 'b2zzjb',
				account_id: 'boEyke',
				title: 'Test transactional campaign',
				subject: 'Test transactional campaign subject',
				from: 'Sender support',
				reply_to: 'person@example.com',
				domain_id: 'bkRz2N',
				created: '2025-07-24 19:09:37',
				modified: '2025-07-24 19:09:41',
				type: 'API',
				last_action: 'editor',
				editor: 'plain',
				bounced: 0,
				unsubscribeCount: 0,
				opens: 41,
				clicks: 12,
				sent: 41,
				html: {
					id: 'aMYlw5',
					thumbnail_url:
						'https://cdn.sender.net/thumbnails/boEyke/html/aMYlw5.webp?v=1753362578',
					has_preview: true,
					has_snapshots: false,
					styles:
						'<style>p { font-size: 16px; font-family: Arial, Helvetica, sans-serif; line-height: 1.5; margin: 0 !important;} h1 { ...',
				},
				purchaseCount: 0,
			},
		},
	},
	{
		id: 'transactional.create',
		fn: 'transactionalCreate',
		method: 'POST',
		input: {
			subject: 'corsair-plugin-test',
			from: 'Corsair',
			reply_to: 'test@example.com',
			editor: 'plain',
			content: 'Hi {{name}}',
		},
		path: '/v2/transactional',
		query: {},
		body: {
			subject: 'corsair-plugin-test',
			from: 'Corsair',
			reply_to: 'test@example.com',
			editor: 'plain',
			content: 'Hi {{name}}',
		},
		response: {
			data: {
				id: 'ep2W4y',
				user_id: 'b2zzjb',
				account_id: 'boEyke',
				title: 'Transactional campaign test title',
				subject: 'Transactional campaign test subject',
				from: 'Sender support',
				reply_to: 'person@example.com',
				domain_id: 'bkRz2N',
				created: '2025-07-24 21:09:28',
				modified: '2025-07-24 21:09:28',
				type: 'API',
				last_action: 'step1',
				editor: 'plain',
				html: {
					id: 'dBKJRx',
					thumbnail_url:
						'https://cdn.sender.net/thumbnails/boEyke/html/dBKJRx.webp?v=1753369768',
					has_preview: false,
					has_snapshots: false,
					styles: null,
				},
				purchaseCount: 0,
			},
		},
	},
	{
		id: 'transactional.update',
		fn: 'transactionalUpdate',
		method: 'PATCH',
		input: {
			id: 'ep2W4y',
			subject: 'changed',
		},
		path: '/v2/transactional/ep2W4y',
		query: {},
		body: {
			subject: 'changed',
		},
		response: {
			data: {
				id: 'ep2W4y',
				user_id: 'b2zzjb',
				account_id: 'boEyke',
				title: 'Transactional campaign test title change',
				subject: 'Transactional campaign test subject change',
				from: 'Sender support',
				reply_to: 'person@example.com',
				domain_id: 'bkRz2N',
				created: '2025-07-24 21:09:28',
				modified: '2025-07-24 21:33:30',
				type: 'API',
				last_action: 'step1',
				editor: 'plain',
				html: {
					id: 'dBKJRx',
					thumbnail_url:
						'https://cdn.sender.net/thumbnails/boEyke/html/dBKJRx.webp?v=1753369768',
					has_preview: false,
					has_snapshots: false,
					styles: null,
				},
				purchaseCount: 0,
			},
		},
	},
	{
		id: 'transactional.delete',
		fn: 'transactionalDelete',
		method: 'DELETE',
		input: {
			ids: ['ep2W4y'],
		},
		path: '/v2/transactional',
		query: {
			ids: '[ep2W4y]',
		},
		body: null,
		response: {
			success: true,
			message: 'Deleted',
		},
	},
	{
		id: 'transactional.send',
		fn: 'transactionalSend',
		method: 'POST',
		input: {
			id: 'ep2W4y',
			to: {
				email: 'person@example.com',
				name: 'Test',
			},
			variables: {
				name: 'Test',
			},
		},
		path: '/v2/message/ep2W4y/send',
		query: {},
		body: {
			to: {
				email: 'person@example.com',
				name: 'Test',
			},
			variables: {
				name: 'Test',
			},
		},
		response: {
			success: true,
			message: 'Email sent',
			emailId: 'ep2W4y-7pn8o21-YPpLY9PR5Jy9-x7GYQ',
		},
	},
	{
		id: 'transactional.sent',
		fn: 'transactionalSent',
		method: 'GET',
		input: {
			id: 'dN0ol8',
			limit: 10,
			page: 1,
		},
		path: '/v2/transactional/dN0ol8/sent',
		query: {
			page: 1,
			limit: 10,
		},
		body: null,
		response: {
			data: [
				{
					email: 'person@example.com',
					subscriber_id: 'aMYlw5',
					created: '2025-07-24 19:10:12',
					has_preview: true,
					account_id: 'boEyke',
					emailId: 'ep2W4y-7pn8o21-YPpLY9PR5Jy9-x7GYQ',
				},
			],
			links: {
				first: 'https://api.sender.net/v2/transactional/dN0ol8/sent?page=1',
				last: 'https://api.sender.net/v2/transactional/dN0ol8/sent?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				path: 'https://api.sender.net/v2/transactional/dN0ol8/sent',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'transactional.opens',
		fn: 'transactionalOpens',
		method: 'GET',
		input: {
			id: 'dN0ol8',
			direction: 'desc',
		},
		path: '/v2/transactional/dN0ol8/opens',
		query: {
			direction: 'desc',
		},
		body: null,
		response: {
			data: [
				{
					emailId: 'ep2W4y-7pn8o21-YPpLY9PR5Jy9-x7GYQ',
					created: '2025-07-24 19:12:34',
					email: 'person@example.com',
					subscriber_id: 'aMYlw5',
					account_id: 'boEyke',
					type: 1,
				},
			],
			links: {
				first: 'https://api.sender.net/v2/transactional/dN0ol8/opens?page=1',
				last: 'https://api.sender.net/v2/transactional/dN0ol8/opens?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				path: 'https://api.sender.net/v2/transactional/dN0ol8/opens',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'transactional.clicks',
		fn: 'transactionalClicks',
		method: 'GET',
		input: {
			id: 'dN0ol8',
		},
		path: '/v2/transactional/dN0ol8/clicks',
		query: {},
		body: null,
		response: {
			data: [
				{
					emailId: null,
					created: '2025-07-24 19:13:45',
					email: 'person@example.com',
					subscriber_id: 'aMYlw5',
					account_id: 'boEyke',
					url: 'https://example.com/order/123',
					link_id: 'bkRz2N',
				},
			],
			links: {
				first: 'https://api.sender.net/v2/transactional/dN0ol8/clicks?page=1',
				last: 'https://api.sender.net/v2/transactional/dN0ol8/clicks?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				path: 'https://api.sender.net/v2/transactional/dN0ol8/clicks',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'transactional.bounces',
		fn: 'transactionalBounces',
		method: 'GET',
		input: {
			id: 'dN0ol8',
		},
		path: '/v2/transactional/dN0ol8/bounces',
		query: {},
		body: null,
		response: {
			data: [
				{
					emailId: null,
					created: '2025-07-24 19:14:56',
					email: 'person@example.com',
					subscriber_id: 'aMYlw5',
					account_id: 'boEyke',
					bounce_type: 'HARD_BOUNCE',
					message: 'Mailbox not found',
				},
			],
			links: {
				first: 'https://api.sender.net/v2/transactional/dN0ol8/bounces?page=1',
				last: 'https://api.sender.net/v2/transactional/dN0ol8/bounces?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				path: 'https://api.sender.net/v2/transactional/dN0ol8/bounces',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'transactional.complaints',
		fn: 'transactionalComplaints',
		method: 'GET',
		input: {
			id: 'dN0ol8',
		},
		path: '/v2/transactional/dN0ol8/complaints',
		query: {},
		body: null,
		response: {
			data: [
				{
					emailId: 'ep2W4y-7pn8o21-YPpLY9PR5Jy9-x7GYQ',
					created: '2025-07-24 19:15:23',
					email: 'person@example.com',
					subscriber_id: 'aMYlw5',
					account_id: 'boEyke',
				},
			],
			links: {
				first:
					'https://api.sender.net/v2/transactional/dN0ol8/complaints?page=1',
				last: 'https://api.sender.net/v2/transactional/dN0ol8/complaints?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				path: 'https://api.sender.net/v2/transactional/dN0ol8/complaints',
				per_page: 10,
				to: 1,
				total: 1,
			},
		},
	},
	{
		id: 'transactional.report',
		fn: 'transactionalReport',
		method: 'GET',
		input: {
			id: 'dN0ol8',
			from: '2025-07-01',
			to: '2025-07-31',
			period: 'day',
		},
		path: '/v2/transactional/dN0ol8/report',
		query: {
			from: '2025-07-01',
			to: '2025-07-31',
			period: 'day',
		},
		body: null,
		response: {
			sent: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 10,
				},
			],
			opens: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 7,
				},
			],
			clicks: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 3,
				},
			],
			bounces: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 1,
				},
			],
			soft_bounces: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 0,
				},
			],
			hard_bounces: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 1,
				},
			],
			unsubscribes: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 0,
				},
			],
			complaints: [
				{
					date: {
						from: '2025-07-24',
						to: '2025-07-24',
					},
					count: 0,
				},
			],
			totals: {
				sent_total: 10,
				opens_total: 7,
				clicks_total: 3,
				bounces_total: 1,
				soft_bounces_total: 0,
				hard_bounces_total: 1,
				unsubscribes_total: 0,
				complaints_total: 0,
			},
		},
	},
	{
		id: 'messages.send',
		fn: 'messagesSend',
		method: 'POST',
		input: {
			from: {
				email: 'test@example.com',
				name: 'Corsair',
			},
			to: {
				email: 'person@example.com',
			},
			subject: 'Hi',
			text: 'Hello',
		},
		path: '/v2/message/send',
		query: {},
		body: {
			from: {
				email: 'test@example.com',
				name: 'Corsair',
			},
			to: {
				email: 'person@example.com',
			},
			subject: 'Hi',
			text: 'Hello',
		},
		response: {
			success: true,
			message: 'Email sent',
			emailId: 'ep2W4y-7pn8o21-YPpLY9PR5Jy9-x7GYQ',
		},
	},
	{
		id: 'workflows.list',
		fn: 'workflowsList',
		method: 'GET',
		input: {
			status: 'ACTIVE',
		},
		path: '/v2/workflows',
		query: {
			status: 'ACTIVE',
		},
		body: null,
		response: {
			data: [
				{
					id: 'abc123XY',
					user_id: 42,
					account_id: 7,
					title: 'Welcome Series',
					status: 'ACTIVE',
					created: '2025-01-15 10:00:00',
					modified: '2025-03-20 14:30:00',
					emails_sent: 1200,
					type: 'automation',
					description: 'Onboarding sequence for new subscribers',
					thumbnail: null,
					workflow_category_id: 3,
					index_report: {
						sent: 1200,
						opened: 480,
						clicked: 96,
						open_rate: 40,
						click_rate: 8,
					},
				},
			],
			meta: {
				current_page: 1,
				last_page: 3,
				per_page: 10,
				total: 25,
				from: 1,
				to: 10,
			},
			links: {
				first: 'https://app.sender.net/api/workflows?page=1',
				last: 'https://app.sender.net/api/workflows?page=3',
				prev: null,
				next: 'https://app.sender.net/api/workflows?page=2',
			},
			has_more_resources: true,
		},
	},
	{
		id: 'workflows.get',
		fn: 'workflowsGet',
		method: 'GET',
		input: {
			id: 'abc123XY',
		},
		path: '/v2/workflows/abc123XY',
		query: {},
		body: null,
		response: {
			data: {
				id: 'abc123XY',
				user_id: 42,
				account_id: 7,
				title: 'Welcome Series',
				status: 'ACTIVE',
				created: '2025-01-15 10:00:00',
				modified: '2025-03-20 14:30:00',
				emails_sent: 1200,
				type: 'automation',
				description: 'Onboarding sequence for new subscribers',
				thumbnail: null,
				workflow_category_id: 3,
				report: {
					sent: 1200,
					opened: 480,
					clicked: 96,
					unsubscribed: 12,
					bounced: 8,
					open_rate: 40,
					click_rate: 8,
					unsubscribe_rate: 1,
					bounce_rate: 0.67,
				},
			},
		},
	},
	{
		id: 'workflows.steps',
		fn: 'workflowsSteps',
		method: 'GET',
		input: {
			id: 'abc123XY',
			batch_no: 0,
		},
		path: '/v2/workflows/abc123XY/steps',
		query: {
			batch_no: 0,
		},
		body: null,
		response: {
			data: [
				{
					id: 'def456ZW',
					workflow_id: 'abc123XY',
					parent_id: null,
					type: 'TRIGGER',
					trigger_type: 'LIST_ADD',
					delay_type: null,
					condition_path: null,
					complete: true,
					active_subscribers_count: 0,
					thumbnail_url: null,
					trigger_definition: {
						triggerType: 'LIST_ADD',
						listId: 'list_abc',
					},
					children: [],
				},
				{
					id: 'ghi789CD',
					workflow_id: 'abc123XY',
					parent_id: 'def456ZW',
					type: 'DELAY',
					trigger_type: null,
					delay_type: 'DAYS',
					condition_path: null,
					complete: true,
					active_subscribers_count: 12,
					thumbnail_url: null,
					children: [],
				},
			],
		},
	},
	{
		id: 'workflows.statistics',
		fn: 'workflowsStatistics',
		method: 'GET',
		input: {
			id: 'abc123XY',
		},
		path: '/v2/workflows/abc123XY/average_report',
		query: {},
		body: null,
		response: {
			success: true,
			data: {
				sent: 5000,
				opened: 2000,
				clicked: 400,
				unsubscribed: 50,
				bounced: 30,
				open_rate: 40,
				click_rate: 8,
				unsubscribe_rate: 1,
				bounce_rate: 0.6,
			},
		},
	},
	{
		id: 'workflows.performance',
		fn: 'workflowsPerformance',
		method: 'GET',
		input: {
			id: 'abc123XY',
		},
		path: '/v2/workflows/abc123XY/ecommerce-report',
		query: {},
		body: null,
		response: {
			success: true,
			data: {
				revenue: 4250.75,
				number_of_orders: 87,
				roi: 3.42,
				currency: 'USD',
				revenue_per_customer: 48.86,
			},
		},
	},
	{
		id: 'workflows.start',
		fn: 'workflowsStart',
		method: 'POST',
		input: {
			id: 'abc123XY',
			email: 'person@example.com',
		},
		path: '/v2/workflows/abc123XY/start',
		query: {},
		body: {
			email: 'person@example.com',
		},
		response: {
			success: true,
			message: 'person@example.com added to workflow.',
		},
	},
	{
		id: 'events.create',
		fn: 'eventsCreate',
		method: 'POST',
		input: {
			subscriber: {
				email: 'person@example.com',
			},
			type: 'product_viewed',
			value: 6.7,
			value_currency: 'USD',
		},
		path: '/v2/events',
		query: {},
		body: {
			subscriber: {
				email: 'person@example.com',
			},
			type: 'product_viewed',
			value: 6.7,
			value_currency: 'USD',
		},
		response: {
			success: true,
			message: 'Event created',
		},
	},
	{
		id: 'webhooks.list',
		fn: 'webhooksList',
		method: 'GET',
		input: {},
		path: '/v2/account/webhooks',
		query: {},
		body: null,
		response: {
			data: [
				{
					id: 'QbY0Wa',
					account_id: 'egy29b',
					url: 'https://webhook.site/da83f596-5bc3-48d3-8bab-f8203a5847af',
					topic: 'groups/new-subscriber',
					group: 'bmY0Mp',
					total_deliveries: 1,
					total_failures: 0,
					response_time: 150,
					status: 'ACTIVE',
				},
				{
					id: 'mbkBva',
					account_id: 'egy29b',
					url: 'https://webhook.site/da83f596-5bc3-48d3-8bab-f8203a5847af',
					topic: 'campaigns/new',
					group: null,
					total_deliveries: 116,
					total_failures: 0,
					response_time: 174,
					status: 'ACTIVE',
				},
			],
			links: {
				first: 'https://api.sender.net/v2/account/webhooks?page=1',
				last: 'https://api.sender.net/v2/account/webhooks?page=1',
				prev: null,
				next: null,
			},
			meta: {
				current_page: 1,
				from: 1,
				last_page: 1,
				links: [],
				path: 'https://api.sender.net/v2/account/webhooks',
				per_page: 10,
				to: 10,
				total: 1,
			},
		},
	},
	{
		id: 'webhooks.get',
		fn: 'webhooksGet',
		method: 'GET',
		input: {
			id: 'mbkBva',
		},
		path: '/v2/account/webhooks/mbkBva',
		query: {},
		body: null,
		response: {
			id: 'mbkBva',
			account_id: 'Eqqve',
			url: 'https://webhook.site/da83f596-5bc3-48d3-8bab-f8203a5847af',
			topic: 'campaigns/new',
			group: null,
			total_deliveries: 116,
			total_failures: 0,
			response_time: 174,
			status: 'ACTIVE',
		},
	},
	{
		id: 'webhooks.create',
		fn: 'webhooksCreate',
		method: 'POST',
		input: {
			url: 'https://example.com/hook?topic=groups/new-subscriber',
			topic: 'groups/new-subscriber',
			relation_id: 'eZVD4w',
		},
		path: '/v2/account/webhooks',
		query: {},
		body: {
			url: 'https://example.com/hook?topic=groups/new-subscriber',
			topic: 'groups/new-subscriber',
			relation_id: 'eZVD4w',
		},
		response: {
			id: 'QbY0Wa',
			account_id: 'Eqqve',
			url: 'https://webhook.site/da83f596-5bc3-48d3-8bab-f8203a5847af',
			topic: 'groups/new-subscriber',
			group: 'eZVD4w',
			total_deliveries: 0,
			total_failures: 0,
			response_time: 0,
			status: 'ACTIVE',
		},
	},
	{
		id: 'webhooks.update',
		fn: 'webhooksUpdate',
		method: 'POST',
		input: {
			id: '1829',
			status: 'PAUSED',
		},
		path: '/v2/account/webhooks/1829',
		query: {},
		body: {
			status: 'PAUSED',
		},
		response: {
			id: '1829',
			account_id: 'egy29b',
			url: 'https://hooks.zapier.com/hooks/catch/12345',
			topic: 'campaigns/new',
			group: null,
			total_deliveries: 117,
			total_failures: 0,
			response_time: 172,
			status: 'PAUSED',
		},
	},
	{
		id: 'webhooks.delete',
		fn: 'webhooksDelete',
		method: 'DELETE',
		input: {
			id: 'QbY0Wa',
		},
		path: '/v2/account/webhooks/QbY0Wa',
		query: {},
		body: null,
		response: {
			success: true,
			message: 'Success',
		},
	},
];

describe('sender operations', () => {
	beforeEach(() => mockRequest.mockReset());

	it('has one case per route', () => {
		expect(CASES.map((c) => c.id).sort()).toEqual(
			Object.keys(SENDER_ROUTES).sort(),
		);
	});

	it.each(CASES.map((c) => [c.id, c] as const))('%s', async (_id, c) => {
		mockRequest.mockResolvedValueOnce(c.response);
		const ctx = context();
		const run = endpoints[c.fn] as (
			ctx: SenderContext,
			input: Record<string, unknown>,
		) => Promise<unknown>;
		const result = await run(ctx, c.input);
		expect(mockRequest).toHaveBeenCalledTimes(1);
		const [config, options] = mockRequest.mock.calls[0] ?? [];
		expect(config?.BASE).toBe('https://api.sender.net');
		expect(options).toMatchObject({ method: c.method, url: c.path });
		expect(options?.query ?? {}).toEqual(c.query);
		if (c.body) expect(options?.body).toEqual(c.body);
		else expect(options?.body).toBeUndefined();
		expect(EndpointOutputSchemas[c.id].safeParse(result).success).toBe(true);
		// The parsed result keeps every documented field of the response.
		expect(result).toEqual(c.response);
		expect(JSON.stringify(result)).not.toContain('test_key_123');
	});
});
