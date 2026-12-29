// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const linktreeOperations: Record<string, () => unknown> = {
	'linktree.getProfile': () => ({
		vendorId: 'linktree.profile.get',
		method: 'GET',
		path: '/v1/linktree/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Linktree handle to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: {
					type: 'object',
					nullable: true,
					description:
						'Profile when lookupStatus is `found`; null when `not_found`.',
					properties: {
						platform: { type: 'string', enum: ['linktree'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: {
							type: 'string',
							nullable: true,
							description:
								'Best available avatar image URL; null when the profile has only a blank placeholder.',
						},
						profileUrl: { type: 'string' },
						verified: { type: 'boolean' },
					},
				},
				links: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							url: { type: 'string' },
							type: {
								type: 'string',
								nullable: true,
								description:
									'Platform link type when available (e.g. CLASSIC, SPOTIFY_ALBUM).',
							},
							thumbnailUrl: { type: 'string', nullable: true },
							position: { type: 'integer', nullable: true },
						},
					},
				},
				socials: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							platform: {
								type: 'string',
								description:
									'Normalized social platform slug (e.g. instagram, tiktok, email).',
							},
							url: { type: 'string' },
						},
					},
				},
			},
		},
	}),
};
export const linktreeDefinitions: Record<string, () => unknown> = {};
