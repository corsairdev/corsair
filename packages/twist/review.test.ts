it.each(['reactions.get', 'reactions.add', 'reactions.remove'] as const)(
	'explains one required target on %s',
	(id) =>
		expect(routes[id].description).toContain(
			'exactly one of thread_id, comment_id or message_id',
		),
);

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['comments.add'].description).toContain(
		' EVERYONE notifies the entire workspace.',
	);

	expect(routes['threads.add'].description).toContain(
		'ts, everyone in the channel is notified.',
	);

	expect(routes['channels.remove'].description).toContain(
		'a channel permanently. Archive it first.',
	);

	expect(routes['workspaceUsers.add'].description).toContain(
		'send an invitation email to that person.',
	);

	expect(routes['workspaceUsers.resendInvite'].description).toContain(
		'invitation email to the selected person.',
	);

	expect(routes['channels.unarchive'].riskLevel).toBe('write');

	expect(routes['inbox.unarchive'].riskLevel).toBe('write');

	expect(routes['conversations.unarchive'].riskLevel).toBe('write');

	expect(routes['hooks.unsubscribe'].riskLevel).toBe('write');

	expect(routes['reactions.remove'].riskLevel).toBe('write');

	expect(routes['conversations.getOrCreate'].riskLevel).toBe('write');
});
