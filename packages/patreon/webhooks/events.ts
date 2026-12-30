export const triggers = [
	'members:create',
	'members:update',
	'members:delete',
	'members:pledge:create',
	'members:pledge:update',
	'members:pledge:delete',
	'posts:publish',
	'posts:update',
	'posts:delete',
] as const;

export type Trigger = (typeof triggers)[number];
export const paths = {
	'members:create': 'members.created',
	'members:update': 'members.updated',
	'members:delete': 'members.deleted',
	'members:pledge:create': 'pledges.created',
	'members:pledge:update': 'pledges.updated',
	'members:pledge:delete': 'pledges.deleted',
	'posts:publish': 'posts.published',
	'posts:update': 'posts.updated',
	'posts:delete': 'posts.deleted',
} as const satisfies Record<Trigger, string>;
