import { createHash } from 'node:crypto';
import { endpointSchemas, endpoints } from './endpoints';
import { webhookContract } from './webhooks';

it.each(['groupCoordinatorChanged', 'futureEvent'])(
	'verifies signed global %s independently from dispatch',
	(type) => {
		const signature = createHash('sha256')
			.update('1global' + type + 'groupIdroomsecret')
			.digest('base64url');
		const req = {
			url: 'https://example.org',
			query: {},
			rawBody: '{}',
			headers: {
				'x-sonos-namespace': 'global',
				'x-sonos-event-seq-id': '1',
				'x-sonos-type': type,
				'x-sonos-target-type': 'groupId',
				'x-sonos-target-value': 'room',
				'x-sonos-event-signature': signature,
			},
		};
		expect(webhookContract.verify(req, 'secret')).toBe(true);
		expect(webhookContract.verify(req, 'other')).toBe(false);
		expect(webhookContract.eventName(req)).toBe(
			type === 'futureEvent' ? null : 'groups.coordinatorChanged',
		);
	},
);
it.each(['GROUP_STATUS_MOVED', 'GROUP_STATUS_GONE'])(
	'explains %s',
	async (groupStatus) => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ groupStatus }, { status: 404 }));
		await expect(
			// The test supplies only the credential and callbacks this handler reads from the bound context.
			endpoints.playback.play({ key: 'test' } as never, { groupId: 'g' }),
		).rejects.toThrow(groupStatus + '. Read groups.getGroups');
	},
);
it('normalizes empty lists and isolates queue replacement', async () => {
	for (const data of [
		{},
		{ households: null, groups: null, playlists: null },
	]) {
		jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json(data));
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const ctx = { key: 'sample' } as never;
		expect((await endpoints.households.list(ctx, {})).households).toEqual([]);
		expect(
			(await endpoints.groups.getGroups(ctx, { householdId: 'a' })).groups,
		).toEqual([]);
		expect(
			(await endpoints.playlists.getPlaylists(ctx, { householdId: 'a' }))
				.playlists,
		).toEqual([]);
	}
	expect(
		endpointSchemas['favorites.loadFavorite'].input.safeParse({
			groupId: 'a',
			body: { favoriteId: '1', action: 'REPLACE' },
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['playlists.loadPlaylist'].input.safeParse({
			groupId: 'a',
			body: { playlistId: '1', action: 'REPLACE' },
		}).success,
	).toBe(false);
});

import { routes } from './endpoints/routes';

it('keeps consequential actions and their approval text visible', () => {
	expect(routes['audioClip.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['favorites.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['groups.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['groupVolume.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playback.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playbackMetadata.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playbackSession.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playerVolume.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playlists.subscribe'].description).toContain(
		'os returns 403. Renew within three days.',
	);

	expect(routes['playbackSession.seek'].description).toContain(
		'llow the corresponding playback command.',
	);

	expect(routes['playbackSession.seekRelative'].description).toContain(
		'llow the corresponding playback command.',
	);

	expect(routes['favorites.loadFavorite'].description).toContain(
		'default. Playback can start immediately.',
	);

	expect(routes['playlists.loadPlaylist'].description).toContain(
		'default. Playback can start immediately.',
	);

	expect(routes['audioClip.unsubscribe'].riskLevel).toBe('write');

	expect(routes['favorites.unsubscribe'].riskLevel).toBe('write');

	expect(routes['groups.unsubscribe'].riskLevel).toBe('write');

	expect(routes['groupVolume.unsubscribe'].riskLevel).toBe('write');

	expect(routes['playback.unsubscribe'].riskLevel).toBe('write');

	expect(routes['playbackMetadata.unsubscribe'].riskLevel).toBe('write');

	expect(routes['playbackSession.unsubscribe'].riskLevel).toBe('write');

	expect(routes['playerVolume.unsubscribe'].riskLevel).toBe('write');

	expect(routes['playlists.unsubscribe'].riskLevel).toBe('write');

	expect(routes['favorites.loadFavorite'].riskLevel).toBe('write');

	expect(routes['playlists.loadPlaylist'].riskLevel).toBe('write');
});

it.each(['', 'null'])(
	'rejects absent discovery envelopes %p',
	async (payload) => {
		// The test supplies only the credential and callbacks this handler reads from the bound context.
		const ctx = { key: 'sample' } as never;
		const spy = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(payload));
		try {
			await expect(endpoints.households.list(ctx, {})).rejects.toThrow(
				'Invalid or empty',
			);
			await expect(
				endpoints.groups.getGroups(ctx, { householdId: 'a' }),
			).rejects.toThrow('Invalid or empty');
			await expect(
				endpoints.playlists.getPlaylists(ctx, { householdId: 'a' }),
			).rejects.toThrow('Invalid or empty');
		} finally {
			spy.mockRestore();
		}
	},
);
