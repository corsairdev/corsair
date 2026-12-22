// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const shopifyOperations: Record<string, () => unknown> = {
	'shopify.getArticle': () => ({
		vendorId: 'shopify.article.get',
		method: 'GET',
		path: '/v1/shopify/blogs/{blogHandle}/articles/{handle}',
		fields: [
			['blogHandle', 'path', 'blogHandle'],
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['commentLimit', 'query', 'commentLimit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				blogHandle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description:
						'The blog handle, as it appears in its URL, e.g. `news`.',
				},
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The article handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				commentLimit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Comments per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['blogHandle', 'handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				blogHandle: { type: 'string' },
				handle: { type: 'string' },
				article: { $ref: 'shopify.Article', nullable: true },
				commentsPage: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.getCollection': () => ({
		vendorId: 'shopify.collection.get',
		method: 'GET',
		path: '/v1/shopify/collections/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The collection handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				collection: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						gid: {
							type: 'string',
							nullable: true,
							description:
								"The store's global collection id; null when the store does not publish it for this row.",
						},
						handle: { type: 'string' },
						title: { type: 'string' },
						url: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionHtml: { type: 'string', nullable: true },
						seo: {
							type: 'object',
							properties: {
								title: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
							},
						},
						image: { $ref: 'shopify.Image', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						productsCount: { type: 'integer', nullable: true },
						filters: { type: 'array', items: { $ref: 'shopify.Filter' } },
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.getPage': () => ({
		vendorId: 'shopify.page.get',
		method: 'GET',
		path: '/v1/shopify/pages/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The page handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				page: { $ref: 'shopify.Page', nullable: true },
			},
		},
	}),
	'shopify.getProduct': () => ({
		vendorId: 'shopify.product.get',
		method: 'GET',
		path: '/v1/shopify/products/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						gid: {
							type: 'string',
							nullable: true,
							description:
								"The store's global product id; null when the store does not publish it for this row.",
						},
						handle: { type: 'string' },
						url: { type: 'string', nullable: true },
						title: { type: 'string' },
						vendor: { type: 'string', nullable: true },
						productType: { type: 'string', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						availableForSale: { type: 'boolean', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						priceRange: { $ref: 'shopify.PriceRange', nullable: true },
						compareAtPriceRange: { $ref: 'shopify.PriceRange', nullable: true },
						featuredImage: { $ref: 'shopify.Image', nullable: true },
						description: { type: 'string', nullable: true },
						descriptionHtml: { type: 'string', nullable: true },
						isGiftCard: { type: 'boolean', nullable: true },
						createdAt: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						hasOnlyDefaultVariant: {
							type: 'boolean',
							description:
								'True when the product has one variant titled `Default Title`.',
						},
						category: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
						seo: {
							type: 'object',
							properties: {
								title: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
							},
						},
						options: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
									values: { type: 'array', items: { type: 'string' } },
									swatches: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												value: { type: 'string' },
												color: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
						variants: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									title: { type: 'string', nullable: true },
									sku: { type: 'string', nullable: true },
									barcode: { type: 'string', nullable: true },
									createdAt: { type: 'string', nullable: true },
									updatedAt: { type: 'string', nullable: true },
									available: { type: 'boolean', nullable: true },
									currentlyNotInStock: { type: 'boolean', nullable: true },
									price: {
										type: 'object',
										properties: {
											amount: { type: 'number', nullable: true },
											currency: { type: 'string', nullable: true },
										},
									},
									compareAtPrice: {
										type: 'object',
										nullable: true,
										properties: {
											amount: { type: 'number', nullable: true },
											currency: { type: 'string', nullable: true },
										},
									},
									options: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												value: { type: 'string' },
											},
										},
									},
									weight: {
										type: 'object',
										properties: {
											value: { type: 'number', nullable: true },
											unit: { type: 'string', nullable: true },
										},
									},
									requiresShipping: { type: 'boolean', nullable: true },
									taxable: { type: 'boolean', nullable: true },
									inventoryQuantity: {
										type: 'integer',
										nullable: true,
										description:
											'Exact stock count where the store exposes it; null when it does not.',
									},
									inventoryPolicy: { type: 'string', nullable: true },
									inventoryManagement: { type: 'string', nullable: true },
									image: { $ref: 'shopify.Image', nullable: true },
									quantityRule: {
										type: 'object',
										nullable: true,
										properties: {
											min: { type: 'integer', nullable: true },
											max: { type: 'integer', nullable: true },
											increment: { type: 'integer', nullable: true },
										},
									},
									taxCode: { type: 'string', nullable: true },
									unitPrice: {
										type: 'object',
										nullable: true,
										properties: {
											amount: { type: 'number', nullable: true },
											currency: { type: 'string', nullable: true },
										},
									},
									unitPriceMeasurement: {
										type: 'object',
										nullable: true,
										properties: {
											measuredType: { type: 'string', nullable: true },
											quantityUnit: { type: 'string', nullable: true },
											quantityValue: { type: 'number', nullable: true },
											referenceUnit: { type: 'string', nullable: true },
											referenceValue: { type: 'number', nullable: true },
										},
									},
									sellingPlanAllocations: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												sellingPlan: {
													type: 'object',
													properties: {
														id: { type: 'string' },
														name: { type: 'string', nullable: true },
													},
												},
											},
										},
									},
								},
							},
						},
						images: { type: 'array', items: { $ref: 'shopify.Image' } },
						media: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									type: { type: 'string', nullable: true },
									alt: { type: 'string', nullable: true },
									previewUrl: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
									position: { type: 'integer', nullable: true },
									sources: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												mimeType: { type: 'string', nullable: true },
											},
										},
									},
									embedUrl: { type: 'string', nullable: true },
									host: { type: 'string', nullable: true },
								},
							},
						},
						collections: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									handle: { type: 'string' },
									title: { type: 'string', nullable: true },
								},
							},
						},
						sellingPlanGroups: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: {
										type: 'string',
										nullable: true,
										description:
											'Selling plan group id; null when the group has no id of its own.',
									},
									name: { type: 'string', nullable: true },
									options: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												position: { type: 'integer', nullable: true },
												values: { type: 'array', items: { type: 'string' } },
											},
										},
									},
									plans: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'string' },
												name: { type: 'string', nullable: true },
												description: { type: 'string', nullable: true },
												recurringDeliveries: {
													type: 'boolean',
													nullable: true,
												},
												options: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															name: { type: 'string' },
															position: { type: 'integer', nullable: true },
															value: { type: 'string' },
														},
													},
												},
											},
										},
									},
								},
							},
						},
						requiresSellingPlan: { type: 'boolean', nullable: true },
						templateSuffix: {
							type: 'string',
							nullable: true,
							description:
								'The theme template the merchant assigned; null when not published.',
						},
					},
				},
				variantsTruncated: { type: 'boolean' },
				imagesTruncated: { type: 'boolean' },
				mediaTruncated: { type: 'boolean' },
				stockAvailable: {
					type: 'boolean',
					description:
						'True when the store exposes stock levels in this answer, so `inventoryQuantity` and `inventoryPolicy` are populated where it does. False means those fields are null for this answer, not that stock is zero.',
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.getProductMetafields': () => ({
		vendorId: 'shopify.product.metafields.get',
		method: 'GET',
		path: '/v1/shopify/products/{handle}/metafields',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['keys', 'query', 'keys', 'comma'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				keys: {
					type: 'array',
					minItems: 1,
					maxItems: 25,
					description:
						'Metafield keys as `namespace.key`, comma-separated, up to 25. Defaults are `reviews.rating`, `reviews.rating_count`, `shopify.color-pattern`, `global.title_tag`, `global.description_tag` and `custom.color`.',
					items: {
						type: 'string',
						pattern: '^[A-Za-z0-9_-]{1,64}\\.[A-Za-z0-9_-]{1,64}$',
					},
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				metafieldsAvailable: {
					type: 'boolean',
					description:
						'False when the store did not make metafields available for this request, so they are empty for that reason.',
				},
				metafields: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							namespace: { type: 'string' },
							key: { type: 'string' },
							type: { type: 'string' },
							value: { type: 'string' },
						},
					},
				},
			},
		},
	}),
	'shopify.getProductReviewSummary': () => ({
		vendorId: 'shopify.product.reviews.summary.get',
		method: 'GET',
		path: '/v1/shopify/products/{handle}/reviews/summary',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				reviewsAvailable: {
					type: 'boolean',
					description:
						'False when the store publishes reviews in a form this endpoint does not support.',
				},
				summary: {
					type: 'object',
					nullable: true,
					properties: {
						rating: { type: 'number', nullable: true },
						ratingCount: { type: 'integer', nullable: true },
						distribution: {
							type: 'object',
							properties: {
								one: { type: 'integer', nullable: true },
								two: { type: 'integer', nullable: true },
								three: { type: 'integer', nullable: true },
								four: { type: 'integer', nullable: true },
								five: { type: 'integer', nullable: true },
							},
						},
						recommendedCount: { type: 'integer', nullable: true },
						mediaCount: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.getProductsBatch': () => ({
		vendorId: 'shopify.products.batch.get',
		method: 'GET',
		path: '/v1/shopify/products/batch',
		fields: [
			['store', 'query', 'store'],
			['handles', 'query', 'handles', 'comma'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				handles: {
					type: 'array',
					minItems: 1,
					maxItems: 25,
					description:
						'Product handles, comma-separated, 1 to 25. Duplicates are dropped and order is kept.',
					items: {
						type: 'string',
						minLength: 1,
						maxLength: 255,
						pattern: '^[^\\s/?#]+$',
						description: 'The product handle, as it appears in its URL.',
					},
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['handles', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							handle: { type: 'string' },
							lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
							product: { $ref: 'shopify.Product', nullable: true },
						},
					},
				},
				summary: {
					type: 'object',
					properties: {
						requested: { type: 'integer' },
						found: { type: 'integer' },
						notFound: { type: 'integer' },
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.getStore': () => ({
		vendorId: 'shopify.store.get',
		method: 'GET',
		path: '/v1/shopify/store',
		fields: [
			['store', 'query', 'store'],
			['country', 'query', 'country'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						gid: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						domain: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						myshopifyDomain: { type: 'string', nullable: true },
						currency: { type: 'string', nullable: true },
						moneyFormat: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						address: {
							type: 'object',
							properties: {
								city: { type: 'string', nullable: true },
								province: { type: 'string', nullable: true },
								country: { type: 'string', nullable: true },
							},
						},
						counts: {
							type: 'object',
							properties: {
								products: { type: 'integer', nullable: true },
								collections: { type: 'integer', nullable: true },
							},
						},
						shipsToCountries: {
							type: 'array',
							description:
								'Countries the store ships to; `*` means the rest of the world.',
							items: { type: 'string' },
						},
						payment: {
							type: 'object',
							properties: {
								cardBrands: { type: 'array', items: { type: 'string' } },
								digitalWallets: { type: 'array', items: { type: 'string' } },
								presentmentCurrencies: {
									type: 'array',
									items: { type: 'string' },
								},
								shopPayInstallments: { type: 'boolean', nullable: true },
							},
						},
						brand: {
							type: 'object',
							properties: {
								logoUrl: { type: 'string', nullable: true },
								slogan: { type: 'string', nullable: true },
								shortDescription: { type: 'string', nullable: true },
							},
						},
						market: {
							type: 'object',
							properties: {
								country: { type: 'string', nullable: true },
								countryName: { type: 'string', nullable: true },
								language: { type: 'string', nullable: true },
								languageName: { type: 'string', nullable: true },
							},
						},
						markets: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									code: { type: 'string' },
									name: { type: 'string' },
								},
							},
						},
						languages: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									code: { type: 'string' },
									endonym: { type: 'string' },
								},
							},
						},
						policies: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: {
										type: 'string',
										enum: [
											'privacy',
											'refund',
											'shipping',
											'terms_of_service',
											'terms_of_sale',
											'subscription',
											'contact',
											'legal_notice',
										],
									},
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						agentCommerce: {
							type: 'object',
							nullable: true,
							description:
								"The store's agent-commerce manifest summary; null when it publishes none.",
							properties: {
								version: { type: 'string' },
								supportedVersions: { type: 'array', items: { type: 'string' } },
								capabilities: { type: 'array', items: { type: 'string' } },
								transports: { type: 'array', items: { type: 'string' } },
							},
						},
					},
				},
			},
		},
	}),
	'shopify.getStoreMenu': () => ({
		vendorId: 'shopify.store.menu.get',
		method: 'GET',
		path: '/v1/shopify/store/menus/{handle}',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description:
						'The menu handle, as it appears in its URL, e.g. `main-menu`.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				menu: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						title: { type: 'string', nullable: true },
						itemsCount: { type: 'integer', nullable: true },
						truncated: {
							type: 'boolean',
							description:
								"True when nesting deeper than the API's three levels was cut.",
						},
						items: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									title: { type: 'string' },
									type: { type: 'string' },
									url: { type: 'string', nullable: true },
									resourceId: { type: 'string', nullable: true },
									tags: { type: 'array', items: { type: 'string' } },
									items: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'string', nullable: true },
												title: { type: 'string' },
												type: { type: 'string' },
												url: { type: 'string', nullable: true },
												resourceId: { type: 'string', nullable: true },
												tags: { type: 'array', items: { type: 'string' } },
												items: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															id: { type: 'string', nullable: true },
															title: { type: 'string' },
															type: { type: 'string' },
															url: { type: 'string', nullable: true },
															resourceId: { type: 'string', nullable: true },
															tags: {
																type: 'array',
																items: { type: 'string' },
															},
															items: {
																type: 'array',
																items: {
																	type: 'object',
																	properties: {
																		id: { type: 'string', nullable: true },
																		title: { type: 'string' },
																		type: { type: 'string' },
																		url: { type: 'string', nullable: true },
																		resourceId: {
																			type: 'string',
																			nullable: true,
																		},
																		tags: {
																			type: 'array',
																			items: { type: 'string' },
																		},
																	},
																},
															},
														},
													},
												},
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'shopify.getStorePolicies': () => ({
		vendorId: 'shopify.store.policies.get',
		method: 'GET',
		path: '/v1/shopify/store/policies',
		fields: [
			['store', 'query', 'store'],
			['policy', 'query', 'policy'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				policy: {
					type: 'string',
					enum: [
						'privacy',
						'refund',
						'shipping',
						'terms_of_service',
						'terms_of_sale',
						'subscription',
						'contact',
						'legal_notice',
					],
					description:
						'One policy kind, or omit for all of them: `privacy`, `refund`, `shipping`, `terms_of_service`, `terms_of_sale`, `subscription`, `contact` or `legal_notice`.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				policies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: {
								type: 'string',
								enum: [
									'privacy',
									'refund',
									'shipping',
									'terms_of_service',
									'terms_of_sale',
									'subscription',
									'contact',
									'legal_notice',
								],
							},
							title: { type: 'string', nullable: true },
							handle: { type: 'string', nullable: true },
							id: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							body: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'shopify.listArticles': () => ({
		vendorId: 'shopify.articles.list',
		method: 'GET',
		path: '/v1/shopify/blogs/{blogHandle}/articles',
		fields: [
			['blogHandle', 'path', 'blogHandle'],
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				blogHandle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description:
						'The blog handle, as it appears in its URL, e.g. `news`.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Articles per page, 1 to 250. Default: 10.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['blogHandle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				blogHandle: { type: 'string' },
				blog: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						handle: { type: 'string' },
						title: { type: 'string', nullable: true },
					},
				},
				articles: { type: 'array', items: { $ref: 'shopify.Article' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listBlogs': () => ({
		vendorId: 'shopify.blogs.list',
		method: 'GET',
		path: '/v1/shopify/blogs',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Blogs per page, 1 to 250. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				blogs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							gid: { type: 'string', nullable: true },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							seo: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
								},
							},
							authors: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										bio: { type: 'string', nullable: true },
									},
								},
							},
							articles: { type: 'array', items: { $ref: 'shopify.Article' } },
							articlesHasMore: { type: 'boolean' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listCollectionProducts': () => ({
		vendorId: 'shopify.collection.products.list',
		method: 'GET',
		path: '/v1/shopify/collections/{handle}/products',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['sort', 'query', 'sort'],
			['reverse', 'query', 'reverse'],
			['available', 'query', 'available'],
			['priceMin', 'query', 'priceMin'],
			['priceMax', 'query', 'priceMax'],
			['productType', 'query', 'productType'],
			['vendor', 'query', 'vendor'],
			['tag', 'query', 'tag'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The collection handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				sort: {
					type: 'string',
					enum: [
						'collection_default',
						'best_selling',
						'created',
						'price',
						'title',
					],
					description:
						'`collection_default`, `best_selling`, `created`, `price` or `title`. A collection cannot be ordered by vendor or product type on Shopify; filter on them instead.',
				},
				reverse: { type: 'boolean', description: 'Reverse the sort order.' },
				available: {
					type: 'boolean',
					description: 'Only products with an available variant.',
				},
				priceMin: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000,
					description: 'Lowest price to include.',
				},
				priceMax: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000,
					description: 'Highest price to include.',
				},
				productType: {
					type: 'string',
					maxLength: 255,
					description: 'Product type.',
				},
				vendor: {
					type: 'string',
					maxLength: 255,
					description: 'The product vendor to filter by.',
				},
				tag: {
					type: 'string',
					maxLength: 255,
					description: 'The product tag to filter by.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Rows per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				collection: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						handle: { type: 'string' },
						title: { type: 'string', nullable: true },
					},
				},
				products: { type: 'array', items: { $ref: 'shopify.Product' } },
				filters: { type: 'array', items: { $ref: 'shopify.Filter' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.listCollections': () => ({
		vendorId: 'shopify.collections.list',
		method: 'GET',
		path: '/v1/shopify/collections',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Rows per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				collections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							gid: {
								type: 'string',
								nullable: true,
								description:
									"The store's global collection id; null when the store does not publish it for this row.",
							},
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							descriptionHtml: { type: 'string', nullable: true },
							seo: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
								},
							},
							image: { $ref: 'shopify.Image', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							productsCount: { type: 'integer', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listPages': () => ({
		vendorId: 'shopify.pages.list',
		method: 'GET',
		path: '/v1/shopify/pages',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Rows per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				pages: { type: 'array', items: { $ref: 'shopify.Page' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listProductAvailability': () => ({
		vendorId: 'shopify.product.availability.list',
		method: 'GET',
		path: '/v1/shopify/products/{handle}/availability',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Variants per page, 1 to 250. Default: 10.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				variants: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							variantId: { type: 'string', nullable: true },
							variantTitle: { type: 'string', nullable: true },
							locations: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string', nullable: true },
										available: { type: 'boolean', nullable: true },
										pickUpTime: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listProductRecommendations': () => ({
		vendorId: 'shopify.product.recommendations.list',
		method: 'GET',
		path: '/v1/shopify/products/{handle}/recommendations',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['intent', 'query', 'intent'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				intent: {
					type: 'string',
					enum: ['related', 'complementary'],
					description: '`related` (default) or `complementary`.',
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				intent: { type: 'string', enum: ['related', 'complementary'] },
				products: { type: 'array', items: { $ref: 'shopify.Product' } },
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.listProductReviews': () => ({
		vendorId: 'shopify.product.reviews.list',
		method: 'GET',
		path: '/v1/shopify/products/{handle}/reviews',
		fields: [
			['handle', 'path', 'handle'],
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['sort', 'query', 'sort'],
			['rating', 'query', 'rating'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 255,
					pattern: '^[^\\s/?#]+$',
					description: 'The product handle, as it appears in its URL.',
				},
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Reviews per page, 1 to 250. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'rating', 'helpful', 'with_photos'],
					description:
						"`newest` (default), `rating`, `helpful` or `with_photos`. A sort the store's reviews do not support is ignored.",
				},
				rating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description: 'Only reviews with this star rating, 1 to 5.',
				},
			},
			required: ['handle', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				handle: { type: 'string' },
				reviewsAvailable: {
					type: 'boolean',
					description:
						'False when the store publishes reviews in a form this endpoint does not support, so `reviews` is empty because none are available, not because there are no reviews.',
				},
				reviews: { type: 'array', items: { $ref: 'shopify.Review' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listProducts': () => ({
		vendorId: 'shopify.products.list',
		method: 'GET',
		path: '/v1/shopify/products',
		fields: [
			['store', 'query', 'store'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['reverse', 'query', 'reverse'],
			['available', 'query', 'available'],
			['createdAfter', 'query', 'createdAfter'],
			['createdBefore', 'query', 'createdBefore'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				query: {
					type: 'string',
					maxLength: 1024,
					description:
						"The store's own product query, e.g. `product_type:Shoes AND tag:sale`.",
				},
				sort: {
					type: 'string',
					enum: [
						'best_selling',
						'created',
						'updated',
						'price',
						'title',
						'vendor',
						'product_type',
						'relevance',
					],
					description:
						"Order: `best_selling`, `created`, `updated`, `price`, `title`, `vendor`, `product_type` or `relevance`. `relevance` needs the `query` parameter. Default: the store's own order.",
				},
				reverse: { type: 'boolean', description: 'Reverse the sort order.' },
				available: {
					type: 'boolean',
					description: 'Only products with an available variant.',
				},
				createdAfter: {
					type: 'string',
					description:
						'Only products created at or after this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				createdBefore: {
					type: 'string',
					description:
						'Only products created before this time, as an ISO 8601 date or time (such as `2026-01-31`) or epoch seconds. A time with no zone is UTC.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Rows per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				products: { type: 'array', items: { $ref: 'shopify.Product' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
				truncated: {
					type: 'boolean',
					description:
						'True when the list stopped at the 25,000-item list limit. Use `createdBefore` to reach the rest.',
				},
			},
		},
	}),
	'shopify.listStoreLocations': () => ({
		vendorId: 'shopify.store.locations.list',
		method: 'GET',
		path: '/v1/shopify/store/locations',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Locations per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				locations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							address: {
								type: 'object',
								properties: {
									address1: { type: 'string', nullable: true },
									address2: { type: 'string', nullable: true },
									city: { type: 'string', nullable: true },
									province: { type: 'string', nullable: true },
									provinceCode: { type: 'string', nullable: true },
									zip: { type: 'string', nullable: true },
									country: { type: 'string', nullable: true },
									countryCode: { type: 'string', nullable: true },
									latitude: { type: 'number', nullable: true },
									longitude: { type: 'number', nullable: true },
									phone: { type: 'string', nullable: true },
									formatted: { type: 'array', items: { type: 'string' } },
								},
							},
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listStoreRedirects': () => ({
		vendorId: 'shopify.store.redirects.list',
		method: 'GET',
		path: '/v1/shopify/store/redirects',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Redirects per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				redirects: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							path: { type: 'string' },
							target: { type: 'string' },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listStoreReviews': () => ({
		vendorId: 'shopify.store.reviews.list',
		method: 'GET',
		path: '/v1/shopify/store/reviews',
		fields: [
			['store', 'query', 'store'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['sort', 'query', 'sort'],
			['rating', 'query', 'rating'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Reviews per page, 1 to 250. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				sort: {
					type: 'string',
					enum: ['newest', 'rating', 'helpful', 'with_photos'],
					description:
						"`newest` (default), `rating`, `helpful` or `with_photos`. A sort the store's reviews do not support is ignored.",
				},
				rating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description: 'Only reviews with this star rating, 1 to 5.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				reviewsAvailable: {
					type: 'boolean',
					description:
						'False when the store publishes reviews in a form this endpoint does not support.',
				},
				reviews: { type: 'array', items: { $ref: 'shopify.Review' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.listStoreSitemap': () => ({
		vendorId: 'shopify.store.sitemap.list',
		method: 'GET',
		path: '/v1/shopify/store/sitemap',
		fields: [
			['store', 'query', 'store'],
			['type', 'query', 'type'],
			['page', 'query', 'page'],
			['locale', 'query', 'locale'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				type: {
					type: 'string',
					enum: [
						'product',
						'collection',
						'page',
						'blog',
						'article',
						'metaobject_page',
						'agentic_discovery',
					],
					description:
						'The child sitemap to return: `product`, `collection`, `page`, `blog`, `article`, `metaobject_page` or `agentic_discovery`. Omit for the sitemap index.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10000,
					description: 'Child sitemap page, 1 to 10,000. Default: 1.',
				},
				locale: {
					type: 'string',
					maxLength: 64,
					pattern: '^[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$',
					description:
						'The locale path prefix, e.g. `de-ch`. Omit for the root locale.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Entries per page, 1 to 250. Default: 250.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				type: { type: 'string', nullable: true },
				sitemaps: {
					type: 'array',
					description:
						'Child sitemaps when the result is the sitemap index; empty otherwise.',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							type: { type: 'string' },
							page: { type: 'integer' },
							locale: {
								type: 'string',
								description:
									'Path prefix before the sitemap file; empty at the root locale.',
							},
							from: { type: 'string', nullable: true },
							to: { type: 'string', nullable: true },
						},
					},
				},
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							url: { type: 'string' },
							handle: { type: 'string', nullable: true },
							type: { type: 'string' },
							lastModified: { type: 'string', nullable: true },
							image: {
								type: 'object',
								nullable: true,
								properties: {
									url: { type: 'string' },
									title: { type: 'string', nullable: true },
									caption: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				truncated: { type: 'boolean' },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'shopify.search': () => ({
		vendorId: 'shopify.search.list',
		method: 'GET',
		path: '/v1/shopify/search',
		fields: [
			['store', 'query', 'store'],
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['available', 'query', 'available'],
			['priceMin', 'query', 'priceMin'],
			['priceMax', 'query', 'priceMax'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'What to search for in the store.',
				},
				type: {
					type: 'string',
					enum: ['product', 'article', 'page'],
					description:
						'Restrict the search to `product`, `article` or `page`. Default: all three.',
				},
				available: {
					type: 'boolean',
					description: 'Only products with an available variant.',
				},
				priceMin: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000,
					description: 'Lowest product price to include.',
				},
				priceMax: {
					type: 'number',
					minimum: 0,
					maximum: 1000000000,
					description: 'Highest product price to include.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description: 'Rows per page, 1 to 250. Default: 50.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['query', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				query: { type: 'string' },
				type: {
					type: 'array',
					items: { type: 'string', enum: ['product', 'article', 'page'] },
				},
				totalCount: { type: 'integer', nullable: true },
				totalCountCapped: { type: 'boolean' },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							gid: {
								type: 'string',
								nullable: true,
								description:
									"The store's global product id; null when the store does not publish it for this row.",
							},
							handle: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string' },
							vendor: { type: 'string', nullable: true },
							productType: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							availableForSale: { type: 'boolean', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							priceRange: { $ref: 'shopify.PriceRange', nullable: true },
							compareAtPriceRange: {
								$ref: 'shopify.PriceRange',
								nullable: true,
							},
							featuredImage: { $ref: 'shopify.Image', nullable: true },
						},
					},
				},
				articles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							excerpt: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							image: { $ref: 'shopify.Image', nullable: true },
						},
					},
				},
				pages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							bodySummary: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
				filters: { type: 'array', items: { $ref: 'shopify.Filter' } },
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
	'shopify.suggestSearch': () => ({
		vendorId: 'shopify.search.suggest.list',
		method: 'GET',
		path: '/v1/shopify/search/suggest',
		fields: [
			['store', 'query', 'store'],
			['query', 'query', 'query'],
			['limit', 'query', 'limit'],
			['country', 'query', 'country'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				store: {
					type: 'string',
					description:
						"The store's domain, for example `allbirds.com`, `www.allbirds.com` or `weareallbirds.myshopify.com`. A full URL is accepted and reduced to its host. Only public storefront hosts are accepted.",
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'The partial query to suggest completions for.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 10,
					description: 'Rows per page, 1 to 10. Default: 10.',
				},
				country: {
					type: 'string',
					description:
						"ISO 3166-1 alpha-2 country used for prices, currency and language, e.g. `GB`. Default: the store's own market.",
				},
				language: {
					type: 'string',
					description:
						"Two-letter language code, e.g. `EN`. Default: the store's own language.",
				},
			},
			required: ['query', 'store'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'private', 'restricted'],
					description:
						'`found` on success; `not_found` when it does not exist or is not a Shopify store; `private` when the storefront is password-protected; `restricted` when the store is paused or frozen.',
				},
				store: { type: 'string' },
				query: { type: 'string' },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							gid: {
								type: 'string',
								nullable: true,
								description:
									"The store's global product id; null when the store does not publish it for this row.",
							},
							handle: { type: 'string' },
							url: { type: 'string', nullable: true },
							title: { type: 'string' },
							vendor: { type: 'string', nullable: true },
							productType: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							availableForSale: { type: 'boolean', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							priceRange: {
								$ref: 'shopify.PriceRange',
								nullable: true,
								description:
									'Lowest and highest variant price. Suggestions carry no currency code, so currency is null on this route.',
							},
							compareAtPriceRange: {
								$ref: 'shopify.PriceRange',
								nullable: true,
								description:
									'Lowest and highest compare-at price; null when the product is not on sale. Suggestions carry no currency code, so currency is null on this route.',
							},
							featuredImage: { $ref: 'shopify.Image', nullable: true },
							body: { type: 'string', nullable: true },
							variants: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										title: { type: 'string', nullable: true },
										price: {
											type: 'object',
											nullable: true,
											description:
												'Variant price. Suggestions carry no currency code, so currency is null on this route.',
											properties: {
												amount: { type: 'number', nullable: true },
												currency: { type: 'string', nullable: true },
											},
										},
										available: { type: 'boolean', nullable: true },
										url: { type: 'string', nullable: true },
										image: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
				collections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							body: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							image: { $ref: 'shopify.Image', nullable: true },
						},
					},
				},
				pages: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							body: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
						},
					},
				},
				articles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string', nullable: true },
							handle: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string', nullable: true },
							body: { type: 'string', nullable: true },
							summaryHtml: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							image: { $ref: 'shopify.Image', nullable: true },
						},
					},
				},
				queries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							text: { type: 'string' },
							styledText: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
						},
					},
				},
				warnings: {
					type: 'array',
					description:
						'Notes about the answer, e.g. a requested market the store does not price in and the market it used instead.',
					items: { type: 'string' },
				},
			},
		},
	}),
};
export const shopifyDefinitions: Record<string, () => unknown> = {
	'shopify.Article': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			gid: { type: 'string', nullable: true },
			handle: { type: 'string' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			excerpt: { type: 'string', nullable: true },
			content: { type: 'string', nullable: true },
			contentHtml: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			seo: {
				type: 'object',
				properties: {
					title: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
				},
			},
			author: {
				type: 'object',
				properties: {
					name: { type: 'string', nullable: true },
					bio: { type: 'string', nullable: true },
				},
			},
			image: { $ref: 'shopify.Image', nullable: true },
			comments: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						body: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
					},
				},
			},
			commentsHasMore: { type: 'boolean' },
		},
	}),
	'shopify.Filter': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			label: { type: 'string' },
			type: { type: 'string' },
			presentation: { type: 'string', nullable: true },
			values: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string' },
						label: { type: 'string' },
						count: { type: 'integer', nullable: true },
						input: {
							type: 'string',
							nullable: true,
							description:
								'The store\'s own filter input as JSON, e.g. `{"available":true}`.',
						},
						swatch: {
							type: 'object',
							nullable: true,
							properties: { color: { type: 'string', nullable: true } },
						},
					},
				},
			},
		},
	}),
	'shopify.Image': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'Image id; null when the store does not publish it for this row.',
			},
			url: { type: 'string', nullable: true },
			altText: { type: 'string', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			variantIds: { type: 'array', items: { type: 'string' } },
		},
	}),
	'shopify.Page': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			gid: { type: 'string', nullable: true },
			handle: { type: 'string' },
			title: { type: 'string' },
			url: { type: 'string', nullable: true },
			body: { type: 'string', nullable: true },
			bodySummary: { type: 'string', nullable: true },
			seo: {
				type: 'object',
				properties: {
					title: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
				},
			},
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
		},
	}),
	'shopify.PriceRange': () => ({
		type: 'object',
		properties: {
			min: {
				type: 'object',
				properties: {
					amount: { type: 'number', nullable: true },
					currency: { type: 'string', nullable: true },
				},
			},
			max: {
				type: 'object',
				properties: {
					amount: { type: 'number', nullable: true },
					currency: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'shopify.Product': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			gid: {
				type: 'string',
				nullable: true,
				description:
					"The store's global product id; null when the store does not publish it for this row.",
			},
			handle: { type: 'string' },
			url: { type: 'string', nullable: true },
			title: { type: 'string' },
			vendor: { type: 'string', nullable: true },
			productType: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			availableForSale: { type: 'boolean', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			priceRange: { $ref: 'shopify.PriceRange', nullable: true },
			compareAtPriceRange: { $ref: 'shopify.PriceRange', nullable: true },
			featuredImage: { $ref: 'shopify.Image', nullable: true },
		},
	}),
	'shopify.Review': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			productId: { type: 'string', nullable: true },
			productHandle: {
				type: 'string',
				nullable: true,
				description:
					'Product handle the review names, where the store publishes one.',
			},
			rating: { type: 'number', nullable: true },
			title: { type: 'string', nullable: true },
			body: { type: 'string', nullable: true },
			author: {
				type: 'object',
				properties: {
					name: { type: 'string', nullable: true },
					location: { type: 'string', nullable: true },
					country: { type: 'string', nullable: true },
				},
			},
			verified: { type: 'boolean', nullable: true },
			recommended: { type: 'boolean', nullable: true },
			incentivised: { type: 'boolean', nullable: true },
			helpfulCount: { type: 'integer', nullable: true },
			unhelpfulCount: { type: 'integer', nullable: true },
			status: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			variant: { type: 'string', nullable: true },
			sku: { type: 'string', nullable: true },
			reply: { type: 'string', nullable: true },
			media: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string', nullable: true },
						alt: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
			sentiment: { type: 'number', nullable: true },
			customQuestions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						question: { type: 'string' },
						answer: { type: 'string' },
					},
				},
			},
		},
	}),
};
