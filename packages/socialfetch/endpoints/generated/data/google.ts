// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const googleOperations: Record<string, () => unknown> = {
	'google.getAdLibraryAd': () => ({
		vendorId: 'google.adLibrary.ad.get',
		method: 'GET',
		path: '/v1/google/ad-library/ads',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Public Google Ad Transparency URL for the creative.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				ad: {
					type: 'object',
					nullable: true,
					properties: {
						advertiserId: { type: 'string' },
						creativeId: { type: 'string' },
						url: { type: 'string', nullable: true },
						format: { type: 'string', nullable: true },
						firstShown: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp for when the ad was first shown, when available.',
						},
						lastShown: {
							type: 'string',
							nullable: true,
							description:
								'ISO-8601 timestamp for when the ad was last shown, when available.',
						},
						overallImpressions: {
							type: 'object',
							nullable: true,
							properties: {
								min: { type: 'integer', nullable: true },
								max: { type: 'integer', nullable: true },
							},
						},
						creativeRegions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									regionCode: { type: 'string', nullable: true },
									regionName: { type: 'string', nullable: true },
								},
							},
						},
						regionStats: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									regionCode: { type: 'string', nullable: true },
									regionName: { type: 'string', nullable: true },
									firstShown: {
										type: 'string',
										nullable: true,
										description:
											'ISO-8601 timestamp for when the ad was first shown in this region, when available.',
									},
									lastShown: {
										type: 'string',
										nullable: true,
										description:
											'ISO-8601 timestamp for when the ad was last shown in this region, when available.',
									},
									impressions: {
										type: 'object',
										nullable: true,
										properties: {
											min: { type: 'integer', nullable: true },
											max: { type: 'integer', nullable: true },
										},
									},
									platformImpressions: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												platform: { type: 'string', nullable: true },
												impressions: {
													type: 'object',
													nullable: true,
													properties: {
														min: { type: 'integer', nullable: true },
														max: { type: 'integer', nullable: true },
													},
												},
											},
										},
									},
								},
							},
						},
						targeting: {
							type: 'object',
							nullable: true,
							properties: {
								age: {
									type: 'object',
									properties: {
										included: {
											type: 'array',
											description:
												'Age ranges, such as `25-34`, the advertiser targeted. Empty when none.',
											items: { type: 'string' },
										},
										excluded: {
											type: 'array',
											description:
												'Age ranges, such as `25-34`, the advertiser excluded. Empty when none.',
											items: { type: 'string' },
										},
									},
								},
								gender: {
									type: 'object',
									properties: {
										included: { type: 'array', items: { type: 'string' } },
										excluded: { type: 'array', items: { type: 'string' } },
									},
								},
								location: {
									type: 'object',
									properties: {
										included: {
											type: 'array',
											items: { $ref: 'google.Included' },
										},
										excluded: {
											type: 'array',
											items: { $ref: 'google.Included' },
										},
									},
								},
							},
						},
						variations: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									destinationUrl: { type: 'string', nullable: true },
									headline: {
										type: 'string',
										nullable: true,
										description:
											'Ad headline when available. Text may be OCR-extracted and imperfect.',
									},
									description: {
										type: 'string',
										nullable: true,
										description:
											'Ad description when available. Text may be OCR-extracted and imperfect.',
									},
									allText: {
										type: 'string',
										nullable: true,
										description:
											'Combined visible text when available. Text may be OCR-extracted and imperfect.',
									},
									imageUrl: {
										type: 'string',
										nullable: true,
										description:
											'Creative image URL when available. Falls back to the first entry in `images` when no dedicated image URL is reported.',
									},
									images: {
										type: 'array',
										description:
											'All image URLs reported for this variation, such as Shopping product images. Empty when none are reported.',
										items: { type: 'string' },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'google.listCompanyAds': () => ({
		vendorId: 'google.company.ads.list',
		method: 'GET',
		path: '/v1/google/ad-library/companies/ads',
		fields: [
			['domain', 'query', 'domain'],
			['advertiserId', 'query', 'advertiserId'],
			['topic', 'query', 'topic'],
			['region', 'query', 'region'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['platform', 'query', 'platform'],
			['format', 'query', 'format'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				domain: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Company domain when you do not have an advertiser id.',
				},
				advertiserId: {
					anyOf: [
						{ type: 'string', minLength: 1, maxLength: 4096 },
						{ type: 'integer' },
					],
					description:
						'Google Ad Transparency advertiser id when you have it instead of a domain.',
				},
				topic: {
					type: 'string',
					enum: ['all', 'political'],
					description:
						'Optional topic filter. When `political`, `region` is required.',
				},
				region: {
					type: 'string',
					description: 'Optional region filter as a two-letter country code.',
				},
				startDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional start date filter in YYYY-MM-DD format.',
				},
				endDate: {
					type: 'string',
					pattern: '^\\d{4}-\\d{2}-\\d{2}$',
					description: 'Optional end date filter in YYYY-MM-DD format.',
				},
				platform: {
					type: 'string',
					enum: [
						'google_maps',
						'google_play',
						'google_search',
						'google_shopping',
						'youtube',
					],
					description: 'Optional Google surface filter.',
				},
				format: {
					type: 'string',
					enum: ['text', 'image', 'video'],
					description: 'Optional creative format filter.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the company or advertiser resolved for this request.',
				},
				ads: {
					type: 'array',
					description:
						'Ads returned for the requested company or advertiser. This array may be empty when the lookup resolves but no ads match the filters.',
					items: {
						type: 'object',
						properties: {
							advertiserId: { type: 'string' },
							creativeId: { type: 'string' },
							format: { type: 'string', nullable: true },
							adUrl: {
								type: 'string',
								nullable: true,
								description:
									'Public Google Ad Transparency URL for this creative when available.',
							},
							advertiserName: { type: 'string', nullable: true },
							domain: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
							firstShown: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the ad was first shown, when available.',
							},
							lastShown: {
								type: 'string',
								nullable: true,
								description:
									'ISO-8601 timestamp for when the ad was last shown, when available.',
							},
							overallImpressions: {
								type: 'object',
								nullable: true,
								description:
									'Overall impression range when available; null when neither bound is reported.',
								properties: {
									min: { type: 'integer', nullable: true },
									max: { type: 'integer', nullable: true },
								},
							},
							creativeRegions: {
								type: 'array',
								description:
									'Regions where the creative ran, one entry per region. `regionCode` is an upper-case two-letter code, or null when no valid code is reported. Empty when not reported.',
								items: {
									type: 'object',
									properties: {
										regionCode: { type: 'string', nullable: true },
										regionName: { type: 'string', nullable: true },
									},
								},
							},
							variations: {
								type: 'array',
								description:
									'Creative variations for this ad: headline, description, landing page and media. Destination URLs reported without a scheme are returned with `https://`. Empty when not reported.',
								items: {
									type: 'object',
									description:
										'A creative variation for a Google company ad. Same fields as a Google Ad Library ad variation, plus `visibleUrl` and `youtubeUrl`.',
									properties: {
										destinationUrl: { type: 'string', nullable: true },
										headline: {
											type: 'string',
											nullable: true,
											description:
												'Ad headline when available. Text may be OCR-extracted and imperfect.',
										},
										description: {
											type: 'string',
											nullable: true,
											description:
												'Ad description when available. Text may be OCR-extracted and imperfect.',
										},
										allText: {
											type: 'string',
											nullable: true,
											description:
												'Combined visible text when available. Text may be OCR-extracted and imperfect.',
										},
										imageUrl: {
											type: 'string',
											nullable: true,
											description:
												'Creative image URL when available. Falls back to the first entry in `images` when no dedicated image URL is reported.',
										},
										images: {
											type: 'array',
											description:
												'All image URLs reported for this variation, such as Shopping product images. Empty when none are reported.',
											items: { type: 'string' },
										},
										visibleUrl: {
											type: 'string',
											nullable: true,
											description:
												'Display URL shown on the ad (often a bare domain) when available.',
										},
										youtubeUrl: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				adsEstimate: {
					type: 'integer',
					nullable: true,
					description:
						'Estimated total number of matching ads when reported; otherwise null.',
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass as `cursor` in the next request when `hasMore` is true; otherwise null.',
						},
						hasMore: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'google.searchAdLibraryAdvertisers': () => ({
		vendorId: 'google.adLibrary.advertisers.search',
		method: 'GET',
		path: '/v1/google/ad-library/advertisers/search',
		fields: [
			['query', 'query', 'query'],
			['region', 'query', 'region'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Search query text for Google Ad Transparency advertisers.',
				},
				region: {
					type: 'string',
					description: 'Two-letter country code to search in. Default: `US`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				advertisers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							advertiserId: {
								type: 'string',
								description:
									'Google Ad Transparency advertiser id for use with other Ad Library endpoints.',
							},
							region: { type: 'string', nullable: true },
							adsEstimate: {
								type: 'integer',
								nullable: true,
								description:
									'Estimated number of ads for this advertiser when reported; otherwise null.',
							},
						},
					},
				},
				websites: {
					type: 'array',
					items: { type: 'object', properties: { domain: { type: 'string' } } },
				},
				totalAdvertisers: { type: 'integer' },
			},
		},
	}),
};
export const googleDefinitions: Record<string, () => unknown> = {
	'google.Included': () => ({
		type: 'object',
		properties: {
			criterionId: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			fullName: {
				type: 'string',
				nullable: true,
				description:
					'Full location name, including parent regions, when available.',
			},
			countryCodes: {
				type: 'array',
				description:
					'Two-letter country codes this location covers. Empty when none are reported.',
				items: { type: 'string' },
			},
		},
	}),
};
