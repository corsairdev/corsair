// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const g2Operations: Record<string, () => unknown> = {
	'g2.getCategory': () => ({
		vendorId: 'g2.category.get',
		method: 'GET',
		path: '/v1/g2/categories/{slug}',
		fields: [
			['slug', 'path', 'slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The category's G2 slug, e.g. `crm` (`slug` in G2 lists), or its G2 page URL such as `https://www.g2.com/categories/crm`.",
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
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when G2 has no category with this slug; a category with no products is `found` with an empty list.',
				},
				slug: { type: 'string' },
				kind: {
					type: 'string',
					enum: ['products', 'parent'],
					description:
						'`products` when the category ranks products; `parent` when it groups sub-categories instead (e.g. `agentic-ai`): `products` is then empty and `subcategories` lists them, each one a slug to ask for. `products` when not found.',
				},
				category: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						parent: { $ref: 'g2.Parent', nullable: true },
						updatedAt: { type: 'string', nullable: true },
					},
				},
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Products listed in the category, across every page; null for a parent category or when G2 does not show the count.',
				},
				products: {
					type: 'array',
					description:
						"Products on this page, in G2's ranking; empty for a parent category.",
					items: {
						type: 'object',
						properties: {
							slug: {
								type: 'string',
								description:
									'Product slug, e.g. `slack`: pass it as `slug` to the product and review endpoints.',
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string' },
							logoUrl: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							position: { type: 'integer' },
							priceRange: {
								type: 'object',
								nullable: true,
								description:
									"The range of the product's listed plans; null when none are listed.",
								properties: {
									low: { type: 'number', nullable: true },
									high: { type: 'number', nullable: true },
									currency: { type: 'string', nullable: true },
								},
							},
							prosAndCons: {
								type: 'object',
								nullable: true,
								properties: {
									pros: { type: 'array', items: { type: 'string' } },
									cons: { type: 'array', items: { type: 'string' } },
								},
							},
						},
					},
				},
				subcategories: {
					type: 'array',
					description:
						"For a parent category, the categories it groups, in G2's order; empty for a category of products.",
					items: { $ref: 'g2.Parent' },
				},
				page: { $ref: 'g2.Page' },
			},
		},
	}),
	'g2.getProduct': () => ({
		vendorId: 'g2.product.get',
		method: 'GET',
		path: '/v1/g2/products/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The product's G2 slug, e.g. `slack` (`slug` in G2 lists), or its G2 page URL such as `https://www.g2.com/products/slack`.",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				slug: { type: 'string' },
				product: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						id: { type: 'integer', nullable: true },
						name: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						seller: {
							type: 'object',
							nullable: true,
							properties: {
								slug: {
									type: 'string',
									description:
										'Seller slug, e.g. `atlassian`: pass it as `slug` to the seller endpoints.',
								},
								name: { type: 'string', nullable: true },
								url: { type: 'string' },
							},
						},
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						starDistribution: {
							type: 'object',
							nullable: true,
							properties: {
								five: { type: 'number', nullable: true },
								four: { type: 'number', nullable: true },
								three: { type: 'number', nullable: true },
								two: { type: 'number', nullable: true },
								one: { type: 'number', nullable: true },
							},
						},
						primaryCategory: { $ref: 'g2.Parent', nullable: true },
						categories: { type: 'array', items: { type: 'string' } },
						languages: { type: 'array', items: { type: 'string' } },
						pricing: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									price: { type: 'number', nullable: true },
									currency: { type: 'string', nullable: true },
									period: {
										type: 'string',
										nullable: true,
										description:
											'What the price covers, as G2 shows it, e.g. `Per User Per Month`.',
									},
								},
							},
						},
						features: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									features: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						prosAndCons: {
							type: 'object',
							nullable: true,
							description:
								"G2's summary of what reviewers like and dislike, as the page's structured data carries it: G2 sometimes gives a theme in another language there. The reviews endpoint's `prosAndCons` lists them in English with counts.",
							properties: {
								pros: { type: 'array', items: { type: 'string' } },
								cons: { type: 'array', items: { type: 'string' } },
							},
						},
						faqs: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									question: { type: 'string' },
									answer: { type: 'string' },
								},
							},
						},
						integrationCount: { type: 'integer', nullable: true },
						comparisons: { type: 'array', items: { $ref: 'g2.Comparison' } },
					},
				},
			},
		},
	}),
	'g2.getSeller': () => ({
		vendorId: 'g2.seller.get',
		method: 'GET',
		path: '/v1/g2/sellers/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The seller's G2 slug, e.g. `atlassian` (`slug` in G2 lists), or its G2 page URL such as `https://www.g2.com/sellers/atlassian`.",
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				slug: { type: 'string' },
				seller: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						name: { type: 'string' },
						url: { type: 'string' },
						logoUrl: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						headquarters: { type: 'string', nullable: true },
						phone: { type: 'string', nullable: true },
						yearFounded: { type: 'integer', nullable: true },
						ownership: { type: 'string', nullable: true },
						socialUrls: { type: 'array', items: { type: 'string' } },
						rating: { type: 'number', nullable: true },
						reviewCount: { type: 'integer', nullable: true },
						productCount: { type: 'integer', nullable: true },
						categoryCount: { type: 'integer', nullable: true },
						featuredProducts: {
							type: 'array',
							description:
								"The products on the first page of the seller's G2 profile; the seller products endpoint lists them all.",
							items: { $ref: 'g2.Comparison' },
						},
					},
				},
			},
		},
	}),
	'g2.listCategories': () => ({
		vendorId: 'g2.categories.list',
		method: 'GET',
		path: '/v1/g2/categories',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				totalResults: { type: 'integer' },
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: {
								type: 'string',
								description:
									'Category slug, e.g. `crm`: pass it as `slug` to the category endpoint.',
							},
							name: { type: 'string' },
							url: { type: 'string' },
							parentName: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'g2.listProductReviews': () => ({
		vendorId: 'g2.product.reviews.list',
		method: 'GET',
		path: '/v1/g2/products/{slug}/reviews',
		fields: [
			['slug', 'path', 'slug'],
			['sort', 'query', 'sort'],
			['stars', 'query', 'stars'],
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The product's G2 slug, e.g. `slack` (`slug` in G2 lists), or its G2 page URL such as `https://www.g2.com/products/slack`.",
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'recency'],
					description:
						'`relevance` (default): the order G2 shows first. `recency`: newest first.',
				},
				stars: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description:
						'Only reviews with this many stars, 1 to 5. Omit for every rating.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Only reviews that mention this text, e.g. `pricing`.',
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
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when G2 has no product with this slug; a product with no reviews (or none that match) is `found` with an empty list.',
				},
				slug: { type: 'string' },
				productName: { type: 'string', nullable: true },
				rating: { type: 'number', nullable: true },
				reviewCount: { type: 'integer', nullable: true },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Reviews that match the parameters, across every page. Only the first 100 of them can be listed: see `page.truncated`.',
				},
				prosAndCons: {
					type: 'object',
					nullable: true,
					description:
						"The themes G2 draws from all the product's reviews, with how many mention each; null when G2 shows none.",
					properties: {
						pros: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									mentions: { type: 'integer', nullable: true },
								},
							},
						},
						cons: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									mentions: { type: 'integer', nullable: true },
								},
							},
						},
					},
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
							answers: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										question: {
											type: 'string',
											description:
												'The question G2 asked, e.g. `What do you like best about Slack?`.',
										},
										answer: { type: 'string' },
									},
								},
							},
							rating: { type: 'number', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									name: {
										type: 'string',
										nullable: true,
										description:
											"Reviewer's name as G2 shows it, e.g. `Mark C.`, or `Verified User in Computer Software`.",
									},
									title: { type: 'string', nullable: true },
									companySize: {
										type: 'string',
										nullable: true,
										description:
											"Size of the reviewer's company, e.g. `Mid-Market (51-1000 emp.)`.",
									},
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							labels: {
								type: 'array',
								description:
									"G2's labels on the review, e.g. `Validated Reviewer`, `Current User`, `Incentivized`.",
								items: { type: 'string' },
							},
							source: {
								type: 'string',
								nullable: true,
								description:
									'How G2 collected it, e.g. `G2 invite on behalf of seller` or `Organic`.',
							},
							isIncentivized: { type: 'boolean' },
						},
					},
				},
				page: { $ref: 'g2.Page' },
			},
		},
	}),
	'g2.listProducts': () => ({
		vendorId: 'g2.products.list',
		method: 'GET',
		path: '/v1/g2/products',
		fields: [
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description: 'Products per page, 1-5000. Default: 1000.',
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
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: {
								type: 'string',
								description:
									'Product slug, e.g. `slack`: pass it as `slug` to the product and review endpoints.',
							},
							url: { type: 'string' },
							type: {
								type: 'string',
								enum: ['software', 'hardware', 'service', 'suite'],
							},
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'g2.Page' },
			},
		},
	}),
	'g2.listSellerProducts': () => ({
		vendorId: 'g2.seller.products.list',
		method: 'GET',
		path: '/v1/g2/sellers/{slug}/products',
		fields: [
			['slug', 'path', 'slug'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					minLength: 1,
					maxLength: 500,
					description:
						"The seller's G2 slug, e.g. `atlassian` (`slug` in G2 lists), or its G2 page URL such as `https://www.g2.com/sellers/atlassian`.",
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
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when G2 has no seller with this slug; a seller with no products is `found` with an empty list.',
				},
				slug: { type: 'string' },
				sellerName: { type: 'string', nullable: true },
				totalResults: {
					type: 'integer',
					nullable: true,
					description:
						'Product and service profiles the seller has, across every page.',
				},
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							slug: {
								type: 'string',
								description:
									'Product slug, e.g. `slack`: pass it as `slug` to the product and review endpoints.',
							},
							name: { type: 'string', nullable: true },
							url: { type: 'string' },
							logoUrl: { type: 'string', nullable: true },
							rating: { type: 'number', nullable: true },
							reviewCount: { type: 'integer', nullable: true },
							description: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'g2.Page' },
			},
		},
	}),
};
export const g2Definitions: Record<string, () => unknown> = {
	'g2.Comparison': () => ({
		type: 'object',
		properties: {
			slug: {
				type: 'string',
				description:
					'Product slug, e.g. `slack`: pass it as `slug` to the product and review endpoints.',
			},
			name: { type: 'string', nullable: true },
			url: { type: 'string' },
			logoUrl: { type: 'string', nullable: true },
			rating: { type: 'number', nullable: true },
			reviewCount: { type: 'integer', nullable: true },
		},
	}),
	'g2.Page': () => ({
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
	'g2.Parent': () => ({
		type: 'object',
		properties: {
			slug: {
				type: 'string',
				description:
					'Category slug, e.g. `crm`: pass it as `slug` to the category endpoint.',
			},
			name: { type: 'string', nullable: true },
			url: { type: 'string' },
		},
	}),
};
