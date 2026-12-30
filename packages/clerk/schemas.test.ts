import type { z } from 'zod';
import {
	clerkEndpointInputSchemas,
	clerkEndpointOutputSchemas,
	clerkEndpointSchemas,
} from './index';

it('retains operation-specific schema types for roles.get', () => {
	type Input = z.input<(typeof clerkEndpointInputSchemas)['roles.get']>;
	const input: Input = { organization_role_id: 'role_123' };
	const data = {
		id: 'role_123',
		key: 'org:member',
		name: 'Member',
		description: null,
		created_at: 1700000000000,
		updated_at: 1700000000000,
		permissions: [
			{
				id: 'perm_123',
				key: 'org:reports:view',
				name: 'View reports',
				type: 'custom',
				created_at: 1700000000000,
				updated_at: 1700000000000,
			},
		],
	};
	expect(clerkEndpointSchemas['roles.get'].input.parse(input)).toEqual(input);
	expect(clerkEndpointInputSchemas['roles.get'].parse(input)).toEqual(input);
	expect(
		clerkEndpointSchemas['roles.get'].output.parse(data).permissions[0]?.key,
	).toBe('org:reports:view');
	expect(
		clerkEndpointOutputSchemas['roles.get'].parse(data).permissions[0]?.key,
	).toBe('org:reports:view');
});
