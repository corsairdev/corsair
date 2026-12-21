import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
	flattenCapabilityGroups,
	limitCapabilityGroups,
	matchesCapabilityQuery,
	orderCapabilityGroups,
	summarizeOperations,
	toolDisplayLabel,
	triggerLabel,
	visibleTriggerGroups,
} from './integration-capabilities';
import type { IntegrationCapabilityGroup } from './integration-page.types';

const group = (
	resource: string,
	ids: string[],
	resourceLabel = resource,
): IntegrationCapabilityGroup => ({
	resource,
	resourceLabel,
	actions: ids.map((id) => ({ id, label: id.split('.')[1] ?? id })),
});

// Slack's real shape: alphabetical order put the Enterprise admin calls first.
const slack = [
	group('admin', ['admin.listTeams', 'admin.conversationsSearch'], 'Admin'),
	group(
		'channels',
		['channels.list', 'channels.archive', 'channels.getHistory'],
		'Channels',
	),
	group('messages', ['messages.delete', 'messages.post'], 'Messages'),
	group('stars', ['stars.add'], 'Stars'),
];

describe('orderCapabilityGroups', () => {
	it('puts admin last even with no featured tools', () => {
		const order = orderCapabilityGroups(slack).map((g) => g.resource);
		assert.equal(order.at(-1), 'admin');
		assert.equal(order[0], 'channels'); // biggest group first
	});

	it('leads with the groups and tools the use cases rely on', () => {
		const ordered = orderCapabilityGroups(slack, [
			'messages.post',
			'channels.getHistory',
		]);
		assert.deepEqual(
			ordered.map((g) => g.resource),
			['messages', 'channels', 'stars', 'admin'],
		);
		assert.equal(ordered[0].actions[0].id, 'messages.post');
		assert.equal(ordered[1].actions[0].id, 'channels.getHistory');
		// The rest of a group stays alphabetical.
		assert.deepEqual(
			ordered[1].actions.slice(1).map((a) => a.label),
			['archive', 'list'],
		);
	});

	it('does not change the groups it was given', () => {
		const before = JSON.stringify(slack);
		orderCapabilityGroups(slack, ['messages.post']);
		assert.equal(JSON.stringify(slack), before);
	});
});

describe('visibleTriggerGroups', () => {
	it("hides Slack's URL verification challenge", () => {
		const triggers = [
			group('challenge', ['challenge.challenge']),
			group('messages', ['messages.message']),
		];
		assert.deepEqual(
			visibleTriggerGroups(triggers).map((g) => g.resource),
			['messages'],
		);
	});
});

describe('triggerLabel', () => {
	it('names the resource with the verb', () => {
		assert.equal(triggerLabel('Issue', 'Opened'), 'Issue opened');
		assert.equal(
			triggerLabel('Pull Request', 'Ready For Review'),
			'Pull request ready for review',
		);
	});

	it('uses the singular of a plural resource', () => {
		assert.equal(triggerLabel('Files', 'Created'), 'File created');
		assert.equal(triggerLabel('Activities', 'Logged'), 'Activity logged');
		assert.equal(
			triggerLabel('Deployment Status', 'Created'),
			'Deployment status created',
		);
		assert.equal(triggerLabel('Users', 'Team Join'), 'User team join');
		assert.equal(triggerLabel('Branches', 'Created'), 'Branch created');
		assert.equal(triggerLabel('Addresses', 'Updated'), 'Address updated');
		assert.equal(triggerLabel('Inboxes', 'Created'), 'Inbox created');
		assert.equal(triggerLabel('Address', 'Updated'), 'Address updated');
	});

	it('does not repeat a resource the name already has', () => {
		assert.equal(triggerLabel('Messages', 'Message'), 'Message');
		assert.equal(triggerLabel('Users', 'User Change'), 'User change');
		assert.equal(triggerLabel('Push', 'Push'), 'Push');
		assert.equal(
			triggerLabel('Message Changed', 'Message Changed'),
			'Message changed',
		);
	});
});

describe('flattenCapabilityGroups and search', () => {
	it('keeps each card’s group and labels triggers', () => {
		const cards = flattenCapabilityGroups(
			[group('issue', ['issue.opened'], 'Issue')],
			'triggers',
		);
		assert.equal(cards[0].label, 'Issue opened');
		assert.equal(cards[0].resource, 'issue');
	});

	it('matches every word against label, description, id and group', () => {
		const [card] = flattenCapabilityGroups(
			[
				{
					resource: 'messages',
					resourceLabel: 'Messages',
					actions: [
						{
							id: 'messages.post',
							label: 'Post',
							description: 'Send a message to a channel',
						},
					],
				},
			],
			'tools',
		);
		assert.ok(matchesCapabilityQuery(card, ''));
		assert.ok(matchesCapabilityQuery(card, 'send channel'));
		assert.ok(matchesCapabilityQuery(card, 'MESSAGES.POST'));
		assert.ok(!matchesCapabilityQuery(card, 'send email'));
	});
});

describe('limitCapabilityGroups', () => {
	const groups = [
		group('records', ['records.get', 'records.list', 'records.create']),
		group('tables', ['tables.get', 'tables.list']),
		group('views', ['views.list']),
	];

	it('keeps every group when the total is within the limit', () => {
		assert.deepEqual(limitCapabilityGroups(groups, 6), groups);
	});

	it('keeps the first actions in page order and drops groups left empty', () => {
		const limited = limitCapabilityGroups(groups, 4);
		assert.deepEqual(
			limited.map((g) => [g.resource, g.actions.map((a) => a.id)]),
			[
				['records', ['records.get', 'records.list', 'records.create']],
				['tables', ['tables.get']],
			],
		);
	});
});

describe('toolDisplayLabel', () => {
	it('turns dotted catalog labels into sentence-case verb phrases', () => {
		assert.equal(
			toolDisplayLabel('Credit Reversals.Create', 'Stripe'),
			'Create credit reversal',
		);
		assert.equal(
			toolDisplayLabel('Financial Accounts.Get Features', 'Stripe'),
			'Get financial account features',
		);
		assert.equal(
			toolDisplayLabel('Credit Reversals.List', 'Stripe'),
			'List credit reversals',
		);
		assert.equal(
			toolDisplayLabel('Issuing.Authorizations.Capture', 'Stripe'),
			'Capture issuing authorization',
		);
		assert.equal(
			toolDisplayLabel('Customers.Fund Cash Balance', 'Stripe'),
			'Fund customer cash balance',
		);
	});

	it('keeps names, acronyms and the app name in their case', () => {
		assert.equal(toolDisplayLabel('Add Tag', 'Habitica'), 'Add tag');
		assert.equal(
			toolDisplayLabel('List Stripe Charges', 'Stripe'),
			'List Stripe charges',
		);
		assert.equal(
			toolDisplayLabel('Get GitHub Repo ID', 'GitHub'),
			'Get GitHub repo ID',
		);
		assert.equal(
			toolDisplayLabel('Entries.Delete', 'Contentful'),
			'Delete entry',
		);
	});

	it('lets search find a tool by the name the row shows', () => {
		const card = {
			id: 'entries.delete',
			label: 'Entries.Delete',
			resource: 'entries',
			resourceLabel: 'Entries',
		};
		assert.equal(matchesCapabilityQuery(card, 'delete entry'), false);
		assert.equal(
			matchesCapabilityQuery(
				card,
				'delete entry',
				toolDisplayLabel(card.label, 'Contentful'),
			),
			true,
		);
	});

	it('leaves irregular plurals and dotted names alone', () => {
		assert.equal(toolDisplayLabel('Movies.Get', 'TMDB'), 'Get movie');
		assert.equal(toolDisplayLabel('Series.Get', 'TMDB'), 'Get series');
		assert.equal(toolDisplayLabel('News.Get', 'Feeds'), 'Get news');
		assert.equal(
			toolDisplayLabel('Analytics.Get Report', 'Plausible'),
			'Get analytics report',
		);
		assert.equal(
			toolDisplayLabel('Get Node.js Version', 'Vercel'),
			'Get node.js version',
		);
		assert.equal(
			toolDisplayLabel('List Cal.com Bookings', 'Cal.com'),
			'List Cal.com bookings',
		);
	});
});

describe('summarizeOperations', () => {
	const op = (
		id: string,
		riskLevel: 'read' | 'write' | 'destructive' | undefined,
		description: string,
	) => ({ id, label: id.split('.')[1], riskLevel, description });
	// Gmail's real shape: model notes next to plain requests.
	const gmail: IntegrationCapabilityGroup[] = [
		{
			resource: 'messages',
			resourceLabel: 'Messages',
			actions: [
				op('messages.send', 'write', 'Send an email to one or more recipients'),
				op('messages.list', 'read', 'Search messages with structured fields'),
			],
		},
		{
			resource: 'threads',
			resourceLabel: 'Threads',
			actions: [
				op(
					'threads.list',
					'read',
					'Returns thread id and snippet only, no messages',
				),
				op(
					'threads.get',
					'read',
					'Get every message in a thread. format works as in messages.get',
				),
			],
		},
		{
			resource: 'drafts',
			resourceLabel: 'Drafts',
			actions: [
				op('drafts.delete', 'destructive', 'Delete a draft'),
				op('drafts.create', undefined, 'Send an email draft later'),
				op('drafts.list', 'read', 'List drafts saved in Gmail'),
			],
		},
	];

	it('splits reads from changes and names what asks first', () => {
		const summary = summarizeOperations(gmail, 'Gmail');
		assert.equal(summary.total, 7);
		assert.deepEqual(summary.areas, [
			{ label: 'Messages', count: 2 },
			{ label: 'Threads', count: 2 },
			{ label: 'Drafts', count: 3 },
		]);
		assert.deepEqual(summary.reads, [
			'messages.list',
			'threads.list',
			'threads.get',
			'drafts.list',
		]);
		// No risk level runs as a write.
		assert.deepEqual(summary.changes, [
			'messages.send',
			'drafts.delete',
			'drafts.create',
		]);
		assert.deepEqual(summary.approval, ['drafts.delete']);
	});

	it('builds requests from descriptions, one per area and verb', () => {
		assert.deepEqual(summarizeOperations(gmail, 'Gmail').examples, [
			{
				request: 'In Gmail, send an email to one or more recipients.',
				id: 'messages.send',
			},
			// threads.list is a note for the model; only the first sentence counts.
			{
				request: 'In Gmail, get every message in a thread.',
				id: 'threads.get',
			},
			// Too short, then a verb already used; a request naming the app stays.
			{ request: 'List drafts saved in Gmail.', id: 'drafts.list' },
		]);
	});

	it('turns third-person descriptions into requests', () => {
		const slack: IntegrationCapabilityGroup[] = [
			{
				resource: 'dnd',
				resourceLabel: 'Do Not Disturb',
				actions: [
					op(
						'dnd.info',
						'read',
						"Retrieves a user's current Do Not Disturb status.",
					),
					op(
						'dnd.list',
						'read',
						'Retrieve Do Not Disturb status for many users',
					),
				],
			},
			{
				resource: 'search',
				resourceLabel: 'Search',
				actions: [
					op(
						'search.all',
						'read',
						'Searches messages and files in a workspace',
					),
				],
			},
		];
		assert.deepEqual(summarizeOperations(slack, 'Slack').examples, [
			{
				request: "In Slack, retrieve a user's current Do Not Disturb status.",
				id: 'dnd.info',
			},
			{
				request: 'In Slack, search messages and files in a workspace.',
				id: 'search.all',
			},
		]);

		const convert: IntegrationCapabilityGroup[] = [
			{
				resource: 'jpg',
				resourceLabel: 'JPG',
				actions: [
					op(
						'jpg.compress',
						'read',
						'Compresses a JPG image to a smaller file',
					),
				],
			},
		];
		assert.deepEqual(summarizeOperations(convert, 'ConvertAPI').examples, [
			{
				request: 'In ConvertAPI, compress a JPG image to a smaller file.',
				id: 'jpg.compress',
			},
		]);
	});
});
