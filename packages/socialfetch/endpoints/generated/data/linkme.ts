// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const linkmeOperations: Record<string, () => unknown> = {
	'linkme.getProfile': () => ({
		vendorId: 'linkme.profile.get',
		method: 'GET',
		path: '/v1/linkme/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Linkme handle, the profile path, e.g. `danucd` for link.me/danucd. A leading @ or the full profile URL is accepted.',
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
					properties: {
						platform: { type: 'string', enum: ['linkme'] },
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
						id: { type: 'string' },
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						followers: {
							type: 'integer',
							nullable: true,
							description:
								'Total followers across the connected accounts, as the profile shows it.',
						},
						profileViews: { type: 'string', nullable: true },
						private: { type: 'boolean' },
						adult: { type: 'boolean' },
						customDomainUrl: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
					},
				},
				links: {
					type: 'array',
					description:
						'Featured links in display order, with carousel links in place.',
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
									'The service the link points at as the profile labels it, e.g. `youtube`, `spotify` or `link`.',
							},
							thumbnailUrl: { type: 'string', nullable: true },
							position: { type: 'integer' },
							description: { type: 'string', nullable: true },
							group: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				linksTotal: {
					type: 'integer',
					nullable: true,
					description:
						'How many links the profile has, counted as in `links` (each carousel link counts). It equals the number of links returned when the response holds every link, and is null when it does not (`linksTruncated`).',
				},
				linksTruncated: {
					type: 'boolean',
					description:
						'True when the links list may be incomplete: the profile has more featured entries than the first page the site sends.',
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
				gallery: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							url: { type: 'string' },
							position: { type: 'integer' },
						},
					},
				},
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: {
								type: 'string',
								description:
									'Section name as the profile names it, e.g. `web_links`, `bio`, `featured_links`, `gallery`, `contact_info` or `shop`.',
							},
							position: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
};
export const linkmeDefinitions: Record<string, () => unknown> = {};
