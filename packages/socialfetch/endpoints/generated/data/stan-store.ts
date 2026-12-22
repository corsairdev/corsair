// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const stanStoreOperations: Record<string, () => unknown> = {
	'stanStore.getAvailability': () => ({
		vendorId: 'stan_store.product.availability.get',
		method: 'GET',
		path: '/v1/stan-store/creators/{handle}/products/{slug}/availability',
		fields: [
			['handle', 'path', 'handle'],
			['slug', 'path', 'slug'],
			['timezone', 'query', 'timezone'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 47,
					pattern: '^[A-Za-z0-9._-]+$',
					description:
						'Stan Store handle, with its canonical case. Letters, numbers, dots, underscores and hyphens; 2 to 47 characters.',
				},
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Product slug from a product page, e.g. `retirement-bingo`. Case-insensitive at Stan; the canonical slug is returned.',
				},
				timezone: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						"IANA timezone for the requested slots. Default: the product's own timezone.",
				},
				startDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						'First day of the window as `YYYY-MM-DD`. Default: today in the requested timezone.',
				},
				endDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description:
						"Last day of the window as `YYYY-MM-DD`. Default: 14 days after `startDate`; the product's booking window caps it.",
				},
			},
			required: ['handle', 'slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the product or its booking configuration does not exist.',
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['never_existed', 'deleted', null],
					description:
						'`deleted` when the store was deactivated, `never_existed` when the handle never existed, or null when Stan Store does not say which.',
				},
				handle: { type: 'string' },
				productSlug: { type: 'string' },
				product: { $ref: 'stanStore.Product', nullable: true },
				kind: {
					type: 'string',
					enum: ['meeting', 'webinar', 'none'],
					description:
						'`meeting` for free slots, `webinar` for sessions, `none` when the product takes no bookings.',
				},
				timezone: { type: 'string', nullable: true },
				startDate: { type: 'string', nullable: true },
				endDate: { type: 'string', nullable: true },
				slots: {
					type: 'array',
					description:
						'Free meeting slots in the window; empty for a webinar or a product with no bookings.',
					items: {
						type: 'object',
						properties: {
							start: {
								type: 'string',
								description:
									"Slot start as ISO 8601 with the requested (or product) timezone's UTC offset.",
							},
							end: { type: 'string' },
						},
					},
				},
				sessions: {
					type: 'array',
					description:
						'Webinar sessions in the window; empty for a meeting or a product with no bookings.',
					items: {
						type: 'object',
						properties: {
							start: { type: 'string' },
							end: { type: 'string' },
							timezone: { type: 'string' },
							availableSeats: {
								type: 'integer',
								nullable: true,
								description:
									'Seats left in the session; null when Stan Store does not say.',
							},
							bookedSeats: { type: 'integer', nullable: true },
						},
					},
				},
			},
		},
	}),
	'stanStore.getCreator': () => ({
		vendorId: 'stan_store.creator.get',
		method: 'GET',
		path: '/v1/stan-store/creators/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 47,
					pattern: '^[A-Za-z0-9._-]+$',
					description:
						'Stan Store handle, with its canonical case. Letters, numbers, dots, underscores and hyphens; 2 to 47 characters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the handle never existed or the store was deactivated.',
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['never_existed', 'deleted', null],
					description:
						'`deleted` when the store was deactivated, `never_existed` when the handle never existed, or null when Stan Store does not say which.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['stan-store'] },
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
						verified: { type: 'boolean', nullable: true },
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
				paymentMethods: {
					type: 'array',
					items: { type: 'string', enum: ['stripe', 'paypal'] },
				},
				language: { type: 'string', nullable: true },
				currency: { type: 'string', nullable: true },
				termsText: { type: 'string', nullable: true },
				storeId: { type: 'integer', nullable: true },
				storeName: { type: 'string', nullable: true },
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							order: { type: 'integer', nullable: true },
							title: { type: 'string', nullable: true },
							productIds: { type: 'array', items: { type: 'integer' } },
						},
					},
				},
				products: { type: 'array', items: { $ref: 'stanStore.Product2' } },
			},
		},
	}),
	'stanStore.getProduct': () => ({
		vendorId: 'stan_store.product.get',
		method: 'GET',
		path: '/v1/stan-store/creators/{handle}/products/{slug}',
		fields: [
			['handle', 'path', 'handle'],
			['slug', 'path', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 47,
					pattern: '^[A-Za-z0-9._-]+$',
					description:
						'Stan Store handle, with its canonical case. Letters, numbers, dots, underscores and hyphens; 2 to 47 characters.',
				},
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Product slug from a product page, e.g. `retirement-bingo`. Case-insensitive at Stan; the canonical slug is returned.',
				},
			},
			required: ['handle', 'slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the product does not exist under this creator.',
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['never_existed', 'deleted', null],
					description:
						'`deleted` when the store was deactivated, `never_existed` when the handle never existed, or null when Stan Store does not say which.',
				},
				handle: { type: 'string' },
				profileUrl: { type: 'string' },
				product: { $ref: 'stanStore.Product', nullable: true },
			},
		},
	}),
	'stanStore.listCreators': () => ({
		vendorId: 'stan_store.creators.list',
		method: 'GET',
		path: '/v1/stan-store/creators',
		fields: [
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
			['prefix', 'query', 'prefix'],
			['hasProducts', 'query', 'hasProducts'],
		],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 2048,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same `prefix` and `hasProducts` filters.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Creators per page, 1 to 1000. Default: 100.',
				},
				prefix: {
					type: 'string',
					minLength: 1,
					maxLength: 47,
					pattern: '^[A-Za-z0-9._-]+$',
					description:
						'Only creators whose handle starts with this prefix (case-insensitive); 1 to 47 letters, digits, dots, underscores or hyphens, e.g. `Al`. A filtered page can be empty while `page.hasMore` is true; follow `nextCursor`.',
				},
				hasProducts: {
					type: 'boolean',
					description:
						'Filter on whether the creator has at least one product page. An unknown count at a page boundary never matches `false`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found'],
					description:
						'The directory answered; branch on it like every other route.',
				},
				creators: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							handle: { type: 'string' },
							profileUrl: { type: 'string' },
							productPageCount: {
								type: 'integer',
								nullable: true,
								description:
									"Product-page URLs for this creator. Null when the page boundary splits the creator's block, so the count is incomplete; the directory then never matches the creator for `hasProducts=false`.",
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: {
							type: 'boolean',
							description:
								'True when another page exists. With `prefix` or `hasProducts`, a page can hold no creators while this is true; the match can be on a later page.',
						},
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor for the next page; null after the last page. An empty `creators` array with `hasMore: true` is not the end, so keep following `nextCursor`.',
						},
					},
				},
			},
		},
	}),
	'stanStore.listProducts': () => ({
		vendorId: 'stan_store.products.list',
		method: 'GET',
		path: '/v1/stan-store/creators/{handle}/products',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 2,
					maxLength: 47,
					pattern: '^[A-Za-z0-9._-]+$',
					description:
						'Stan Store handle, with its canonical case. Letters, numbers, dots, underscores and hyphens; 2 to 47 characters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				reason: {
					type: 'string',
					nullable: true,
					enum: ['never_existed', 'deleted', null],
					description:
						'`deleted` when the store was deactivated, `never_existed` when the handle never existed, or null when Stan Store does not say which.',
				},
				handle: { type: 'string' },
				profileUrl: { type: 'string' },
				products: {
					type: 'array',
					description:
						'Products the creator lists, in store order. Product pages that exist but are not shown on the store page are not included.',
					items: { $ref: 'stanStore.Product2' },
				},
				productPageCount: {
					type: 'integer',
					description:
						"Number of listed products that have a product page. Product pages that are not shown on the creator's store page are not counted.",
				},
				includesUnlisted: {
					type: 'boolean',
					enum: [false],
					description:
						'Always false: this route lists only the products the creator shows on the store page. A product page can exist without being shown there and is not included in this list.',
				},
			},
		},
	}),
};
export const stanStoreDefinitions: Record<string, () => unknown> = {
	'stanStore.Link': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			embedUrl: { type: 'string', nullable: true },
			embedType: { type: 'string', nullable: true },
			isFunnel: { type: 'boolean', nullable: true },
		},
	}),
	'stanStore.Price': () => ({
		type: 'object',
		properties: {
			amount: { type: 'number', nullable: true },
			currency: {
				type: 'string',
				nullable: true,
				description:
					"Currency the storefront shows the price in: the creator's display currency.",
			},
			saleAmount: { type: 'number', nullable: true },
			interval: { type: 'string', nullable: true },
			membershipDuration: { type: 'number', nullable: true },
			installments: {
				type: 'object',
				nullable: true,
				properties: {
					enabled: {
						type: 'boolean',
						description:
							'Whether instalment payments are on. Always true here: the block is null when they are off.',
					},
					amount: { type: 'number', nullable: true },
					count: { type: 'integer', nullable: true },
					interval: {
						type: 'string',
						nullable: true,
						description:
							'How often an instalment is taken, as Stan Store names it (for example `month`).',
					},
				},
			},
			discountCodesAvailable: {
				type: 'boolean',
				description:
					'Whether the product accepts discount codes. The codes themselves are never returned.',
			},
		},
	}),
	'stanStore.Product': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			productId: { type: 'integer', nullable: true },
			slug: { type: 'string', nullable: true },
			type: {
				type: 'string',
				enum: [
					'digital_download',
					'course',
					'meeting',
					'webinar',
					'membership',
					'community',
					'fulfillment',
					'lead_magnet',
					'link',
					'referral_link',
					'other',
				],
				description:
					'Normalized page type. Raw Stan values use hyphens (`digital-download`, `lead-magnet`, `stan-referral-link`); this contract uses underscores.',
			},
			title: {
				type: 'string',
				nullable: true,
				description:
					'Product title; when the product has none, the title on its store button.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'Product description as plain text; links stay as Markdown `[text](url)`.',
			},
			descriptionLinks: {
				type: 'array',
				items: {
					type: 'object',
					properties: { text: { type: 'string' }, url: { type: 'string' } },
				},
			},
			descriptionImages: { type: 'array', items: { type: 'string' } },
			imageUrl: { type: 'string', nullable: true },
			tagline: {
				type: 'string',
				nullable: true,
				description:
					"Short line shown under the title on the product's store button.",
			},
			buttonText: { type: 'string', nullable: true },
			cardImageUrl: { type: 'string', nullable: true },
			price: { $ref: 'stanStore.Price' },
			link: { $ref: 'stanStore.Link', nullable: true },
			paymentOptions: {
				type: 'object',
				properties: { afterpay: { type: 'boolean' } },
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			order: {
				type: 'integer',
				nullable: true,
				description:
					'Display order on the storefront; it does not by itself say whether the page is listed.',
			},
			listed: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether this page is in the creator's listed store; null when that cannot be determined.",
			},
			section: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					title: { type: 'string', nullable: true },
				},
			},
			inventory: {
				type: 'object',
				properties: {
					managed: { type: 'boolean' },
					stock: { type: 'integer', nullable: true },
					lowStockThreshold: { type: 'integer', nullable: true },
				},
			},
			questions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						text: { type: 'string' },
						type: {
							type: 'string',
							description:
								'Question type as Stan Store names it (`phone`, `text`, `radio`, ...).',
						},
						required: { type: 'boolean' },
						options: {
							type: 'array',
							description:
								'Choice values for a choice or radio question; empty otherwise.',
							items: { type: 'string' },
						},
					},
				},
			},
			reviews: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						author: { type: 'string', nullable: true },
						text: { type: 'string', nullable: true },
						rating: { type: 'number', nullable: true },
						imageUrl: { type: 'string', nullable: true },
					},
				},
			},
			course: {
				type: 'object',
				nullable: true,
				properties: {
					lessons: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								title: { type: 'string' },
								dripped: {
									type: 'boolean',
									description:
										'Whether the lesson is released on a schedule instead of straight away.',
								},
							},
						},
					},
				},
			},
			meeting: {
				type: 'object',
				nullable: true,
				properties: {
					kind: { type: 'string', nullable: true },
					durationMinutes: { type: 'integer', nullable: true },
					timezone: { type: 'string', nullable: true },
					platform: { type: 'string', nullable: true },
					attendeesLimit: {
						type: 'integer',
						nullable: true,
						description:
							'Most people who can join one meeting; null when the creator sets no limit.',
					},
					bufferBeforeMinutes: { type: 'integer', nullable: true },
					bufferAfterMinutes: { type: 'integer', nullable: true },
					minNoticeHours: { type: 'integer', nullable: true },
					bookingWindowDays: {
						type: 'integer',
						nullable: true,
						description:
							'How many days ahead a buyer can book; null when the creator sets no limit.',
					},
					bookingSlug: { type: 'string', nullable: true },
					weeklyAvailability: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								weekday: {
									type: 'integer',
									description:
										'Day of the week, numbered 1 to 7 as Stan Store numbers them.',
								},
								ranges: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											start: {
												type: 'string',
												description:
													"Start of the range, as a time of day in the meeting's timezone.",
											},
											end: {
												type: 'string',
												description:
													"End of the range, as a time of day in the meeting's timezone.",
											},
										},
									},
								},
							},
						},
					},
				},
			},
			webinar: {
				type: 'object',
				nullable: true,
				properties: {
					durationMinutes: { type: 'integer', nullable: true },
					timezone: { type: 'string', nullable: true },
					platform: { type: 'string', nullable: true },
					attendeesLimit: {
						type: 'integer',
						nullable: true,
						description:
							'Most people who can join one session; null when the creator sets no limit.',
					},
					bookingSlug: { type: 'string', nullable: true },
					price: { $ref: 'stanStore.Price', nullable: true },
					sessions: {
						type: 'array',
						description:
							'Upcoming sessions. A session that has already started is not listed.',
						items: {
							type: 'object',
							properties: {
								date: { type: 'string', nullable: true },
								time: { type: 'string', nullable: true },
								bookedSeats: {
									type: 'integer',
									nullable: true,
									description:
										'Seats already taken when the storefront states them; null on a product page, where only the availability route carries seat counts.',
								},
								availableSeats: {
									type: 'integer',
									nullable: true,
									description:
										'Remaining seats when the storefront states them; null on a product page, where only the availability route carries seat counts.',
								},
							},
						},
					},
				},
			},
			upsell: {
				type: 'object',
				nullable: true,
				properties: {
					enabled: { type: 'boolean' },
					productId: {
						type: 'integer',
						nullable: true,
						description:
							'Store page id of the product on offer; null when the offer does not name one.',
					},
					headline: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					buttonText: { type: 'string', nullable: true },
					imageUrl: { type: 'string', nullable: true },
				},
			},
			affiliate: {
				type: 'object',
				properties: {
					enabled: { type: 'boolean' },
					commissionPercent: {
						type: 'number',
						nullable: true,
						description:
							'Commission an affiliate earns, as a percentage of the sale; null when none is set.',
					},
					termsText: { type: 'string', nullable: true },
				},
			},
			communityEnabled: { type: 'boolean' },
			ctaHeading: { type: 'string', nullable: true },
			ctaButtonText: { type: 'string', nullable: true },
		},
	}),
	'stanStore.Product2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			productId: { type: 'integer', nullable: true },
			slug: { type: 'string', nullable: true },
			type: {
				type: 'string',
				enum: [
					'digital_download',
					'course',
					'meeting',
					'webinar',
					'membership',
					'community',
					'fulfillment',
					'lead_magnet',
					'link',
					'referral_link',
					'other',
				],
				description:
					'Normalized page type. Raw Stan values use hyphens (`digital-download`, `lead-magnet`, `stan-referral-link`); this contract uses underscores.',
			},
			title: {
				type: 'string',
				nullable: true,
				description:
					'Product title; when the product has none, the title on its store button.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'Product description as plain text; links stay as Markdown `[text](url)`.',
			},
			descriptionLinks: {
				type: 'array',
				items: {
					type: 'object',
					properties: { text: { type: 'string' }, url: { type: 'string' } },
				},
			},
			descriptionImages: { type: 'array', items: { type: 'string' } },
			imageUrl: { type: 'string', nullable: true },
			tagline: {
				type: 'string',
				nullable: true,
				description:
					"Short line shown under the title on the product's store button.",
			},
			buttonText: { type: 'string', nullable: true },
			cardImageUrl: { type: 'string', nullable: true },
			price: { $ref: 'stanStore.Price' },
			link: { $ref: 'stanStore.Link', nullable: true },
			paymentOptions: {
				type: 'object',
				properties: { afterpay: { type: 'boolean' } },
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			order: {
				type: 'integer',
				nullable: true,
				description:
					'Display order on the storefront; it does not by itself say whether the page is listed.',
			},
			listed: {
				type: 'boolean',
				nullable: true,
				description:
					"Whether this page is in the creator's listed store; null when that cannot be determined.",
			},
			section: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					title: { type: 'string', nullable: true },
				},
			},
		},
	}),
};
