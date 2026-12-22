// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const komiOperations: Record<string, () => unknown> = {
	'komi.getProfile': () => ({
		vendorId: 'komi.profile.get',
		method: 'GET',
		path: '/v1/komi/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						"Komi handle, the page's subdomain, e.g. `kimkardashian` for kimkardashian.komi.io. A leading @ or the full page URL is accepted.",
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
						platform: { type: 'string', enum: ['komi'] },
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
						userId: { type: 'string', nullable: true },
						firstName: { type: 'string', nullable: true },
						lastName: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						fanClubName: { type: 'string', nullable: true },
						fanClubBenefits: { type: 'string', nullable: true },
						hasBooking: { type: 'boolean', nullable: true },
						isActive: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether Komi reports the account as active. False for any other account status Komi reports; null when it gives none.',
						},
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
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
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
				sections: {
					type: 'array',
					description:
						"The page's visible blocks in display order, including blocks with no items here (sign-up forms, ticket widgets).",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							type: {
								type: 'string',
								description:
									'Block type as the page names it, e.g. `LINK`, `PRODUCT`, `MUSIC`, `YOUTUBE_VIDEO`, `PODCAST`, `EVENTS`, `TEXT` or `DATA_CAPTURE_SIGNUP`.',
							},
							title: { type: 'string', nullable: true },
							position: { type: 'integer' },
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							itemCount: { type: 'integer' },
						},
					},
				},
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							url: { type: 'string' },
							price: { type: 'number', nullable: true },
							currency: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							platform: { type: 'string', enum: ['youtube', 'tiktok'] },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							authorName: { type: 'string', nullable: true },
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				music: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							kind: { type: 'string', nullable: true },
							artists: { type: 'array', items: { type: 'string' } },
							albumName: { type: 'string', nullable: true },
							releaseYear: { type: 'integer', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							previewUrl: { type: 'string', nullable: true },
							isrc: { type: 'string', nullable: true },
							upc: { type: 'string', nullable: true },
							links: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										platform: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				podcasts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							show: { type: 'string', nullable: true },
							publisher: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							previewUrl: { type: 'string', nullable: true },
							links: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										platform: { type: 'string' },
										url: { type: 'string' },
									},
								},
							},
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				events: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							startsAt: {
								type: 'string',
								nullable: true,
								description:
									'Start date and time as the page gives it (ISO 8601; a time without a zone is local to the venue).',
							},
							venueName: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							ticketUrl: { type: 'string', nullable: true },
							soldOut: { type: 'boolean', nullable: true },
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				texts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							content: { type: 'string' },
							position: { type: 'integer' },
							section: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
							group: {
								type: 'object',
								nullable: true,
								description:
									'The group heading the block sits under, when it is in a group.',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
};
export const komiDefinitions: Record<string, () => unknown> = {};
