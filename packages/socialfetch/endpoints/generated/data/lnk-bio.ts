// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const lnkBioOperations: Record<string, () => unknown> = {
	'lnkBio.getProfile': () => ({
		vendorId: 'lnk_bio.profile.get',
		method: 'GET',
		path: '/v1/lnk-bio/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 128,
					pattern: '^[A-Za-z0-9._&+*@/-]+$',
					description:
						'lnk.bio handle, case preserved, e.g. `sportsillustrated`, `Curate.in`, `S&S` or `@brastel.thai`. A percent-encoded handle is accepted in the public path.',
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
						platform: { type: 'string', enum: ['lnk-bio'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: {
							type: 'string',
							nullable: true,
							description:
								'Best available avatar image URL; null when the profile has only a blank placeholder.',
						},
						profileUrl: {
							type: 'string',
							description:
								'The public lnk.bio profile URL; a custom domain is in `customDomainUrl`.',
						},
						verified: { type: 'boolean' },
						id: { type: 'string', nullable: true },
						connectedUsername: {
							type: 'string',
							nullable: true,
							description:
								'The connected Instagram or TikTok style name, when the profile has one.',
						},
						timezone: { type: 'string', nullable: true },
						customDomainUrl: {
							type: 'string',
							nullable: true,
							description:
								"The profile's custom domain, when it is served from one and it is not lnk.bio.",
						},
						shareImageUrl: { type: 'string', nullable: true },
						welcomePlaceholder: {
							type: 'boolean',
							description:
								"True when the profile shows Lnk.Bio's `Welcome to Lnk.Bio` placeholder instead of content.",
						},
						pages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
									heading: { type: 'string', nullable: true },
									text: {
										type: 'string',
										nullable: true,
										description:
											'Descriptive text shown on an extra page tab, when it has some.',
									},
								},
							},
						},
					},
				},
				links: { type: 'array', items: { $ref: 'lnkBio.Link' } },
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
							title: { type: 'string', nullable: true },
							networkCode: { type: 'string' },
						},
					},
				},
				linksTotal: {
					type: 'integer',
					nullable: true,
					description:
						'Total number of links when known, otherwise null; list the links for the full count.',
				},
				linksTruncated: {
					type: 'boolean',
					description:
						'True when the links list may be incomplete; call the links route for the full list.',
				},
				embeds: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							provider: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'lnkBio.listLinks': () => ({
		vendorId: 'lnk_bio.profile.links.list',
		method: 'GET',
		path: '/v1/lnk-bio/profiles/{handle}/links',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 128,
					pattern: '^[A-Za-z0-9._&+*@/-]+$',
					description:
						'lnk.bio handle, case preserved, e.g. `sportsillustrated`, `Curate.in`, `S&S` or `@brastel.thai`. A percent-encoded handle is accepted in the public path.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. Start without one; it only works for the same handle.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description: 'Links per page, 1 to 200. Default: 100.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				handle: { type: 'string' },
				links: { type: 'array', items: { $ref: 'lnkBio.Link' } },
				linksTotal: {
					type: 'integer',
					nullable: true,
					description:
						'Total number of links when known, otherwise null; it can be larger than this page.',
				},
				page: { $ref: 'lnkBio.Page' },
			},
		},
	}),
	'lnkBio.listProfiles': () => ({
		vendorId: 'lnk_bio.profiles.list',
		method: 'GET',
		path: '/v1/lnk-bio/profiles',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['modifiedSince', 'query', 'modifiedSince'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. Start without one; a page can be empty while `page.hasMore` is true, so keep following it. It only works for the same `modifiedSince` filter.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 500,
					description: 'Profiles per page, 1 to 500. Default: 100.',
				},
				modifiedSince: {
					type: 'string',
					description:
						'Only profiles last modified at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds; no zone means UTC. A page can be empty while `page.hasMore` is true; follow `page.nextCursor`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				profiles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							handle: { type: 'string' },
							profileUrl: { type: 'string' },
							lastModified: { type: 'string', nullable: true },
							changeFrequency: { type: 'string', nullable: true },
							priority: { type: 'number', nullable: true },
						},
					},
				},
				page: { $ref: 'lnkBio.Page' },
			},
		},
	}),
	'lnkBio.searchLinks': () => ({
		vendorId: 'lnk_bio.profile.links.search',
		method: 'GET',
		path: '/v1/lnk-bio/profiles/{handle}/links/search',
		fields: [
			['handle', 'path', 'handle'],
			['query', 'query', 'query'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 128,
					pattern: '^[A-Za-z0-9._&+*@/-]+$',
					description:
						'lnk.bio handle, case preserved, e.g. `sportsillustrated`, `Curate.in`, `S&S` or `@brastel.thai`. A percent-encoded handle is accepted in the public path.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						"Text to search for inside one profile's links, 1 to 100 characters, e.g. `draft`.",
				},
			},
			required: ['handle', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				handle: { type: 'string' },
				query: { type: 'string' },
				links: { type: 'array', items: { $ref: 'lnkBio.Link' } },
				truncatedAtLimit: {
					type: 'boolean',
					description:
						"True when 30 matches came back, the endpoint's per-search maximum.",
				},
				page: { $ref: 'lnkBio.Page' },
			},
		},
	}),
};
export const lnkBioDefinitions: Record<string, () => unknown> = {
	'lnkBio.Link': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			url: {
				type: 'string',
				nullable: true,
				description:
					'Destination URL; null for a block link such as a contact form.',
			},
			type: {
				type: 'string',
				nullable: true,
				description:
					'Platform link type when available (e.g. CLASSIC, SPOTIFY_ALBUM).',
			},
			thumbnailUrl: { type: 'string', nullable: true },
			position: {
				type: 'integer',
				nullable: true,
				description:
					"Zero-based position in the profile's link list when known; on search, null for links not in the profile's first 48.",
			},
			group: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					title: { type: 'string', nullable: true },
				},
			},
			badge: { type: 'string', nullable: true },
			blockType: {
				type: 'string',
				nullable: true,
				description:
					'Block type when the link opens a block instead of a URL, e.g. `form`.',
			},
		},
	}),
	'lnkBio.Page': () => ({
		type: 'object',
		properties: {
			hasMore: {
				type: 'boolean',
				description:
					'Whether another page is available. On the directory, a page can be empty while this is true; follow `page.nextCursor`.',
			},
			nextCursor: { type: 'string', nullable: true },
		},
	}),
};
