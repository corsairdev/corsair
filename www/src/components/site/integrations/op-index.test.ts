import assert from 'node:assert/strict';
import test from 'node:test';

import { countActions } from '@/lib/integration-capabilities';
import { MAX_OPERATIONS, opIndex } from './op-index';

const group = (resource: string, count: number) => ({
	resource,
	resourceLabel: resource[0].toUpperCase() + resource.slice(1),
	actions: Array.from({ length: count }, (_, i) => ({
		id: resource + '.call' + i,
		label: 'Call ' + i,
	})),
});

test('a large API stays within the limit and still lists every resource', () => {
	const { operations } = opIndex(
		[group('radar', MAX_OPERATIONS * 2), group('dns', 4), group('zones', 90)],
		[],
		['dns.call3'],
	);
	assert.equal(countActions(operations), MAX_OPERATIONS);
	assert.equal(operations[0].actions[0].id, 'dns.call3');
	assert.deepEqual(
		operations.map((g) => [g.resource, g.actions.length, g.size]),
		[
			['dns', 4, 4],
			['radar', 206, 600],
			['zones', 90, 90],
		],
	);
});

test('a small API lists every operation', () => {
	const { operations } = opIndex([group('issues', 5)], []);
	assert.equal(countActions(operations), 5);
});

test('an event is named with its resource', () => {
	const { events } = opIndex(
		[],
		[
			{
				resource: 'issues',
				resourceLabel: 'Issues',
				actions: [{ id: 'issues.opened', label: 'Opened' }],
			},
		],
	);
	assert.equal(events[0].resourceLabel, 'Issue events');
	assert.equal(events[0].actions[0].label, 'Issue opened');
});
