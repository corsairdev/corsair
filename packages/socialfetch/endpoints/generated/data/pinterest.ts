// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const pinterestOperations: Record<string, () => unknown> = {
	'pinterest.getPin': () => ({
		vendorId: 'pinterest.pin.get',
		method: 'GET',
		path: '/v1/pinterest/pins',
		fields: [
			['url', 'query', 'url'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Pinterest pin.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				pin: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						altText: { type: 'string', nullable: true },
						link: { type: 'string', nullable: true },
						domain: { type: 'string', nullable: true },
						dominantColor: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						images: {
							type: 'object',
							nullable: true,
							properties: {
								orig: {
									type: 'object',
									nullable: true,
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
								size236: {
									type: 'object',
									nullable: true,
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
								size474: {
									type: 'object',
									nullable: true,
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
								size564: {
									type: 'object',
									nullable: true,
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
								size736: {
									type: 'object',
									nullable: true,
									properties: {
										url: { type: 'string', nullable: true },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
						},
						video: { $ref: 'pinterest.Video', nullable: true },
						pinner: { $ref: 'pinterest.Pinner', nullable: true },
						originPinner: { $ref: 'pinterest.Pinner', nullable: true },
						isRepin: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the pin is a save of another user's pin, when available.",
						},
						board: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						richPin: { $ref: 'pinterest.RichPin', nullable: true },
						visualAnnotations: { type: 'array', items: { type: 'string' } },
						metrics: {
							type: 'object',
							properties: {
								saves: { type: 'integer', nullable: true },
								comments: { type: 'integer', nullable: true },
								reactions: { type: 'integer', nullable: true },
								repins: { type: 'integer', nullable: true },
								shares: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'pinterest.getProfile': () => ({
		vendorId: 'pinterest.profile.get',
		method: 'GET',
		path: '/v1/pinterest/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Pinterest username to look up, with or without a leading @, such as `target`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						"Whether the profile was found. `private`: the profile exists but isn't public.",
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['pinterest'] },
						platformUserId: { type: 'string' },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: {
							type: 'string',
							nullable: true,
							description:
								'Profile cover banner image URL (highest available resolution). Null when the profile has no custom cover image or the value is unavailable.',
						},
						profileUrl: { type: 'string' },
						canonicalDomain: {
							type: 'string',
							nullable: true,
							description:
								"Pinterest's regional canonical domain for the profile, such as 'uk.pinterest.com', 'de.pinterest.com', or 'www.pinterest.com'. Null when unavailable.",
						},
						canonicalCountryCode: {
							type: 'string',
							nullable: true,
							description:
								"Two-letter ISO 3166-1 alpha-2 country code derived from canonicalDomain when it uses a country subdomain (for example 'GB' from 'uk.pinterest.com').",
						},
						websiteUrl: { type: 'string', nullable: true },
						websiteVerified: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether Pinterest has verified the owner's claim to the website. Null when there is no website or the value is unavailable.",
						},
						verifiedDomains: {
							type: 'array',
							nullable: true,
							description:
								'Claimed and verified website domains linked to the profile. Null when unavailable.',
							items: { type: 'string' },
						},
						impressumUrl: {
							type: 'string',
							nullable: true,
							description:
								'Legal imprint (Impressum) URL listed on the profile, commonly set by German and Austrian accounts. Null when unset or unavailable.',
						},
						verified: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the profile carries Pinterest's verified badge. Null when unavailable.",
						},
						verifiedMerchant: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether Pinterest lists the profile as a verified merchant. Null when unavailable.',
						},
						isBusiness: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the account is a Pinterest business or creator partner profile. Null when unavailable.',
						},
						accountType: {
							type: 'string',
							nullable: true,
							description:
								"Pinterest business account classification when set, such as 'influencer_public_figure_or_celebrity', 'blogger', 'publisher_or_media', 'retailer', or 'local_retail_store'. Null for personal accounts, unset defaults, or when unavailable.",
						},
						businessName: {
							type: 'string',
							nullable: true,
							description:
								'Business or creator partner name when set. Null when unset or unavailable.',
						},
						businessCategory: {
							type: 'string',
							nullable: true,
							description:
								"Pinterest business vertical or niche category when set (for example 'HOME', 'FOOD_AND_DRINK', 'FASHION', 'BEAUTY'). Null when unset or unavailable.",
						},
						pronouns: {
							type: 'array',
							nullable: true,
							description:
								"Pronouns displayed on the profile when set (for example ['she/her']). Null when unavailable.",
							items: { type: 'string' },
						},
						contact: {
							type: 'object',
							nullable: true,
							description:
								'Public business contact details listed on the Pinterest profile. Null for personal accounts or when unavailable.',
							properties: {
								email: { type: 'string', nullable: true },
								phone: { type: 'string', nullable: true },
								phoneCountryCode: {
									type: 'string',
									nullable: true,
									description:
										'Two-letter ISO 3166-1 alpha-2 country code from the business contact phone setting. Can be populated even when no phone number is listed.',
								},
								phoneDialCode: {
									type: 'string',
									nullable: true,
									description:
										"International calling code from the business contact phone setting (for example '44' or '1').",
								},
								messagingEnabled: { type: 'boolean', nullable: true },
								address: {
									type: 'object',
									nullable: true,
									properties: {
										street: { type: 'string', nullable: true },
										extraStreet: { type: 'string', nullable: true },
										city: { type: 'string', nullable: true },
										region: { type: 'string', nullable: true },
										postalCode: { type: 'string', nullable: true },
										countryCode: { type: 'string', nullable: true },
									},
								},
							},
						},
						socialLinks: {
							type: 'object',
							nullable: true,
							description:
								'Cross-platform accounts and storefronts linked to the Pinterest profile. Null when none are connected or unavailable.',
							properties: {
								instagram: {
									type: 'object',
									nullable: true,
									properties: {
										handle: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
								amazonStorefront: {
									type: 'object',
									nullable: true,
									properties: {
										name: { type: 'string', nullable: true },
										url: {
											type: 'string',
											nullable: true,
											description:
												'Amazon storefront URL, which often carries a local Amazon TLD such as amazon.co.uk or amazon.de.',
										},
										storefrontId: { type: 'string', nullable: true },
									},
								},
							},
						},
						createdAt: {
							type: 'string',
							nullable: true,
							description:
								'When the account was created (ISO-8601 UTC). Null when unavailable.',
						},
						lastPinAt: {
							type: 'string',
							nullable: true,
							description:
								'When the account last saved a pin (ISO-8601 UTC). Useful for checking whether a creator is active. Null when the account has never saved a pin or the value is unavailable.',
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						pins: { type: 'integer', nullable: true },
						boards: { type: 'integer', nullable: true },
						monthlyViews: {
							type: 'integer',
							nullable: true,
							description:
								'Monthly views shown on the profile. Pinterest caps large values: 10000001 means more than 10 million. Null when the owner hides it or the value is unavailable.',
						},
						monthlyReach: {
							type: 'integer',
							nullable: true,
							description:
								'Unique monthly audience reach shown on the profile. Pinterest also caps values above 10 million at 10000001, while profiles whose reach is below 10 million remain differentiated even when monthlyViews hits the cap.',
						},
						storyPins: {
							type: 'integer',
							nullable: true,
							description:
								'Number of Idea or Story pins created by the profile. Null when unavailable.',
						},
						groupBoards: {
							type: 'integer',
							nullable: true,
							description:
								'Number of collaborative group boards on the profile. Null when unavailable.',
						},
					},
				},
			},
		},
	}),
	'pinterest.getTopic': () => ({
		vendorId: 'pinterest.topic.get',
		method: 'GET',
		path: '/v1/pinterest/topics',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Link to the Pinterest ideas page of the topic, such as `https://www.pinterest.com/ideas/home-decor/935249274030/`.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				topic: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string' },
						searchCount: {
							type: 'integer',
							nullable: true,
							description:
								"Pinterest's own search count for the topic. Pinterest does not say over what period, so read it as relative interest, not monthly searches or people.",
						},
						updatedAt: { type: 'string', nullable: true },
						refinements: {
							type: 'array',
							nullable: true,
							description:
								'Narrower topics shown as chips on the ideas page. Empty when there are none; null when Pinterest did not provide them.',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									name: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'pinterest.listBoardPins': () => ({
		vendorId: 'pinterest.board.pins.list',
		method: 'GET',
		path: '/v1/pinterest/boards/pins',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Pinterest board.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				pins: { type: 'array', items: { $ref: 'pinterest.Pins' } },
				page: { $ref: 'pinterest.Page' },
			},
		},
	}),
	'pinterest.listProfileBoards': () => ({
		vendorId: 'pinterest.profile.boards.list',
		method: 'GET',
		path: '/v1/pinterest/profiles/{handle}/boards',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Pinterest username whose boards should be listed.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						"Whether the Pinterest profile was found. `private`: the profile exists but its boards aren't public.",
				},
				boards: {
					type: 'array',
					description:
						"Boards returned for this request. Empty when the profile isn't found or is private.",
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							pinCount: { type: 'integer', nullable: true },
							followerCount: { type: 'integer', nullable: true },
							sectionCount: { type: 'integer', nullable: true },
							isCollaborative: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether other people can save pins to the board, when available.',
							},
							collaboratorCount: { type: 'integer', nullable: true },
							coverImageUrl: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							privacy: { type: 'string', nullable: true },
							owner: { $ref: 'pinterest.Pinner', nullable: true },
						},
					},
				},
				page: { $ref: 'pinterest.Page' },
			},
		},
	}),
	'pinterest.listProfilePins': () => ({
		vendorId: 'pinterest.profile.pins.list',
		method: 'GET',
		path: '/v1/pinterest/profiles/{handle}/pins',
		fields: [
			['handle', 'path', 'handle'],
			['feed', 'query', 'feed'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Pinterest username to look up, with or without a leading @, such as `target`.',
				},
				feed: {
					type: 'string',
					enum: ['profile', 'created'],
					description:
						"`profile` (default): the pins on the profile's main grid, the owner's own and the ones they saved. `created`: only the pins on the profile's Created tab.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response. Pass it with the same handle and feed.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private'],
					description:
						"Whether the profile was found. `private`: the profile exists but its pins aren't public.",
				},
				pins: {
					type: 'array',
					description:
						"Pins on this page, in the order the profile shows them. Empty when the profile isn't found or is private.",
					items: { $ref: 'pinterest.Pins' },
				},
				page: { $ref: 'pinterest.Page' },
			},
		},
	}),
	'pinterest.searchPins': () => ({
		vendorId: 'pinterest.search.pins.list',
		method: 'GET',
		path: '/v1/pinterest/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for Pinterest pins.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer fields.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				pins: { type: 'array', items: { $ref: 'pinterest.Pins' } },
				page: { $ref: 'pinterest.Page' },
			},
		},
	}),
};
export const pinterestDefinitions: Record<string, () => unknown> = {
	'pinterest.Page': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more results are available.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
	'pinterest.Pinner': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			fullName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
	'pinterest.Pins': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			altText: { type: 'string', nullable: true },
			link: { type: 'string', nullable: true },
			domain: { type: 'string', nullable: true },
			dominantColor: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			image: {
				type: 'object',
				nullable: true,
				properties: {
					url: { type: 'string', nullable: true },
					width: { type: 'integer', nullable: true },
					height: { type: 'integer', nullable: true },
				},
			},
			video: { $ref: 'pinterest.Video', nullable: true },
			pinner: { $ref: 'pinterest.Pinner', nullable: true },
			originPinner: { $ref: 'pinterest.Pinner', nullable: true },
			isRepin: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether the pin is a save of another user's pin, when available.",
			},
			board: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string', nullable: true },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			richPin: { $ref: 'pinterest.RichPin', nullable: true },
			metrics: {
				type: 'object',
				properties: {
					saves: { type: 'integer', nullable: true },
					repins: { type: 'integer', nullable: true },
					reactions: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'pinterest.RichPin': () => ({
		type: 'object',
		properties: {
			type: {
				type: 'string',
				nullable: true,
				description:
					'Kind of rich pin as Pinterest labels it, such as `recipe`, `article` or `product`.',
			},
			title: { type: 'string', nullable: true },
			siteName: { type: 'string', nullable: true },
		},
	}),
	'pinterest.Video': () => ({
		type: 'object',
		properties: {
			url: {
				type: 'string',
				nullable: true,
				description:
					'Video URL: an MP4 file when Pinterest offers one, else an HLS (`.m3u8`) playlist.',
			},
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			durationMs: { type: 'integer', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
		},
	}),
};
