// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const pillarOperations: Record<string, () => unknown> = {
	'pillar.getProfile': () => ({
		vendorId: 'pillar.profile.get',
		method: 'GET',
		path: '/v1/pillar/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Pillar handle, the page path, e.g. `angelstrife` for pillar.io/angelstrife. A leading @ or the full page URL is accepted.',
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
						platform: { type: 'string', enum: ['pillar'] },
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
						tagline: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						bannerImageUrl: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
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
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							type: {
								type: 'string',
								description:
									'Block type as the page names it, e.g. `CUSTOM_LINK`, `FEATURED_PRODUCT`, `FEATURED_VIDEO`, `DIGITAL_PRODUCT`, `EXPERIENCE`, `LEAD_CAPTURE` or `LAYOUT_HEADER`.',
							},
							title: { type: 'string', nullable: true },
							position: { type: 'integer' },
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
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							url: { type: 'string' },
							price: { type: 'number', nullable: true },
							currency: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							brandName: { type: 'string', nullable: true },
							brandUrl: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							position: { type: 'integer' },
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
				offers: {
					type: 'array',
					description:
						'Digital products, courses, sessions and requests the creator sells, in display order.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							kind: {
								type: 'string',
								enum: [
									'digital_product',
									'digital_course',
									'experience',
									'fan_request',
								],
								description:
									'What the creator sells: a download, a course, a booked session or a personal request.',
							},
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							price: { type: 'number', nullable: true },
							discountedPrice: { type: 'number', nullable: true },
							currency: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							position: { type: 'integer' },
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
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							url: { type: 'string' },
							position: { type: 'integer' },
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
				embeds: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							url: { type: 'string' },
							position: { type: 'integer' },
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
				mediaKit: {
					type: 'object',
					nullable: true,
					properties: {
						url: {
							type: 'string',
							description:
								'The public media kit URL, `https://pillar.io/{handle}/mediakit`.',
						},
						gated: {
							type: 'boolean',
							description:
								"True when the creator asks visitors for an email or a passcode before showing the kit; the kit's contents are then not returned.",
						},
						brandCollaborations: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									brandName: { type: 'string', nullable: true },
									brandUrl: { type: 'string', nullable: true },
									logoUrl: { type: 'string', nullable: true },
									projectName: { type: 'string', nullable: true },
									projectDescription: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
};
export const pillarDefinitions: Record<string, () => unknown> = {};
