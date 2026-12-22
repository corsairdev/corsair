// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const gumroadOperations: Record<string, () => unknown> = {
	'gumroad.getCreator': () => ({
		vendorId: 'gumroad.creator.get',
		method: 'GET',
		path: '/v1/gumroad/creator',
		fields: [['creator', 'query', 'creator']],
		input: {
			type: 'object',
			properties: {
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
			},
			required: ['creator'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				creator: {
					type: 'object',
					nullable: true,
					description:
						'The creator when found. A landing-layout creator still answers `found`, with OG data in `landing`.',
					properties: {
						id: { type: 'string', nullable: true },
						username: { type: 'string', nullable: true },
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						isVerified: { type: 'boolean', nullable: true },
						socials: {
							type: 'object',
							properties: {
								twitter: { type: 'string', nullable: true },
								youtubeChannelId: { type: 'string', nullable: true },
							},
						},
						reputation: { $ref: 'gumroad.Reputation', nullable: true },
						tabs: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									sections: { type: 'array', items: { type: 'string' } },
								},
							},
						},
						sections: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									header: { type: 'string', nullable: true },
									type: {
										type: 'string',
										enum: [
											'products',
											'posts',
											'text',
											'subscribe',
											'featuredProduct',
											'unknown',
										],
									},
									rawType: {
										type: 'string',
										nullable: true,
										description:
											"Gumroad's own component name; useful when `type` is `unknown`.",
									},
									total: { type: 'integer', nullable: true },
									products: {
										type: 'array',
										nullable: true,
										items: { $ref: 'gumroad.Product' },
									},
									facets: { $ref: 'gumroad.Facet', nullable: true },
									posts: {
										type: 'array',
										nullable: true,
										items: { $ref: 'gumroad.Post' },
									},
									text: { type: 'string', nullable: true },
									buttonLabel: { type: 'string', nullable: true },
									featuredProduct: {
										$ref: 'gumroad.Product',
										nullable: true,
										description:
											'The full product record a featured-product section carries; null otherwise.',
									},
								},
							},
						},
						layout: {
							type: 'string',
							enum: ['profile', 'landing'],
							description:
								'`profile`: the normal storefront. `landing`: the creator replaced it with a custom layout; only the OG tags and creator id are available.',
						},
						landing: { $ref: 'gumroad.Landing', nullable: true },
					},
				},
			},
		},
	}),
	'gumroad.getPost': () => ({
		vendorId: 'gumroad.post.get',
		method: 'GET',
		path: '/v1/gumroad/post',
		fields: [
			['url', 'query', 'url'],
			['creator', 'query', 'creator'],
			['slug', 'query', 'slug'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'A post URL, e.g. https://clifhuman.gumroad.com/p/some-post.',
				},
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				slug: {
					type: 'string',
					pattern: '^[A-Za-z0-9._~-]{1,200}$',
					description: 'Post slug, e.g. `some-post`.',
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
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				post: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string', nullable: true },
						slug: { type: 'string', nullable: true },
						title: { type: 'string', nullable: true },
						bodyHtml: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						creator: { $ref: 'gumroad.Creator2' },
						recentPosts: { type: 'array', items: { $ref: 'gumroad.Post' } },
						commentsEnabled: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether the post has a comments section. False when the creator turned comments off; null when Gumroad does not say.',
						},
						comments: {
							type: 'array',
							description:
								'The first page of comments; page the rest with the comments endpoint.',
							items: {
								type: 'object',
								description:
									'A public comment. The numeric commenter id and purchase id are deliberately not exposed.',
								properties: {
									id: { type: 'string' },
									parentId: { type: 'string', nullable: true },
									depth: { type: 'integer', nullable: true },
									body: { type: 'string', nullable: true },
									bodyHtml: { type: 'string', nullable: true },
									author: {
										type: 'object',
										properties: {
											name: { type: 'string', nullable: true },
											avatarUrl: { type: 'string', nullable: true },
										},
									},
									postedAt: { type: 'string', nullable: true },
								},
							},
						},
						commentsPage: { $ref: 'gumroad.CommentsPage' },
					},
				},
			},
		},
	}),
	'gumroad.getProduct': () => ({
		vendorId: 'gumroad.product.get',
		method: 'GET',
		path: '/v1/gumroad/product',
		fields: [
			['url', 'query', 'url'],
			['creator', 'query', 'creator'],
			['permalink', 'query', 'permalink'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'A product URL, e.g. https://clifhuman.gumroad.com/l/latonc or https://gumroad.com/l/latonc.',
				},
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				permalink: {
					type: 'string',
					pattern: '^[A-Za-z0-9._~-]{1,200}$',
					description: 'Product permalink, e.g. `latonc`.',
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
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				product: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						permalink: {
							type: 'string',
							description:
								"The product's permalink. A list route can show a different short id or custom permalink for the same product; either form resolves when you also pass the creator.",
						},
						name: { type: 'string' },
						type: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						thumbnailUrl: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						creator: { $ref: 'gumroad.Creator' },
						price: { $ref: 'gumroad.Price' },
						subscription: {
							type: 'object',
							properties: {
								isRecurring: { type: 'boolean', nullable: true },
								isTiered: { type: 'boolean', nullable: true },
								recurrences: {
									type: 'object',
									nullable: true,
									properties: {
										default: { type: 'string', nullable: true },
										enabled: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													id: { type: 'string', nullable: true },
													recurrence: {
														type: 'string',
														nullable: true,
														description:
															'`monthly`, `quarterly`, `biannually`, `yearly` or `every_two_years`.',
													},
													priceAmount: {
														type: 'integer',
														nullable: true,
														description:
															"Price for this period, in the same unit as the product's `price.amount`.",
													},
												},
											},
										},
									},
								},
								freeTrial: {
									nullable: true,
									description:
										'The free-trial object; null in every capture. The shape is unverified.',
								},
							},
						},
						descriptionHtml: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						summary: { type: 'string', nullable: true },
						media: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									originalUrl: { type: 'string', nullable: true },
									thumbnailUrl: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
						},
						attributes: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									value: { type: 'string', nullable: true },
								},
							},
						},
						ratings: {
							type: 'object',
							description:
								'Rating summary with the share of ratings at each star count.',
							properties: {
								average: { type: 'number', nullable: true },
								count: { type: 'integer' },
								distribution: {
									type: 'array',
									nullable: true,
									description:
										'Percent of ratings at 1, 2, 3, 4 and 5 stars, in that order; null when Gumroad does not send it.',
									items: { type: 'number' },
								},
							},
						},
						reviews: {
							type: 'array',
							description:
								'The first written reviews; use the reviews endpoint for all.',
							items: {
								type: 'object',
								description:
									'A written review. A product can have ratings without written reviews.',
								properties: {
									id: { type: 'string' },
									rating: { type: 'integer' },
									body: { type: 'string' },
									postedAt: { type: 'string', nullable: true },
									author: {
										type: 'object',
										properties: {
											name: { type: 'string', nullable: true },
											avatarUrl: { type: 'string', nullable: true },
										},
									},
									creatorReply: {
										type: 'object',
										nullable: true,
										properties: { body: { type: 'string', nullable: true } },
									},
									isNew: { type: 'boolean', nullable: true },
								},
							},
						},
						salesCount: { type: 'integer', nullable: true },
						options: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									priceDifference: {
										type: 'integer',
										nullable: true,
										description:
											"Amount added to the base price, in the same unit as the product's `price.amount`.",
									},
									isPwyw: { type: 'boolean', nullable: true },
									quantityLeft: { type: 'integer', nullable: true },
									durationInMinutes: { type: 'integer', nullable: true },
									recurrencePriceValues: {
										type: 'object',
										nullable: true,
										additionalProperties: {
											type: 'object',
											properties: {
												amount: {
													type: 'integer',
													nullable: true,
													description:
														"Price for this billing period, in the same unit as the product's `price.amount`.",
												},
												suggestedAmount: {
													type: 'integer',
													nullable: true,
													description:
														'Suggested pay-what-you-want amount for this period, in the same unit.',
												},
											},
										},
										description:
											'Price per billing period for a membership option, keyed by `monthly`, `quarterly`, `yearly` and so on; null when the option has no recurring price.',
									},
								},
							},
						},
						stock: { $ref: 'gumroad.Stock' },
						isPhysical: { type: 'boolean', nullable: true },
						refundPolicy: {
							type: 'object',
							nullable: true,
							properties: {
								title: { type: 'string', nullable: true },
								finePrint: { type: 'string', nullable: true },
								updatedAt: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'gumroad.getProductDetails': () => ({
		vendorId: 'gumroad.product.details.get',
		method: 'GET',
		path: '/v1/gumroad/product/details',
		fields: [
			['url', 'query', 'url'],
			['creator', 'query', 'creator'],
			['permalink', 'query', 'permalink'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'A product URL, e.g. https://clifhuman.gumroad.com/l/latonc or https://gumroad.com/l/latonc.',
				},
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				permalink: {
					type: 'string',
					pattern: '^[A-Za-z0-9._~-]{1,200}$',
					description: 'Product permalink, e.g. `latonc`.',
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
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				details: {
					type: 'object',
					nullable: true,
					description:
						'Extra product details when found. A landing-layout creator still answers `found` with `layout: "landing"` and the OG tags in `landing`.',
					properties: {
						productId: { type: 'string', nullable: true },
						layout: {
							type: 'string',
							enum: ['product', 'landing'],
							description:
								'`product`: the normal product layout. `landing`: the creator replaced the storefront with a custom layout, so the extra details are not available; `landing` carries the OG tags instead.',
						},
						fileSummaries: {
							type: 'object',
							nullable: true,
							properties: {
								product: {
									type: 'object',
									nullable: true,
									properties: {
										formats: { type: 'array', items: { type: 'string' } },
										count: { type: 'integer' },
										totalSize: { type: 'integer', nullable: true },
									},
								},
								options: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											formats: { type: 'array', items: { type: 'string' } },
											count: { type: 'integer' },
											totalSize: { type: 'integer', nullable: true },
											optionId: { type: 'string' },
										},
									},
								},
							},
						},
						previewFiles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									extension: { type: 'string', nullable: true },
									fileSize: { type: 'integer', nullable: true },
									url: { type: 'string', nullable: true },
									status: { type: 'string', nullable: true },
								},
							},
						},
						bundleItems: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									price: { type: 'string', nullable: true },
									quantity: { type: 'integer', nullable: true },
									type: { type: 'string', nullable: true },
									ratings: {
										type: 'object',
										nullable: true,
										properties: {
											average: { type: 'number', nullable: true },
											count: { type: 'integer' },
										},
									},
									thumbnailUrl: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									variant: { type: 'string', nullable: true },
								},
							},
						},
						payWhatYouWant: {
							type: 'object',
							nullable: true,
							description:
								"The product's pay-what-you-want amounts; null when the product is not pay-what-you-want.",
							properties: {
								suggestedAmount: {
									type: 'integer',
									nullable: true,
									description:
										"Suggested amount in the same unit as the product's `price.amount`; null when Gumroad sets none.",
								},
								defaultAmount: {
									type: 'integer',
									nullable: true,
									description:
										"Default amount in the same unit as the product's `price.amount`; null when Gumroad sets none.",
								},
							},
						},
						sellerReputation: { $ref: 'gumroad.Reputation', nullable: true },
						salesCount: { type: 'integer', nullable: true },
						longUrl: { type: 'string', nullable: true },
						durationInMonths: { type: 'integer', nullable: true },
						installmentPlan: {
							type: 'object',
							nullable: true,
							description:
								"The product's installment plan; null when the product is paid in one go.",
							properties: {
								numberOfInstallments: { type: 'integer', nullable: true },
								recurrence: { type: 'string', nullable: true },
							},
						},
						collaborator: {
							type: 'object',
							nullable: true,
							description:
								'The user the creator collaborates with on this product; null when there is none.',
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								avatarUrl: { type: 'string', nullable: true },
								isVerified: { type: 'boolean', nullable: true },
							},
						},
						flags: {
							type: 'object',
							properties: {
								isStreamOnly: { type: 'boolean', nullable: true },
								isLicensed: { type: 'boolean', nullable: true },
							},
						},
						landing: { $ref: 'gumroad.Landing', nullable: true },
					},
				},
			},
		},
	}),
	'gumroad.getWishlist': () => ({
		vendorId: 'gumroad.wishlist.get',
		method: 'GET',
		path: '/v1/gumroad/wishlist',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Public wishlist URL, e.g. https://clifhuman.gumroad.com/wishlists/some-list.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				wishlist: {
					type: 'object',
					nullable: true,
					description:
						'The wishlist when found. Its first 20 items are here; page the rest with the wishlist items endpoint.',
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						owner: {
							type: 'object',
							properties: {
								name: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
								avatarUrl: { type: 'string', nullable: true },
							},
						},
						items: { type: 'array', items: { $ref: 'gumroad.Item' } },
						page: { $ref: 'gumroad.Page' },
					},
				},
			},
		},
	}),
	'gumroad.listCategories': () => ({
		vendorId: 'gumroad.categories.list',
		method: 'GET',
		path: '/v1/gumroad/categories',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				categories: { type: 'array', items: { $ref: 'gumroad.Categorie' } },
				roots: { type: 'array', items: { $ref: 'gumroad.Categorie' } },
				total: { type: 'integer' },
			},
		},
	}),
	'gumroad.listCreatorPosts': () => ({
		vendorId: 'gumroad.creator.posts.list',
		method: 'GET',
		path: '/v1/gumroad/creator/posts',
		fields: [['creator', 'query', 'creator']],
		input: {
			type: 'object',
			properties: {
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
			},
			required: ['creator'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				creator: { $ref: 'gumroad.Creator2' },
				posts: { type: 'array', items: { $ref: 'gumroad.Post' } },
				truncated: {
					type: 'boolean',
					description:
						'True when the profile listed more posts than this endpoint returns.',
				},
			},
		},
	}),
	'gumroad.listCreatorProducts': () => ({
		vendorId: 'gumroad.creator.products.list',
		method: 'GET',
		path: '/v1/gumroad/creator/products',
		fields: [
			['creator', 'query', 'creator'],
			['sectionId', 'query', 'sectionId'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				sectionId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9_+=-]{1,400}$' },
						{ type: 'integer' },
					],
					description:
						"Only this profile section. Omit to walk the creator's product sections in tab order; a product listed in several sections appears once per section. `page.sectionId` names the section whose rows a page holds.",
				},
				sort: {
					type: 'string',
					enum: [
						'featured',
						'newest',
						'highest_rated',
						'most_reviewed',
						'price_asc',
						'price_desc',
						'curated',
						'hot_and_new',
					],
					description:
						"How results are ordered. `hot_and_new` narrows the set to recent products with traction; the others only reorder it. Default: Gumroad's default order.",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Page number, 1 to 1,000. Default: 1.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters; start again without it.',
				},
			},
			required: ['creator'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				creator: { $ref: 'gumroad.Creator2' },
				sectionId: { type: 'string', nullable: true },
				sections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							header: { type: 'string', nullable: true },
							total: { type: 'integer', nullable: true },
						},
					},
				},
				products: {
					type: 'array',
					description:
						'This page of products. A product listed in several sections appears once in each section; dedupe by `id` and use `page.sectionId` to tell the rows apart.',
					items: { $ref: 'gumroad.Product' },
				},
				facets: { $ref: 'gumroad.Facet' },
				page: {
					type: 'object',
					description:
						"Pagination state for a creator's products, with the section the rows on this page belong to.",
					properties: {
						from: { type: 'integer' },
						size: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
						truncated: {
							type: 'boolean',
							description:
								"True when Gumroad's 10,000-result depth limit stopped the list. Narrow the query or add filters to go deeper.",
						},
						sectionId: {
							type: 'string',
							nullable: true,
							description:
								'The section whose rows this page holds; null on a landing-layout creator or when no section matched.',
						},
						sectionHeader: {
							type: 'string',
							nullable: true,
							description:
								'The header of the section whose rows this page holds; null when the section has none or no section matched.',
						},
					},
				},
				sort: { type: 'string', nullable: true },
			},
		},
	}),
	'gumroad.listPostComments': () => ({
		vendorId: 'gumroad.post.comments.list',
		method: 'GET',
		path: '/v1/gumroad/post/comments',
		fields: [
			['postId', 'query', 'postId'],
			['creator', 'query', 'creator'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				postId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9_+=-]{1,400}$' },
						{ type: 'integer' },
					],
					description:
						'postId, as returned by the Gumroad endpoint that names it.',
				},
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Page number, 1 to 1,000. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters; start again without it.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['creator', 'postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				postId: { type: 'string' },
				creator: {
					type: 'string',
					description:
						"The creator you asked for, echoed. Gumroad accepts any creator host, so this is not checked against the post's real creator.",
				},
				comments: {
					type: 'array',
					description:
						'Top-level comments with their replies inline. An empty list on a page past the last one is a valid answer.',
					items: {
						type: 'object',
						description:
							'A public comment. The numeric commenter id and purchase id are deliberately not exposed.',
						properties: {
							id: { type: 'string' },
							parentId: { type: 'string', nullable: true },
							depth: { type: 'integer', nullable: true },
							body: { type: 'string', nullable: true },
							bodyHtml: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							postedAt: { type: 'string', nullable: true },
							labels: {
								$ref: 'gumroad.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'gumroad.CommentsPage' },
			},
		},
	}),
	'gumroad.listProductCallSlots': () => ({
		vendorId: 'gumroad.product.call_slots.list',
		method: 'GET',
		path: '/v1/gumroad/product/call-slots',
		fields: [
			['url', 'query', 'url'],
			['creator', 'query', 'creator'],
			['permalink', 'query', 'permalink'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'A call product URL, e.g. https://picturebookcreators.gumroad.com/l/fqrme.',
				},
				creator: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				permalink: {
					type: 'string',
					pattern: '^[A-Za-z0-9._~-]{1,200}$',
					description: 'Product permalink, e.g. `latonc`.',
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
						'Whether the product exists. `not_found` covers an unknown or deleted product. An existing product that is not a call answers `found` with an empty `slots` list.',
				},
				creator: { type: 'string', nullable: true },
				permalink: {
					type: 'string',
					description:
						"The product's permalink when found, otherwise the permalink asked for.",
				},
				slots: {
					type: 'array',
					description:
						'Open slots; empty when the creator has none or the product is not a call.',
					items: {
						type: 'object',
						properties: { start: { type: 'string' }, end: { type: 'string' } },
					},
				},
			},
		},
	}),
	'gumroad.listProductRelated': () => ({
		vendorId: 'gumroad.product.related.list',
		method: 'GET',
		path: '/v1/gumroad/product/related',
		fields: [
			['productIds', 'query', 'productIds', 'repeat'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				productIds: {
					type: 'array',
					minItems: 1,
					maxItems: 10,
					description: 'One to ten product ids, comma-separated or repeated.',
					items: {
						anyOf: [
							{ type: 'string', pattern: '^[A-Za-z0-9_+=-]{1,400}$' },
							{ type: 'integer' },
						],
						description:
							'Product id as returned in `product.id` by the product endpoint, e.g. `bwnHm1v-yDVdtDf4fXYfvg==`.',
					},
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'How many related products to return, 1 to 100. Default: 20.',
				},
			},
			required: ['productIds'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				productIds: { type: 'array', items: { type: 'string' } },
				limit: { type: 'integer' },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: {
								type: 'string',
								nullable: true,
								description:
									'Product id; null only on a landing-layout creator, whose products have no id.',
							},
							permalink: {
								type: 'string',
								nullable: true,
								description:
									"The product's permalink on this route. A product can carry a short id on one route and the seller's custom permalink on another; either form resolves when you also pass the creator. Null when the route does not send one.",
							},
							name: { type: 'string' },
							type: {
								type: 'string',
								nullable: true,
								description:
									'`digital`, `ebook`, `course`, `membership`, `bundle`, `physical`, `call` or `commission`; unknown values pass through.',
							},
							url: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							coverUrl: { type: 'string', nullable: true },
							summary: {
								type: 'string',
								nullable: true,
								description:
									"Short description as Gumroad's lists show it, cut at about 100 to 164 characters. On the product record `summary` is the seller's own summary field instead.",
							},
							creator: { $ref: 'gumroad.Creator', nullable: true },
							ratings: {
								type: 'object',
								nullable: true,
								description:
									'Rating summary; null on a landing-layout creator, which has none.',
								properties: {
									average: { type: 'number', nullable: true },
									count: { type: 'integer' },
								},
							},
							price: { $ref: 'gumroad.Price' },
							saleLabel: { type: 'string', nullable: true },
							stock: { $ref: 'gumroad.Stock' },
							subscription: {
								type: 'object',
								properties: {
									recurrence: { type: 'string', nullable: true },
									durationInMonths: { type: 'integer', nullable: true },
								},
							},
							coPurchase: {
								type: 'boolean',
								nullable: true,
								description:
									'Whether Gumroad says the products were bought together. Gumroad labels such a row `Customers who bought X also bought`.',
							},
						},
					},
				},
			},
		},
	}),
	'gumroad.listProductReviews': () => ({
		vendorId: 'gumroad.product.reviews.list',
		method: 'GET',
		path: '/v1/gumroad/product/reviews',
		fields: [
			['productId', 'query', 'productId'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				productId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9_+=-]{1,400}$' },
						{ type: 'integer' },
					],
					description:
						'Product id as returned in `product.id` by the product endpoint, e.g. `bwnHm1v-yDVdtDf4fXYfvg==`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Page number, 1 to 1,000. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters; start again without it.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['productId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				productId: { type: 'string' },
				reviews: {
					type: 'array',
					description:
						'Written reviews, 10 per page. Empty on a product with no written reviews and on a page past the last one.',
					items: {
						type: 'object',
						description:
							'A written review. A product can have ratings without written reviews.',
						properties: {
							id: { type: 'string' },
							rating: { type: 'integer' },
							body: { type: 'string' },
							postedAt: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
							creatorReply: {
								type: 'object',
								nullable: true,
								properties: { body: { type: 'string', nullable: true } },
							},
							isNew: { type: 'boolean', nullable: true },
							labels: {
								$ref: 'gumroad.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				page: { $ref: 'gumroad.Page' },
			},
		},
	}),
	'gumroad.listSearchSuggestions': () => ({
		vendorId: 'gumroad.search.suggestions.list',
		method: 'GET',
		path: '/v1/gumroad/search/suggestions',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 200,
					description:
						"Text to autocomplete. Empty or omitted returns Gumroad's trending products.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				query: { type: 'string', nullable: true },
				products: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							url: { type: 'string', nullable: true },
							sellerName: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'gumroad.listWishlistItems': () => ({
		vendorId: 'gumroad.wishlist.items.list',
		method: 'GET',
		path: '/v1/gumroad/wishlist/items',
		fields: [
			['wishlistId', 'query', 'wishlistId'],
			['owner', 'query', 'owner'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				wishlistId: {
					anyOf: [
						{ type: 'string', pattern: '^[A-Za-z0-9_+=-]{1,400}$' },
						{ type: 'integer' },
					],
					description:
						'wishlistId, as returned by the Gumroad endpoint that names it.',
				},
				owner: {
					type: 'string',
					description:
						'Gumroad creator username (the storefront subdomain), e.g. `clifhuman`. A profile URL such as https://clifhuman.gumroad.com/ or https://gumroad.com/clifhuman is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description: 'Page number, 1 to 1,000. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters; start again without it.',
				},
			},
			required: ['owner', 'wishlistId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the item exists. `not_found` covers an unknown or deleted item (Gumroad does not tell those apart).',
				},
				wishlistId: { type: 'string' },
				owner: {
					type: 'string',
					description:
						"The owner you asked for, echoed. Gumroad accepts any creator host, so this is not checked against the list's real owner.",
				},
				items: { type: 'array', items: { $ref: 'gumroad.Item' } },
				page: { $ref: 'gumroad.Page' },
			},
		},
	}),
	'gumroad.search': () => ({
		vendorId: 'gumroad.products.search',
		method: 'GET',
		path: '/v1/gumroad/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['category', 'query', 'category'],
			['tags', 'query', 'tags', 'repeat'],
			['fileTypes', 'query', 'fileTypes', 'repeat'],
			['minPrice', 'query', 'minPrice'],
			['maxPrice', 'query', 'maxPrice'],
			['minRating', 'query', 'minRating'],
			['attributeFilters', 'query', 'attributeFilters', 'repeat'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 200,
					description:
						'Search text, in any language. Empty or omitted browses every product.',
				},
				sort: {
					type: 'string',
					enum: [
						'featured',
						'newest',
						'highest_rated',
						'most_reviewed',
						'price_asc',
						'price_desc',
						'curated',
						'hot_and_new',
					],
					description:
						"How results are ordered. `hot_and_new` narrows the set to recent products with traction; the others only reorder it. Default: Gumroad's default order.",
				},
				category: {
					type: 'string',
					maxLength: 200,
					pattern: '^[a-z0-9-]+(?:\\/[a-z0-9-]+){0,3}$',
					description:
						'Category path from the categories endpoint, e.g. `3d/3d-modeling`. An unknown path is not rejected; Gumroad ignores the filter and the results are unfiltered.',
				},
				tags: {
					type: 'array',
					maxItems: 10,
					description: 'Tag names, OR-ed. Up to 10.',
					items: { type: 'string', minLength: 1, maxLength: 120 },
				},
				fileTypes: {
					type: 'array',
					maxItems: 10,
					description: 'File types such as `pdf`, OR-ed. Up to 10.',
					items: { type: 'string', minLength: 1, maxLength: 120 },
				},
				minPrice: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 1000000000,
					description:
						"Minimum price in whole units of the product's own currency, e.g. `5` for $5, not cents. The filter compares a tier or suggested price, so a row's listed price can differ. A EUR product is compared in EUR.",
				},
				maxPrice: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 1000000000,
					description:
						"Maximum price in whole units of the product's own currency, e.g. `10` for $10, not cents. The filter compares a tier or suggested price, so a row's listed price can differ. A EUR product is compared in EUR.",
				},
				minRating: {
					type: 'integer',
					minimum: 1,
					maximum: 5,
					description: 'Only products rated at least this many stars, 1 to 5.',
				},
				attributeFilters: {
					type: 'array',
					maxItems: 10,
					description:
						'Category attribute filters of the form `name:value`, e.g. `product_type:script`. Requires `category`; up to 10.',
					items: {
						type: 'string',
						maxLength: 120,
						pattern: '^[^:\\s]+:[^:\\s]+$',
					},
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number, 1 to 1,000. Default: 1. A search stops at 10,000 results; narrow the query or add filters for deeper pages.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1 to 100. Default: 20.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters; start again without it.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				query: { type: 'string', nullable: true },
				sort: { type: 'string', nullable: true },
				category: { type: 'string', nullable: true },
				total: { type: 'integer' },
				truncated: {
					type: 'boolean',
					description:
						"True when Gumroad's 10000-result depth limit stopped the walk. Narrow the query or add filters to go deeper.",
				},
				facets: { $ref: 'gumroad.Facet' },
				products: { type: 'array', items: { $ref: 'gumroad.Product' } },
				page: {
					type: 'object',
					properties: {
						from: { type: 'integer' },
						size: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
						truncated: {
							type: 'boolean',
							description:
								"True when Gumroad's 10,000-result depth limit stopped the list. Narrow the query or add filters to go deeper.",
						},
					},
				},
			},
		},
	}),
	'gumroad.searchTags': () => ({
		vendorId: 'gumroad.tags.search',
		method: 'GET',
		path: '/v1/gumroad/tags',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 120,
					description:
						'Tag text to prefix match. Empty or omitted returns the most used tags.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found'] },
				query: { type: 'string', nullable: true },
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							name: { type: 'string' },
							humanizedName: { type: 'string', nullable: true },
							uses: { type: 'integer' },
						},
					},
				},
			},
		},
	}),
};
export const gumroadDefinitions: Record<string, () => unknown> = {
	'gumroad.Categorie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			slug: { type: 'string' },
			parentId: { type: 'string', nullable: true },
			path: {
				type: 'string',
				description:
					'Slug path from a root, e.g. `3d/3d-modeling`; this is the `category` value the search endpoint takes.',
			},
		},
	}),
	'gumroad.CommentsPage': () => ({
		type: 'object',
		properties: {
			number: { type: 'integer', nullable: true },
			totalPages: { type: 'integer', nullable: true },
			totalItems: {
				type: 'integer',
				nullable: true,
				description:
					'Top-level comments in the whole post; replies are listed with their comment but are not counted here. Null when not published.',
			},
			hasMore: {
				type: 'boolean',
				description:
					'Whether more rows are available. When `nextCursor` is null, `moreVia` names the route that pages the rest.',
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor for the next page on this route; null on the last page.',
			},
			moreVia: {
				type: 'string',
				nullable: true,
				description:
					'When this response cannot page, the operation id that pages the rest, e.g. `gumroad.wishlist.items.list`; null when `nextCursor` pages this list.',
			},
		},
	}),
	'gumroad.Creator': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			isVerified: { type: 'boolean', nullable: true },
		},
	}),
	'gumroad.Creator2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			username: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'gumroad.Facet': () => ({
		type: 'object',
		properties: {
			tags: {
				type: 'array',
				items: {
					type: 'object',
					properties: { name: { type: 'string' }, count: { type: 'integer' } },
				},
			},
			fileTypes: {
				type: 'array',
				items: {
					type: 'object',
					properties: { name: { type: 'string' }, count: { type: 'integer' } },
				},
			},
			attributes: {
				type: 'array',
				description:
					'Category attribute facets; empty for categories that have none.',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string' },
						label: { type: 'string', nullable: true },
						filters: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									key: { type: 'string' },
									label: { type: 'string', nullable: true },
									count: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'gumroad.Item': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			product: { $ref: 'gumroad.Product' },
			option: { type: 'string', nullable: true },
			recurrence: { type: 'string', nullable: true },
			quantity: { type: 'integer', nullable: true },
			rent: { type: 'boolean', nullable: true },
			addedAt: { type: 'string', nullable: true },
			purchasable: { type: 'boolean', nullable: true },
			giftable: { type: 'boolean', nullable: true },
		},
	}),
	'gumroad.Label': () => ({
		type: 'object',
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
			sentiment: { type: 'string', enum: ['positive', 'neutral', 'negative'] },
		},
	}),
	'gumroad.Landing': () => ({
		type: 'object',
		properties: {
			name: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			creatorId: { type: 'string', nullable: true },
		},
	}),
	'gumroad.Page': () => ({
		type: 'object',
		properties: {
			number: { type: 'integer', nullable: true },
			totalPages: { type: 'integer', nullable: true },
			totalItems: { type: 'integer', nullable: true },
			hasMore: {
				type: 'boolean',
				description:
					'Whether more rows are available. When `nextCursor` is null, `moreVia` names the route that pages the rest.',
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor for the next page on this route; null on the last page.',
			},
			moreVia: {
				type: 'string',
				nullable: true,
				description:
					'When this response cannot page, the operation id that pages the rest, e.g. `gumroad.wishlist.items.list`; null when `nextCursor` pages this list.',
			},
		},
	}),
	'gumroad.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			truncatedDescription: {
				type: 'string',
				nullable: true,
				description:
					"Gumroad's cut excerpt of the post, ending in an ellipsis; null when not published.",
			},
		},
	}),
	'gumroad.Price': () => ({
		type: 'object',
		properties: {
			amount: {
				type: 'integer',
				nullable: true,
				description:
					"Price in the product's own currency, in Gumroad's smallest unit for it: cents for most currencies, whole yen for JPY, and 1/100 for KRW and TWD. 0 means free.",
			},
			currency: { type: 'string', nullable: true },
			formatted: {
				type: 'string',
				nullable: true,
				description:
					'Price as Gumroad displays it, e.g. `$0+` or `€150`. A trailing `+` means pay-what-you-want or tiers.',
			},
			originalAmount: {
				type: 'integer',
				nullable: true,
				description:
					'Price before a sale, in the same unit as `amount`; null when not on sale or on the product record, which does not carry it.',
			},
			payWhatYouWant: { type: 'boolean', nullable: true },
			suggestedAmount: {
				type: 'integer',
				nullable: true,
				description:
					'Suggested amount in the same unit as `amount`; null when the product does not set one.',
			},
			defaultAmount: {
				type: 'integer',
				nullable: true,
				description:
					'Default pay-what-you-want amount in the same unit as `amount`; null when the product does not set one.',
			},
		},
	}),
	'gumroad.Product': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				nullable: true,
				description:
					'Product id; null only on a landing-layout creator, whose products have no id.',
			},
			permalink: {
				type: 'string',
				nullable: true,
				description:
					"The product's permalink on this route. A product can carry a short id on one route and the seller's custom permalink on another; either form resolves when you also pass the creator. Null when the route does not send one.",
			},
			name: { type: 'string' },
			type: {
				type: 'string',
				nullable: true,
				description:
					'`digital`, `ebook`, `course`, `membership`, `bundle`, `physical`, `call` or `commission`; unknown values pass through.',
			},
			url: { type: 'string', nullable: true },
			thumbnailUrl: { type: 'string', nullable: true },
			coverUrl: { type: 'string', nullable: true },
			summary: {
				type: 'string',
				nullable: true,
				description:
					"Short description as Gumroad's lists show it, cut at about 100 to 164 characters. On the product record `summary` is the seller's own summary field instead.",
			},
			creator: { $ref: 'gumroad.Creator', nullable: true },
			ratings: {
				type: 'object',
				nullable: true,
				description:
					'Rating summary; null on a landing-layout creator, which has none.',
				properties: {
					average: { type: 'number', nullable: true },
					count: { type: 'integer' },
				},
			},
			price: { $ref: 'gumroad.Price' },
			saleLabel: { type: 'string', nullable: true },
			stock: { $ref: 'gumroad.Stock' },
			subscription: {
				type: 'object',
				properties: {
					recurrence: { type: 'string', nullable: true },
					durationInMonths: { type: 'integer', nullable: true },
				},
			},
		},
	}),
	'gumroad.Reputation': () => ({
		type: 'object',
		properties: {
			average: { type: 'number', nullable: true },
			count: { type: 'integer', nullable: true },
			productsCount: { type: 'integer', nullable: true },
		},
	}),
	'gumroad.Stock': () => ({
		type: 'object',
		properties: {
			remaining: { type: 'integer', nullable: true },
			quantityEnabled: { type: 'boolean', nullable: true },
			isLimited: { type: 'boolean', nullable: true },
		},
	}),
};
