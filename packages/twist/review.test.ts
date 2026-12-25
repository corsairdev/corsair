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

import { twistEndpointOutputSchemas as outputs } from './endpoints/types';

it('accepts named comment and thread recipients and explains who the default reaches', () => {
	expect(routes['comments.add'].description).toContain(
		'users mentioned in previous posts',
	);
	expect(
		outputs['comments.add'].safeParse({
			id: 1,
			recipients: 'EVERYONE_IN_THREAD',
		}).success,
	).toBe(true);
	for (const recipients of ['EVERYONE', [123]]) {
		expect(
			outputs['threads.add'].safeParse({ id: 1, recipients }).success,
		).toBe(true);
		expect(
			outputs['comments.add'].safeParse({ id: 1, recipients }).success,
		).toBe(true);
	}
});

import { endpointSchemas, endpoints } from './endpoints';

it('removes a previously uploaded attachment by string ID', async () => {
	const id = 'c8f962d3-491b-4a43-92c2-43f7ac076408';
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ attachment_id: id }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	// Only the credential is read by these direct handlers.
	const ctx = { key: 'test' } as never;
	const uploaded = await endpoints.attachments.upload(ctx, {
		attachment_id: id,
		file_name: { filename: 'a.png', base64: 'aGk=' },
	});
	if (!uploaded?.attachment_id) throw new Error('Missing attachment ID');
	await endpoints.attachments.remove(ctx, {
		attachment_id: uploaded.attachment_id,
		comment_id: 42,
	});
	expect(
		new URLSearchParams(String(spy.mock.calls[1]![1]?.body)).get(
			'attachment_id',
		),
	).toBe(id);
	expect('updateAvatar' in endpoints.workspaces).toBe(false);
});
it('round trips numeric push delays while preserving boolean switches', async () => {
	const spy = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(null, { status: 204 }));
	// Only the credential is read by these direct handlers.
	const ctx = { key: 'test' } as never;
	await endpoints.notifications.update(ctx, {
		workspace_id: 42,
		setting: 'push_delay',
		value: 120,
	});
	await endpoints.notifications.updateMany(ctx, {
		workspace_id: 42,
		mapping: { push_delay: 120, email_comments: false },
	});
	expect(
		new URLSearchParams(String(spy.mock.calls[0]![1]?.body)).get('value'),
	).toBe('120');
	expect(
		JSON.parse(
			new URLSearchParams(String(spy.mock.calls[1]![1]?.body)).get('mapping')!,
		),
	).toEqual({ push_delay: 120, email_comments: false });
	expect(
		endpointSchemas['notifications.update'].input.safeParse({
			workspace_id: 42,
			setting: 'email_comments',
			value: 120,
		}).success,
	).toBe(false);
});
