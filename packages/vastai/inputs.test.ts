import type { z } from 'zod';
import { vastaiEndpointInputSchemas as inputs } from './index';

const good = (id: keyof typeof inputs, value: object) =>
	// Each operation has a schema of its own; here they are read as plain ones.
	(inputs[id] as z.ZodType).safeParse(value).success;
const template = { id: 1, hash_id: 'a', name: 'a', image: 'b' };
const endpoint = { endpoint_name: 'a', max_workers: 2, cold_workers: 0 };
const day = { gte: 1767225600, lte: 1769903999 };

test.each([
	['instances.create', { id: 1, image: 'a' }],
	[
		'instances.create',
		{ id: 1, template_hash_id: 'a', env: { A: '1', '-p 80:80': '1' } },
	],
	[
		'templates.update',
		{
			id: 5,
			hash_id: 'a',
			name: 'a',
			image: 'b',
			private: true,
			env: '',
			docker_login_pass: '',
		},
	],
	[
		'templates.update',
		{
			id: 5,
			hash_id: 'a',
			name: 'a',
			image: 'b',
			private: true,
			docker_login_pass: '********',
		},
	],
	['workergroups.update', { id: 1, endpoint_id: 2, launch_args: '--env A=1' }],
	[
		'offers.search',
		{ gpu_name: { in: ['RTX 4090'] }, order: [['dph_total', 'asc']] },
	],
	['offers.search', { rented: { eq: false } }],
	['endpoints.update', { id: 1, min_load: 0 }],
	['billing.getEarnings', { sday: 20000, eday: 20000 }],
	[
		'billing.listCharges',
		{ select_filters: { day, type: { in: ['volume'] } } },
	],
	['instances.runCommand', { id: 1, command: 'du -d2 -h' }],
	['webhooks.update', { id: 1, event_types: ['host:machine_offline'] }],
	['instances.create', { id: 1, image: 'a', price: 128 }],
	['instances.changeBid', { id: 1, price: 0.001 }],
	[
		'workergroups.create',
		{ endpoint_id: 1, search_params: 'a', template_hash: 'a' },
	],
	['endpoints.create', { ...endpoint, target_queue_time: 30 }],
] as const)('%s takes %j', (id, value) => {
	expect(good(id, value)).toBe(true);
});

test.each([
	['instances.create', { id: 1 }],
	['instances.create', { id: 1, image: 'a', price: 0 }],
	['instances.create', { id: 1, image: 'a', price: 129 }],
	['instances.changeBid', { id: 1, price: 900 }],
	['instances.changeBid', { id: 1, price: 0 }],
	['endpoints.create', { ...endpoint, max_queue_time: 0 }],
	['endpoints.create', { ...endpoint, inactivity_timeout: 0 }],
	['endpoints.create', { ...endpoint, target_queue_time: 31 }],
	['endpoints.update', { id: 1, target_queue_time: 5, max_queue_time: 4 }],
	['teamRoles.get', { name: ' a' }],
	['instances.create', { id: 1, image: 'a', env: { HF_TOKEN: '[set]' } }],
	[
		'templates.create',
		{ name: 'a', image: 'b', private: true, env: '-e A=[set]' },
	],
	[
		'templates.create',
		{ name: 'a', image: 'b', private: true, docker_login_pass: '[set]' },
	],
	[
		'templates.update',
		{
			id: 5,
			hash_id: 'a',
			name: 'a',
			image: 'b',
			private: true,
			env: '-e A=[set]',
		},
	],
	[
		'templates.update',
		{
			id: 5,
			hash_id: 'a',
			name: 'a',
			image: 'b',
			private: true,
			docker_login_pass: '[set]',
		},
	],
	[
		'workergroups.update',
		{ id: 1, endpoint_id: 2, launch_args: '--env A=[set]' },
	],
	[
		'instances.create',
		{
			id: 1,
			image: 'a',
			volume_info: { create_new: true, volume_id: 1, mount_path: '/a' },
		},
	],
	['instances.setState', { id: 1 }],
	['instances.setState', { id: 1, state: 'running', label: 'a' }],
	['instances.prepay', { id: 1, amount: 0 }],
	['instances.runCommand', { id: 1, command: 'curl example.com' }],
	['instances.runCommand', { id: 1, command: 'lsof' }],
	['instances.addSshKey', { id: 1 }],
	[
		'instances.addSshKey',
		{ id: 1, ssh_key: '-----BEGIN OPENSSH PRIVATE KEY-----' },
	],
	['offers.search', { gpu_name: {} }],
	['offers.search', { gpu_name: { is: 'RTX 4090' } }],
	['offers.search', { bogus: { eq: 1 } }],
	['templates.search', {}],
	// Without private a template could be public by accident.
	['templates.create', { name: 'a', image: 'b' }],
	['templates.update', template],
	['envVars.update', { key: 'A', value: '[set]' }],
	['webhooks.update', { id: 1, webhook_url: 'https://example.com/[set]' }],
	['webhooks.update', { id: 1, webhook_url: 'http://example.com/a' }],
	['webhooks.update', { id: 1, event_types: [] }],
	['webhooks.update', { id: 1 }],
	['endpoints.create', { endpoint_name: 'a' }],
	['endpoints.create', { endpoint_name: 'a', max_workers: 1, cold_workers: 2 }],
	['endpoints.update', { id: 1 }],
	['endpoints.getLogs', {}],
	['endpoints.getLogs', { id: 1, endpoint: 'a' }],
	['workergroups.create', { search_params: 'a', endpoint_name: 'b' }],
	[
		'workergroups.create',
		{ search_params: 'a', endpoint_id: 1, endpoint_name: 'b' },
	],
	['workergroups.update', { id: 1, endpoint_id: 1 }],
	['billing.transferCredit', { recipient: 'a@example.com', amount: 5 }],
	[
		'billing.transferCredit',
		{ recipient: 'a@example.com', amount: -5, idempotency_key: 'a' },
	],
	[
		'billing.listCharges',
		{ select_filters: { day: { gte: day.lte, lte: day.gte } } },
	],
	// Milliseconds.
	[
		'billing.listCharges',
		{ select_filters: { day: { gte: day.gte * 1000, lte: day.lte * 1000 } } },
	],
	['billing.getEarnings', {}],
	['billing.getEarnings', { sday: 20000 }],
	['machines.offer', { machine: 1, price_gpu: 1 }],
	[
		'machines.scheduleMaintenance',
		{ machine_id: 1, sdate: '2027-02-30T00:00:00Z', duration: 1 },
	],
	[
		'notifications.updatePreferences',
		{ user_id: 1, notification_preferences: {} },
	],
] as const)('%s refuses %j', (id, value) => {
	expect(good(id, value)).toBe(false);
});
