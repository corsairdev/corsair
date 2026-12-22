// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const dribbbleOperations: Record<string, () => unknown> = {
	'dribbble.getBrief': () => ({
		vendorId: 'dribbble.brief.get',
		method: 'GET',
		path: '/v1/dribbble/briefs/{briefId}',
		fields: [['briefId', 'path', 'briefId']],
		input: {
			type: 'object',
			properties: {
				briefId: {
					anyOf: [
						{
							type: 'string',
							pattern: '^[0-9]{1,12}(?:-[A-Za-z0-9._~%-]{1,200})?$',
						},
						{ type: 'integer' },
					],
					description:
						'Brief id, e.g. `160006`: up to 12 digits, optionally followed by `-` and a slug.',
				},
			},
			required: ['briefId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				brief: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						path: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						category: { type: 'string' },
						postedAgo: { type: 'string' },
						description: { type: 'string' },
						budgetText: { type: 'string', nullable: true },
						budgetAmount: { type: 'integer', nullable: true },
						currency: { type: 'string', nullable: true },
						timeline: { type: 'string', nullable: true },
						isNew: { type: 'boolean' },
						clientBadges: { type: 'array', items: { type: 'string' } },
						client: {
							type: 'object',
							nullable: true,
							properties: {
								location: { type: 'string', nullable: true },
								joinedYear: { type: 'integer', nullable: true },
								hireCount: { type: 'integer', nullable: true },
								rating: { type: 'number', nullable: true },
								description: { type: 'string', nullable: true },
								verifications: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											name: { type: 'string' },
											verified: { type: 'boolean' },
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
	'dribbble.getCollection': () => ({
		vendorId: 'dribbble.collection.get',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/collections/{collectionId}',
		fields: [
			['handle', 'path', 'handle'],
			['collectionId', 'path', 'collectionId'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
				collectionId: {
					anyOf: [
						{
							type: 'string',
							pattern: '^[0-9]{1,12}(?:-[A-Za-z0-9._~%-]{1,200})?$',
						},
						{ type: 'integer' },
					],
					description:
						'Collection id as it appears in Dribbble URLs, e.g. `4582-Data-Viz`. The numeric id alone is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: ['collectionId', 'handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				collection: {
					type: 'object',
					nullable: true,
					description:
						'The collection when `lookupStatus` is `found`; otherwise null.',
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string', nullable: true },
						path: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						curator: {
							type: 'object',
							properties: {
								handle: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
						shotsCount: { type: 'integer', nullable: true },
						designersCount: { type: 'integer', nullable: true },
						shots: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									slug: { type: 'string', nullable: true },
									path: { type: 'string' },
									url: { type: 'string' },
									title: { type: 'string' },
									author: { $ref: 'dribbble.Author' },
									likesCount: { type: 'integer', nullable: true },
									viewsText: { type: 'string', nullable: true },
									viewsEstimate: { type: 'integer', nullable: true },
									viewsApproximate: { type: 'boolean' },
									reboundsCount: { type: 'integer', nullable: true },
									thumbnailUrl: { type: 'string', nullable: true },
									isMotion: { type: 'boolean' },
								},
							},
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.getJob': () => ({
		vendorId: 'dribbble.job.get',
		method: 'GET',
		path: '/v1/dribbble/jobs/{jobId}',
		fields: [['jobId', 'path', 'jobId']],
		input: {
			type: 'object',
			properties: {
				jobId: {
					anyOf: [
						{
							type: 'string',
							pattern: '^[0-9]{1,12}(?:-[A-Za-z0-9._~%-]{1,200})?$',
						},
						{ type: 'integer' },
					],
					description:
						'Job id as it appears in Dribbble URLs, e.g. `183719-Graphic-Designer`. The numeric id alone is also accepted.',
				},
			},
			required: ['jobId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				job: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string', nullable: true },
						path: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						descriptionHtml: { type: 'string' },
						descriptionText: { type: 'string' },
						datePosted: { type: 'string', nullable: true },
						validThrough: { type: 'string', nullable: true },
						employmentType: { type: 'string', nullable: true },
						remote: { type: 'boolean' },
						locality: { type: 'string', nullable: true },
						region: { type: 'string', nullable: true },
						country: { type: 'string', nullable: true },
						company: {
							type: 'object',
							properties: {
								name: { type: 'string', nullable: true },
								website: { type: 'string', nullable: true },
								logoUrl: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'dribbble.getProfile': () => ({
		vendorId: 'dribbble.profile.get',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						userId: { type: 'integer', nullable: true },
						handle: { type: 'string' },
						name: { type: 'string', nullable: true },
						tagline: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						followers: { type: 'integer', nullable: true },
						following: { type: 'integer', nullable: true },
						likesReceived: { type: 'integer', nullable: true },
						tagsCount: { type: 'integer', nullable: true },
						location: { type: 'string', nullable: true },
						placeSlug: {
							type: 'string',
							nullable: true,
							description:
								'Place slug from the location link; null when the location is not linked.',
						},
						memberSince: { type: 'string', nullable: true },
						isPro: { type: 'boolean' },
						isSelect: { type: 'boolean' },
						isTeam: { type: 'boolean' },
						availableForWork: { type: 'boolean' },
						skills: { type: 'array', items: { type: 'string' } },
						languages: { type: 'array', items: { type: 'string' } },
						expertise: { type: 'array', items: { type: 'string' } },
						topSpecialties: { type: 'array', items: { type: 'string' } },
						specialties: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									experience: { type: 'string', nullable: true },
								},
							},
						},
						workHistory: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									period: { type: 'string', nullable: true },
								},
							},
						},
						seeking: { type: 'array', items: { type: 'string' } },
						teams: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									handle: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
						},
						members: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									handle: { type: 'string' },
									name: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
								},
							},
						},
						featuredOn: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									path: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						website: { type: 'string', nullable: true },
						email: { type: 'string', nullable: true },
						socialLinks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									network: {
										type: 'string',
										description:
											'Network name from the link, e.g. `twitter`, `instagram`, `behance`, `linkedin`, `medium`, `creative_market` or `website`.',
									},
									url: { type: 'string' },
								},
							},
						},
						tabs: {
							type: 'object',
							properties: {
								work: { type: 'boolean' },
								reviews: { type: 'boolean' },
								collections: { type: 'boolean' },
								likes: { type: 'boolean' },
								articles: { type: 'boolean' },
								about: { type: 'boolean' },
								services: { type: 'boolean' },
								members: { type: 'boolean' },
							},
						},
					},
				},
			},
		},
	}),
	'dribbble.getProfileReviews': () => ({
		vendorId: 'dribbble.profile.reviews.get',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/reviews',
		fields: [
			['handle', 'path', 'handle'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				rating: {
					type: 'number',
					nullable: true,
					description:
						'Aggregate rating, e.g. `4.9`; null when the profile has none.',
				},
				ratingCount: { type: 'integer', nullable: true },
				reviews: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							reviewerName: { type: 'string', nullable: true },
							reviewerAvatarUrl: { type: 'string', nullable: true },
							reviewerUserId: { type: 'integer', nullable: true },
							text: { type: 'string' },
							rating: { type: 'number', nullable: true },
							relativeTime: { type: 'string', nullable: true },
						},
					},
				},
				reviewsComplete: {
					type: 'boolean',
					description:
						'True when the full review list for this page is included. `reviews` lists only the reviews Dribbble displays; `ratingCount` can be higher because it also counts ratings from other verified sources.',
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.getService': () => ({
		vendorId: 'dribbble.service.get',
		method: 'GET',
		path: '/v1/dribbble/services/{serviceId}',
		fields: [['serviceId', 'path', 'serviceId']],
		input: {
			type: 'object',
			properties: {
				serviceId: {
					anyOf: [
						{
							type: 'string',
							pattern: '^[0-9]{1,12}(?:-[A-Za-z0-9._~%-]{1,200})?$',
						},
						{ type: 'integer' },
					],
					description:
						'Service id as it appears in Dribbble URLs, e.g. `165194-High-Converting-Landing-Page-Design`. The numeric id alone is also accepted.',
				},
			},
			required: ['serviceId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				service: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						slug: { type: 'string', nullable: true },
						path: { type: 'string' },
						url: { type: 'string' },
						title: { type: 'string' },
						owner: {
							type: 'object',
							properties: {
								handle: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
								userId: { type: 'integer', nullable: true },
								isPro: { type: 'boolean' },
								avatarUrl: { type: 'string', nullable: true },
								location: { type: 'string', nullable: true },
								responseTime: { type: 'string', nullable: true },
								servicesCount: { type: 'integer', nullable: true },
								rating: { type: 'number', nullable: true },
								ratingCount: { type: 'integer', nullable: true },
								projectCount: { type: 'integer', nullable: true },
							},
						},
						descriptionHtml: { type: 'string', nullable: true },
						descriptionText: { type: 'string', nullable: true },
						media: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									previewUrl: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									type: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
						},
						priceText: { type: 'string', nullable: true },
						fromPriceAmount: { type: 'integer', nullable: true },
						currency: { type: 'string', nullable: true },
						milestones: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									priceText: { type: 'string' },
									priceAmount: { type: 'integer', nullable: true },
									dueAtCheckout: { type: 'boolean' },
								},
							},
						},
						duration: { type: 'string', nullable: true },
						conceptsAndRevisions: {
							type: 'string',
							nullable: true,
							description:
								'Concepts and revisions as displayed, e.g. `1 concept, 3 revisions`.',
						},
						tags: { type: 'array', items: { type: 'string' } },
						relatedServiceIds: { type: 'array', items: { type: 'integer' } },
					},
				},
			},
		},
	}),
	'dribbble.getStory': () => ({
		vendorId: 'dribbble.story.get',
		method: 'GET',
		path: '/v1/dribbble/stories/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					pattern:
						'^(?:19|20)[0-9]{2}\\/[0-9]{2}\\/[0-9]{2}\\/[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$',
					description:
						'Story path, e.g. `2026/10/31/ai-and-robotics-branding`, as returned in the stories list.',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				story: {
					type: 'object',
					nullable: true,
					properties: {
						slug: { type: 'string' },
						path: { type: 'string' },
						url: { type: 'string' },
						storyId: { type: 'integer', nullable: true },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						author: {
							type: 'object',
							properties: {
								handle: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
						category: {
							type: 'object',
							properties: {
								slug: { type: 'string', nullable: true },
								name: { type: 'string', nullable: true },
							},
						},
						publishedAt: { type: 'string', nullable: true },
						views: { type: 'integer', nullable: true },
						bodyHtml: { type: 'string', nullable: true },
						bodyText: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'dribbble.listProfileArticles': () => ({
		vendorId: 'dribbble.profile.articles.list',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/articles',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				articles: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string' },
							path: { type: 'string' },
							url: { type: 'string' },
							blurb: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							authorName: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'dribbble.listProfileCollections': () => ({
		vendorId: 'dribbble.profile.collections.list',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/collections',
		fields: [
			['handle', 'path', 'handle'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				collections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							slug: { type: 'string', nullable: true },
							path: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string' },
							shotsCount: { type: 'integer', nullable: true },
							designersCount: { type: 'integer', nullable: true },
							coverUrls: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.listProfileMembers': () => ({
		vendorId: 'dribbble.profile.members.list',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/members',
		fields: [
			['handle', 'path', 'handle'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
				sort: {
					type: 'string',
					enum: ['trending', 'popular'],
					description:
						"`popular` (default, the profile's own order) or `trending` (its trending order).",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				totalCount: { type: 'integer', nullable: true },
				members: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							userId: { type: 'integer', nullable: true },
							handle: { type: 'string' },
							name: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							isPro: { type: 'boolean' },
							isProPlus: { type: 'boolean' },
							avatarUrl: { type: 'string', nullable: true },
							sampleImageUrls: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.listProfileServices': () => ({
		vendorId: 'dribbble.profile.services.list',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/services',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				services: {
					type: 'array',
					description:
						'Service cards the profile offers; empty when it offers none.',
					items: { $ref: 'dribbble.Service' },
				},
			},
		},
	}),
	'dribbble.listProfileShots': () => ({
		vendorId: 'dribbble.profile.shots.list',
		method: 'GET',
		path: '/v1/dribbble/profiles/{handle}/shots',
		fields: [
			['handle', 'path', 'handle'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['sort', 'query', 'sort'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9_.-]{0,63}$',
					description:
						'Dribbble profile handle, e.g. `simplebits`. Not case-sensitive.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
				sort: {
					type: 'string',
					enum: ['recent', 'popular'],
					description:
						"`recent` (default; pinned first, then newest) or `popular` (Dribbble's own popularity order).",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` on success. `not_found` when the profile, collection, service, job or story does not exist or was deleted. `restricted` when Dribbble requires a login to view it.',
				},
				handle: { type: 'string' },
				sort: { type: 'string', enum: ['recent', 'popular'] },
				shots: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							slug: { type: 'string', nullable: true },
							path: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string' },
							altText: { type: 'string', nullable: true },
							thumbnailUrl: { type: 'string', nullable: true },
							dominantColor: { type: 'string', nullable: true },
							isMotion: { type: 'boolean' },
							isRebound: { type: 'boolean' },
							animatedUrl: {
								type: 'string',
								nullable: true,
								description:
									'Animated preview URL, when the tile carries its own animated media.',
							},
							videoUrl: {
								type: 'object',
								nullable: true,
								properties: {
									small: { type: 'string', nullable: true },
									medium: { type: 'string', nullable: true },
									large: { type: 'string', nullable: true },
								},
							},
							hasAttachments: { type: 'boolean' },
							reboundCount: { type: 'integer', nullable: true },
							likesCount: { type: 'integer', nullable: true },
							viewsText: { type: 'string', nullable: true },
							viewsEstimate: {
								type: 'integer',
								nullable: true,
								description:
									'Views parsed from `viewsText`; approximate when `viewsApproximate` is true.',
							},
							viewsApproximate: { type: 'boolean' },
							publishedAt: {
								type: 'string',
								nullable: true,
								description:
									'Publication date (YYYY-MM-DD); null when the shot is under a day old and only a relative time is shown.',
							},
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.listStories': () => ({
		vendorId: 'dribbble.stories.list',
		method: 'GET',
		path: '/v1/dribbble/stories',
		fields: [
			['category', 'query', 'category'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					maxLength: 100,
					pattern: '^[a-z0-9-]+$',
					description:
						'Story category slug (`category`), one of community, hang-time, inspiration, interviews, meetups, podcast, process, updates. An unknown slug is not_found.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` for a list that exists (including an empty last page); `not_found` when a requested category slug does not exist.',
				},
				stories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							path: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string' },
							publishedAt: { type: 'string', nullable: true },
							excerpt: { type: 'string', nullable: true },
							imageUrl: { type: 'string', nullable: true },
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.searchBriefs': () => ({
		vendorId: 'dribbble.briefs.search',
		method: 'GET',
		path: '/v1/dribbble/briefs',
		fields: [
			['categories', 'query', 'categories', 'repeat'],
			['projectScope', 'query', 'projectScope'],
			['timeline', 'query', 'timeline', 'repeat'],
			['clientType', 'query', 'clientType', 'repeat'],
		],
		input: {
			type: 'object',
			properties: {
				categories: {
					type: 'array',
					maxItems: 12,
					description:
						'Categories, comma-separated (`branding,website design`) or repeated: logo design, branding, landing page, website design, mobile app, ui ux design, illustration, animation, icons, social media, presentation, print.',
					items: {
						type: 'string',
						enum: [
							'logo design',
							'branding',
							'landing page',
							'website design',
							'mobile app',
							'ui ux design',
							'illustration',
							'animation',
							'icons',
							'social media',
							'presentation',
							'print',
						],
					},
				},
				projectScope: {
					type: 'string',
					enum: ['design_only', 'dev_required'],
					description:
						'Design-only or development-required work: `projectScope=design_only` or `projectScope=dev_required`, e.g. `projectScope=design_only`.',
				},
				timeline: {
					type: 'array',
					maxItems: 4,
					description:
						'Timeline values, comma-separated or repeated: `timeline=few_days`, `timeline=few_weeks`, `timeline=month_or_more` or `timeline=unsure`, e.g. `timeline=few_weeks`.',
					items: {
						type: 'string',
						enum: ['few_days', 'few_weeks', 'month_or_more', 'unsure'],
					},
				},
				clientType: {
					type: 'array',
					maxItems: 3,
					description:
						'Client-type values, comma-separated or repeated: `verified`, `promising` or `returning`, e.g. `clientType=verified`. The board does not apply this filter, so all client types are returned.',
					items: {
						type: 'string',
						enum: ['verified', 'promising', 'returning'],
					},
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				briefs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							path: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string' },
							category: { type: 'string' },
							postedAgo: { type: 'string' },
							description: { type: 'string' },
							budgetText: { type: 'string', nullable: true },
							budgetAmount: { type: 'integer', nullable: true },
							currency: { type: 'string', nullable: true },
							timeline: { type: 'string', nullable: true },
							isNew: { type: 'boolean' },
							clientBadges: { type: 'array', items: { type: 'string' } },
						},
					},
				},
			},
		},
	}),
	'dribbble.searchDesigners': () => ({
		vendorId: 'dribbble.designers.search',
		method: 'GET',
		path: '/v1/dribbble/designers/search',
		fields: [
			['query', 'query', 'query'],
			['category', 'query', 'category'],
			['location', 'query', 'location'],
			['minimumRating', 'query', 'minimumRating'],
			['availableForWork', 'query', 'availableForWork'],
			['proOnly', 'query', 'proOnly'],
			['respondsQuickly', 'query', 'respondsQuickly'],
			['agenciesOnly', 'query', 'agenciesOnly'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 200,
					description: 'Search text, e.g. `logo`. Up to 200 characters.',
				},
				category: {
					type: 'string',
					maxLength: 100,
					pattern: '^[a-z0-9-]+$',
					description:
						'Directory category slug (`category`), e.g. `brand-designers`. An unknown slug is answered as a keyword search. A category is one page; `page` above 1 and cursors are refused, so use `query` to page.',
				},
				location: {
					type: 'string',
					maxLength: 200,
					description: 'Designer location as text, e.g. `New York`.',
				},
				minimumRating: {
					type: 'number',
					minimum: 0,
					maximum: 5,
					description:
						'Minimum rating in whole stars from 0 to 5, e.g. `4`. Any value, including `0`, limits results to entries that have a rating.',
				},
				availableForWork: {
					type: 'boolean',
					description:
						'Set to `true` or `1` to return only designers marked available for work; `false` or `0` (the default) returns everyone.',
				},
				proOnly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only Pro designers; omit for all designers.',
				},
				respondsQuickly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only designers who respond quickly; omit for all designers.',
				},
				agenciesOnly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only agencies; omit for all designers.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`. Dribbble reshuffles this list on every request, so numbered pages repeat designers; follow `page.nextCursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				designers: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							userId: { type: 'integer', nullable: true },
							handle: { type: 'string' },
							name: { type: 'string' },
							path: { type: 'string' },
							url: { type: 'string' },
							isPro: { type: 'boolean' },
							isProPlus: { type: 'boolean' },
							isSelect: { type: 'boolean' },
							rating: { type: 'number', nullable: true },
							ratingCount: { type: 'integer', nullable: true },
							projectsCompleted: { type: 'integer', nullable: true },
							fromPriceText: { type: 'string', nullable: true },
							fromPriceAmount: { type: 'integer', nullable: true },
							currency: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							responseTime: { type: 'string', nullable: true },
							servicesCount: { type: 'integer', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							skills: { type: 'array', items: { type: 'string' } },
							badges: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										url: { type: 'string', nullable: true },
									},
								},
							},
							sampleShots: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'integer' },
										slug: { type: 'string', nullable: true },
										title: { type: 'string', nullable: true },
										imageUrl: { type: 'string', nullable: true },
									},
								},
							},
							sampleImageUrls: { type: 'array', items: { type: 'string' } },
						},
					},
				},
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Total results Dribbble shows, `0` when there are no results and null when it shows no total.',
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.searchJobs': () => ({
		vendorId: 'dribbble.jobs.search',
		method: 'GET',
		path: '/v1/dribbble/jobs/search',
		fields: [
			['query', 'query', 'query'],
			['specialtyIds', 'query', 'specialtyIds', 'repeat'],
			['location', 'query', 'location'],
			['anywhere', 'query', 'anywhere'],
			['fulltime', 'query', 'fulltime'],
			['freelanceOrContract', 'query', 'freelanceOrContract'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 200,
					description: 'Search text, e.g. `designer`. Up to 200 characters.',
				},
				specialtyIds: {
					type: 'array',
					maxItems: 9,
					description:
						'Specialty ids, comma-separated (`1,2`) or repeated: 1 Animation, 2 Brand / Graphic Design, 3 Illustration, 4 Leadership, 5 Mobile Design, 6 UI / Visual Design, 7 Product Design, 8 UX Design / Research, 9 Web Design.',
					items: {
						type: 'string',
						enum: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
					},
				},
				location: {
					type: 'string',
					maxLength: 200,
					description: 'Job location as text, e.g. `New York`.',
				},
				anywhere: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only jobs open to remote candidates; omit for all jobs.',
				},
				fulltime: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only full-time jobs; omit for all jobs.',
				},
				freelanceOrContract: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only freelance or contract jobs; omit for all jobs.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description:
						'Page number, 1 to 100; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`. A page past the last is an empty list with `page.hasMore` false.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				jobs: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							slug: { type: 'string', nullable: true },
							path: { type: 'string' },
							url: { type: 'string' },
							title: { type: 'string' },
							companyName: { type: 'string', nullable: true },
							companyLogoUrl: { type: 'string', nullable: true },
							location: { type: 'string', nullable: true },
							remote: { type: 'boolean' },
							featured: { type: 'boolean' },
							postedAgo: {
								type: 'string',
								nullable: true,
								description:
									'Relative posting time as displayed, e.g. `Posted 1 day ago`; null for featured listings, which have none.',
							},
						},
					},
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
	'dribbble.searchServices': () => ({
		vendorId: 'dribbble.services.search',
		method: 'GET',
		path: '/v1/dribbble/services/search',
		fields: [
			['query', 'query', 'query'],
			['categories', 'query', 'categories', 'repeat'],
			['budgetMin', 'query', 'budgetMin'],
			['budgetMax', 'query', 'budgetMax'],
			['location', 'query', 'location'],
			['minimumRating', 'query', 'minimumRating'],
			['duration', 'query', 'duration'],
			['instantCheckout', 'query', 'instantCheckout'],
			['proOnly', 'query', 'proOnly'],
			['agenciesOnly', 'query', 'agenciesOnly'],
			['respondsQuickly', 'query', 'respondsQuickly'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					maxLength: 200,
					description: 'Search text, e.g. `logo`. Up to 200 characters.',
				},
				categories: {
					type: 'array',
					maxItems: 7,
					description:
						'Category labels, comma-separated or repeated: Branding, Web Design, Illustration, App & Product Design, Animation & Motion Graphics, Typography, Print Design.',
					items: {
						type: 'string',
						enum: [
							'Branding',
							'Web Design',
							'Illustration',
							'App & Product Design',
							'Animation & Motion Graphics',
							'Typography',
							'Print Design',
						],
					},
				},
				budgetMin: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						'Minimum budget in whole US dollars, e.g. `1000`. Must not exceed `budgetMax`.',
				},
				budgetMax: {
					type: 'integer',
					minimum: 0,
					maximum: 1000000000,
					description:
						'Maximum budget in whole US dollars, e.g. `5000`. Must be at least `budgetMin`.',
				},
				location: {
					type: 'string',
					maxLength: 200,
					description: 'Designer location as text, e.g. `New York`.',
				},
				minimumRating: {
					type: 'number',
					minimum: 0,
					maximum: 5,
					description:
						'Minimum rating in whole stars from 0 to 5, e.g. `4`. Any value, including `0`, limits results to entries that have a rating.',
				},
				duration: {
					type: 'string',
					enum: ['P3D', 'P1W', 'P1M'],
					description:
						'Delivery time (`duration`): `P3D` (under 3 days), `P1W` (under a week) or `P1M` (under a month). `3d`, `1w` and `1m` are accepted too.',
				},
				instantCheckout: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only services with instant checkout; omit for all services.',
				},
				proOnly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only Pro sellers; omit for all sellers.',
				},
				agenciesOnly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only agencies; omit for all sellers.',
				},
				respondsQuickly: {
					type: 'boolean',
					description:
						'Set to `1` or `true` to return only sellers who respond quickly; omit for all sellers.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 42,
					description:
						'Page number, 1 to 42; a numeric string is accepted too. Defaults to 1. Cannot be combined with `cursor`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same operation and filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				services: { type: 'array', items: { $ref: 'dribbble.Service' } },
				total: {
					type: 'integer',
					nullable: true,
					description:
						'Total results Dribbble shows, `0` when there are no results and null when it shows no total.',
				},
				page: { $ref: 'dribbble.Page' },
			},
		},
	}),
};
export const dribbbleDefinitions: Record<string, () => unknown> = {
	'dribbble.Author': () => ({
		type: 'object',
		properties: {
			handle: { type: 'string', nullable: true },
			name: { type: 'string', nullable: true },
			userId: { type: 'integer', nullable: true },
			isPro: { type: 'boolean' },
		},
	}),
	'dribbble.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: { type: 'boolean' },
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor for the next page, for the same filters; null on the last page.',
			},
			totalPages: {
				type: 'integer',
				nullable: true,
				description:
					"Known last page, when it is known in advance (from a collection's shot count, or Dribbble's own cap); null otherwise.",
			},
		},
	}),
	'dribbble.Service': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			slug: { type: 'string', nullable: true },
			path: { type: 'string' },
			url: { type: 'string' },
			title: { type: 'string' },
			owner: { $ref: 'dribbble.Author', nullable: true },
			priceText: { type: 'string', nullable: true },
			fromPriceAmount: { type: 'integer', nullable: true },
			currency: { type: 'string', nullable: true },
			duration: {
				type: 'string',
				nullable: true,
				description:
					'Delivery duration as displayed, e.g. `1 week`; null on search cards, which do not show it.',
			},
			description: {
				type: 'string',
				nullable: true,
				description:
					'Card description; null on search cards, which do not show it.',
			},
			imageUrl: { type: 'string', nullable: true },
			imageUrls: { type: 'array', items: { type: 'string' } },
		},
	}),
};
