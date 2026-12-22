// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const trustpilotOperations: Record<string, () => unknown> = {
	'trustpilot.getBusiness': () => ({
		vendorId: 'trustpilot.business.get',
		method: 'GET',
		path: '/v1/trustpilot/business',
		fields: [['domain', 'query', 'domain']],
		input: {
			type: 'object',
			properties: {
				domain: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The business's Trustpilot domain, e.g. `www.amazon.com` (`domain` in search results), or its Trustpilot page URL. Trustpilot moves a domain to the form it lists, so `amazon.com` answers as `www.amazon.com`.",
				},
			},
			required: ['domain'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Trustpilot has no business with this domain.',
				},
				domain: {
					type: 'string',
					description:
						'The domain asked for, or the one Trustpilot moved it to (`www.amazon.com` for `amazon.com`).',
				},
				business: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						domain: {
							type: 'string',
							description:
								'Trustpilot domain, e.g. `www.amazon.com`: pass it as `domain` to the business and review endpoints.',
						},
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						logoUrl: { type: 'string', nullable: true },
						trustScore: { type: 'number', nullable: true },
						stars: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						reviewCountLast12Months: { type: 'integer', nullable: true },
						ratingDistribution: {
							type: 'object',
							nullable: true,
							properties: {
								one: { type: 'integer' },
								two: { type: 'integer' },
								three: { type: 'integer' },
								four: { type: 'integer' },
								five: { type: 'integer' },
							},
						},
						languages: {
							type: 'array',
							description:
								'Languages the reviews are written in, with counts: the values `language` accepts on the review endpoint.',
							items: {
								type: 'object',
								properties: {
									code: { type: 'string' },
									name: { type: 'string', nullable: true },
									reviewCount: { type: 'integer' },
								},
							},
						},
						categories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									isPrimary: { type: 'boolean', nullable: true },
								},
							},
						},
						countryCode: { type: 'string', nullable: true },
						contact: {
							type: 'object',
							properties: {
								address: { type: 'string', nullable: true },
								city: { type: 'string', nullable: true },
								zipCode: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
								email: { type: 'string', nullable: true },
								phone: { type: 'string', nullable: true },
							},
						},
						isClaimed: { type: 'boolean', nullable: true },
						claimedAt: { type: 'string', nullable: true },
						isClosed: { type: 'boolean', nullable: true },
						isTemporarilyClosed: { type: 'boolean', nullable: true },
						isCollectingReviews: { type: 'boolean', nullable: true },
						verification: {
							type: 'object',
							properties: {
								identity: { type: 'boolean', nullable: true },
								paymentMethod: { type: 'boolean', nullable: true },
								google: { type: 'boolean', nullable: true },
							},
						},
						replyBehavior: {
							type: 'object',
							properties: {
								replyPercentage: { type: 'number', nullable: true },
								averageDaysToReply: { type: 'number', nullable: true },
								negativeReviewCount: { type: 'integer', nullable: true },
								negativeReviewsRepliedCount: {
									type: 'integer',
									nullable: true,
								},
								lastReplyToNegativeReviewAt: { type: 'string', nullable: true },
							},
						},
						alerts: {
							type: 'array',
							description:
								'Warnings Trustpilot shows on the profile, e.g. about misuse of the platform.',
							items: { type: 'string' },
						},
						reviewSummary: { type: 'string', nullable: true },
						topics: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									summary: { type: 'string', nullable: true },
								},
							},
						},
						similarBusinesses: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									domain: {
										type: 'string',
										description:
											'Trustpilot domain, e.g. `www.amazon.com`: pass it as `domain` to the business and review endpoints.',
									},
									name: { type: 'string', nullable: true },
									url: { type: 'string' },
									logoUrl: { type: 'string', nullable: true },
									trustScore: { type: 'number', nullable: true },
									stars: { type: 'number', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'trustpilot.listBusinessReviews': () => ({
		vendorId: 'trustpilot.business.reviews.list',
		method: 'GET',
		path: '/v1/trustpilot/business/reviews',
		fields: [
			['domain', 'query', 'domain'],
			['sort', 'query', 'sort'],
			['language', 'query', 'language'],
			['stars', 'query', 'stars', 'comma'],
			['date', 'query', 'date'],
			['query', 'query', 'query'],
			['topic', 'query', 'topic'],
			['verified', 'query', 'verified'],
			['withReplies', 'query', 'withReplies'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				domain: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The business's Trustpilot domain, e.g. `www.amazon.com` (`domain` in search results), or its Trustpilot page URL. Trustpilot moves a domain to the form it lists, so `amazon.com` answers as `www.amazon.com`.",
				},
				sort: {
					type: 'string',
					enum: ['recency', 'relevance'],
					description:
						'`recency` (default): newest first. `relevance`: the order the site shows first.',
				},
				language: {
					type: 'string',
					pattern: '^[a-z]{2}$',
					description:
						"Only reviews written in this language, e.g. `en` or `de`. Omit for every language. The business endpoint's `languages` lists the codes with counts.",
				},
				stars: {
					type: 'array',
					minItems: 1,
					maxItems: 5,
					description:
						'Only reviews with these star ratings, e.g. `5` or `1,2`. Omit for every rating.',
					items: { type: 'integer', minimum: 1, maximum: 5 },
				},
				date: {
					type: 'string',
					enum: ['last30days', 'last3months', 'last6months', 'last12months'],
					description:
						'Only reviews from this period: `last30days`, `last3months`, `last6months` or `last12months`. Omit for all time.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only reviews that mention this text, e.g. `refund`.',
				},
				topic: {
					type: 'string',
					pattern: '^[a-z0-9_]{1,64}$',
					description:
						"Only reviews about this topic, e.g. `delivery_service`: an `id` from the business endpoint's `topics`.",
				},
				verified: {
					type: 'boolean',
					description:
						'`true`: only reviews Trustpilot verified as from a real customer.',
				},
				withReplies: {
					type: 'boolean',
					description: '`true`: only reviews the business replied to.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same parameters.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['domain'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when Trustpilot has no business with this domain; a business with no reviews (or none that match) is `found` with an empty list.',
				},
				domain: {
					type: 'string',
					description:
						'The domain asked for, or the one Trustpilot moved it to (`www.amazon.com` for `amazon.com`).',
				},
				businessId: { type: 'string', nullable: true },
				businessName: { type: 'string', nullable: true },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews that match the parameters, across every page. Only the first 200 of them can be listed: see `page.truncated`.',
				},
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string', nullable: true },
							text: { type: 'string', nullable: true },
							rating: { type: 'integer', nullable: true },
							language: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							experiencedAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							likes: { type: 'integer', nullable: true },
							isVerified: { type: 'boolean', nullable: true },
							verificationLevel: {
								type: 'string',
								nullable: true,
								description:
									'How Trustpilot labels it, e.g. `verified`, `invited` or `not-verified`.',
							},
							source: {
								type: 'string',
								nullable: true,
								description:
									'How it was collected, e.g. `Organic` (written unprompted) or an invitation channel.',
							},
							author: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									countryCode: { type: 'string', nullable: true },
									reviewCount: { type: 'integer', nullable: true },
									imageUrl: { type: 'string', nullable: true },
									isVerified: { type: 'boolean', nullable: true },
								},
							},
							reply: {
								type: 'object',
								nullable: true,
								properties: {
									text: { type: 'string', nullable: true },
									publishedAt: { type: 'string', nullable: true },
									updatedAt: { type: 'string', nullable: true },
								},
							},
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
								properties: {
									question: { type: 'boolean' },
									complaint: {
										type: 'boolean',
										description:
											'The author complains about a product, service, company, price or the content.',
									},
									purchaseIntent: {
										type: 'boolean',
										description:
											'The author wants or plans to buy, is choosing what to buy, or asks where or how to buy.',
									},
									sponsored: {
										type: 'boolean',
										description:
											'The text promotes or sells something: an ad, a paid partnership, an affiliate or shop link, a discount code or promotional spam.',
									},
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				page: { $ref: 'trustpilot.Page' },
			},
		},
	}),
	'trustpilot.searchBusinesses': () => ({
		vendorId: 'trustpilot.businesses.search',
		method: 'GET',
		path: '/v1/trustpilot/search',
		fields: [
			['query', 'query', 'query'],
			['minTrustScore', 'query', 'minTrustScore'],
			['minReviews', 'query', 'minReviews'],
			['claimed', 'query', 'claimed'],
			['location', 'query', 'location'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description:
						'Business name or keyword, e.g. `coffee` or `nike`, up to 100 characters. A domain such as `amazon.com` answers with that business.',
				},
				minTrustScore: {
					type: 'string',
					enum: ['3', '4', '4.5'],
					description:
						'Only businesses with at least this TrustScore: `3`, `4` or `4.5`.',
				},
				minReviews: {
					type: 'string',
					enum: ['25', '50', '100', '250', '500'],
					description:
						'Only businesses with at least this many reviews: `25`, `50`, `100`, `250` or `500`.',
				},
				claimed: {
					type: 'boolean',
					description:
						'`true`: only businesses that have claimed their profile.',
				},
				location: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only businesses in this place, e.g. `London`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Pass `page.nextCursor` from the previous response to get the next page. It only works with the same parameters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				totalResults: { type: 'integer', nullable: true },
				businesses: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							domain: {
								type: 'string',
								description:
									'Trustpilot domain, e.g. `www.amazon.com`: pass it as `domain` to the business and review endpoints.',
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string' },
							logoUrl: { type: 'string', nullable: true },
							trustScore: { type: 'number', nullable: true },
							stars: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							websiteUrl: { type: 'string', nullable: true },
							email: { type: 'string', nullable: true },
							phone: { type: 'string', nullable: true },
							location: {
								type: 'object',
								properties: {
									address: { type: 'string', nullable: true },
									city: { type: 'string', nullable: true },
									zipCode: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
								},
							},
							categories: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
									},
								},
							},
							isRecommended: { type: 'boolean', nullable: true },
						},
					},
				},
				categories: {
					type: 'array',
					description:
						'Categories that match the query, on the first page only (empty after it).',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							parentName: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'trustpilot.Page' },
			},
		},
	}),
};
export const trustpilotDefinitions: Record<string, () => unknown> = {
	'trustpilot.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: { type: 'string', nullable: true },
			truncated: {
				type: 'boolean',
				description:
					'True when more rows exist than this list can reach: it stops here before its end, and `totalResults` gives the true total.',
			},
		},
	}),
};
