// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const substackOperations: Record<string, () => unknown> = {
	'substack.getNote': () => ({
		vendorId: 'substack.note.get',
		method: 'GET',
		path: '/v1/substack/notes/{noteId}',
		fields: [['noteId', 'path', 'noteId']],
		input: {
			type: 'object',
			properties: {
				noteId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'A note id as Substack displays it, e.g. `378007586`.',
				},
			},
			required: ['noteId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				note: { $ref: 'substack.Note', nullable: true },
			},
		},
	}),
	'substack.getPost': () => ({
		vendorId: 'substack.post.get',
		method: 'GET',
		path: '/v1/substack/posts/{post}',
		fields: [['post', 'path', 'post']],
		input: {
			type: 'object',
			properties: {
				post: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'A post: its numeric id (`223208969`) or its URL (`https://www.astralcodexten.com/p/...`). Post comments need the URL form.',
				},
			},
			required: ['post'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				post: { $ref: 'substack.Post', nullable: true },
				publication: { $ref: 'substack.Publication', nullable: true },
			},
		},
	}),
	'substack.getProfile': () => ({
		vendorId: 'substack.profile.get',
		method: 'GET',
		path: '/v1/substack/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^@?[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'A profile handle, e.g. `dieworkwear` or `@dieworkwear`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profile: { $ref: 'substack.Profile', nullable: true },
			},
		},
	}),
	'substack.getPublication': () => ({
		vendorId: 'substack.publication.get',
		method: 'GET',
		path: '/v1/substack/publications/{publication}',
		fields: [['publication', 'path', 'publication']],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publication: {
					$ref: 'substack.Publication',
					nullable: true,
					description:
						'The publication when `lookupStatus` is `found`; otherwise null.',
				},
			},
		},
	}),
	'substack.getPublicationFeed': () => ({
		vendorId: 'substack.publication.feed.get',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/feed',
		fields: [['publication', 'path', 'publication']],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				feed: {
					type: 'object',
					nullable: true,
					properties: {
						title: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						imageUrl: { type: 'string', nullable: true },
						generator: { type: 'string', nullable: true },
						lastBuildDate: { type: 'string', nullable: true },
						copyright: { type: 'string', nullable: true },
						language: { type: 'string', nullable: true },
						items: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									guid: { type: 'string', nullable: true },
									creator: { type: 'string', nullable: true },
									publishedAt: {
										type: 'string',
										nullable: true,
										description:
											'ISO 8601 timestamp, or null when Substack does not publish one.',
									},
									descriptionHtml: { type: 'string', nullable: true },
									description: {
										type: 'string',
										nullable: true,
										description:
											'The same description with entities decoded and HTML tags removed.',
									},
									contentHtml: { type: 'string', nullable: true },
									enclosure: {
										type: 'object',
										nullable: true,
										properties: {
											url: { type: 'string' },
											type: { type: 'string', nullable: true },
											length: { type: 'integer', nullable: true },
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
	'substack.listCategories': () => ({
		vendorId: 'substack.categories.list',
		method: 'GET',
		path: '/v1/substack/categories',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				categories: { type: 'array', items: { $ref: 'substack.Categorie' } },
				recommended: {
					type: 'object',
					nullable: true,
					description:
						'Null when the second call failed; `categories` is still served.',
					properties: {
						categoryId: { type: 'string', nullable: true },
						ranking: { type: 'string', nullable: true },
						hasMore: { type: 'boolean', nullable: true },
						categories: {
							type: 'array',
							items: { $ref: 'substack.Categorie' },
						},
						publications: {
							type: 'array',
							items: { $ref: 'substack.Publication' },
						},
						homepageFeaturedPublications: {
							type: 'array',
							items: { $ref: 'substack.Publication' },
						},
					},
				},
				recommendedUnavailable: {
					type: 'boolean',
					description:
						'True when the recommended view was temporarily unavailable, so `recommended: null` means unavailable, not empty.',
				},
			},
		},
	}),
	'substack.listCategoryPublications': () => ({
		vendorId: 'substack.categories.publications.list',
		method: 'GET',
		path: '/v1/substack/categories/{categoryId}/publications',
		fields: [
			['categoryId', 'path', 'categoryId'],
			['ranking', 'query', 'ranking'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				categoryId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 10000000 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'A numeric category id from `substack.listCategories`.',
				},
				ranking: {
					type: 'string',
					enum: ['all', 'paid', 'trending'],
					description: 'Which leaderboard to return. Default: `all`.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Page number, 0 to 100,000; twenty-five publications a page. Only pages 0 to 20 have results, so a page past 20 returns an empty list with `hasMore: false`. Default: `0`.',
				},
			},
			required: ['categoryId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				categoryId: { type: 'integer' },
				ranking: { type: 'string', enum: ['all', 'paid', 'trending'] },
				title: { type: 'string', nullable: true },
				publications: {
					type: 'array',
					items: { $ref: 'substack.Publication' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'substack.listDirectory': () => ({
		vendorId: 'substack.directory.list',
		method: 'GET',
		path: '/v1/substack/directory',
		fields: [
			['file', 'query', 'file'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				file: {
					type: 'integer',
					minimum: 1,
					maximum: 24,
					description:
						'Directory file, 1 to 24. Each file is a numbered slice of the directory, not a category. Default: `1`.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Page number form, 0 to 100,000; `limit` entries a page. Prefer `cursor` for the next page. Default: `0`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'The way to page: pass `page.nextCursor` from the previous response to get the next page. A directory cursor belongs to the file that issued it.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 5000,
					description: 'Entries to return, 1 to 5,000. Default: `1000`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				file: { type: 'integer' },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							subdomain: { type: 'string' },
							url: { type: 'string' },
							lastModified: { type: 'string', nullable: true },
						},
					},
				},
				total: { type: 'integer' },
				page: {
					type: 'object',
					properties: {
						offset: { type: 'integer' },
						limit: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'The way to the next page: pass it as `cursor`; null on the last page.',
						},
						nextOffset: {
							type: 'integer',
							nullable: true,
							description:
								'Offset form: the value to pass as `offset`; null on the last page. Prefer `nextCursor`.',
						},
					},
				},
			},
		},
	}),
	'substack.listExploreNotes': () => ({
		vendorId: 'substack.notes.explore.list',
		method: 'GET',
		path: '/v1/substack/notes/explore',
		fields: [['cursor', 'query', 'cursor']],
		input: {
			type: 'object',
			properties: {
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				items: {
					type: 'array',
					items: {
						$ref: 'substack.Item',
						description:
							'One item of a Notes, explore or top-search feed. Notes, posts and a profile block share one envelope.',
					},
				},
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listNoteReplies': () => ({
		vendorId: 'substack.note.replies.list',
		method: 'GET',
		path: '/v1/substack/notes/{noteId}/replies',
		fields: [['noteId', 'path', 'noteId']],
		input: {
			type: 'object',
			properties: {
				noteId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'A note id as Substack displays it, e.g. `378007586`.',
				},
			},
			required: ['noteId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				noteId: { type: 'integer', nullable: true },
				root: { $ref: 'substack.Note', nullable: true },
				replies: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							comment: { $ref: 'substack.Note' },
							descendantComments: {
								type: 'array',
								items: { $ref: 'substack.Note' },
							},
						},
					},
				},
				moreBranches: { type: 'integer' },
			},
		},
	}),
	'substack.listNoteRestacks': () => ({
		vendorId: 'substack.note.restacks.list',
		method: 'GET',
		path: '/v1/substack/notes/{noteId}/restacks',
		fields: [
			['noteId', 'path', 'noteId'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				noteId: {
					anyOf: [{ type: 'string' }, { type: 'integer' }],
					description: 'A note id as Substack displays it, e.g. `378007586`.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['noteId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				noteId: { type: 'integer', nullable: true },
				restacks: {
					type: 'array',
					items: {
						$ref: 'substack.Item',
						description:
							'One item of a Notes, explore or top-search feed. Notes, posts and a profile block share one envelope.',
					},
				},
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listPostComments': () => ({
		vendorId: 'substack.post.comments.list',
		method: 'GET',
		path: '/v1/substack/posts/{post}/comments',
		fields: [
			['post', 'path', 'post'],
			['sort', 'query', 'sort'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				post: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'A post: its numeric id (`223208969`) or its URL (`https://www.astralcodexten.com/p/...`). Post comments need the URL form.',
				},
				sort: {
					type: 'string',
					enum: ['best', 'oldest', 'newest'],
					description:
						'Comment order. The whole tree is returned either way. Default: `best`.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['post'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				postId: { type: 'integer', nullable: true },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							postId: { type: 'integer', nullable: true },
							publicationId: { type: 'integer', nullable: true },
							body: { type: 'string', nullable: true },
							bodyJson: {
								type: 'object',
								nullable: true,
								additionalProperties: true,
							},
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO 8601 timestamp, or null when Substack does not publish one.',
							},
							editedAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO 8601 timestamp, or null when Substack does not publish one.',
							},
							author: { $ref: 'substack.Author' },
							reactionCount: { type: 'integer', nullable: true },
							reactions: {
								type: 'object',
								additionalProperties: { type: 'number' },
							},
							restackCount: { type: 'integer', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							ancestorPath: { type: 'string', nullable: true },
							isDeleted: { type: 'boolean', nullable: true },
							isPinned: { type: 'boolean', nullable: true },
							reactorNames: { type: 'array', items: { type: 'string' } },
							attachments: {
								type: 'array',
								items: { $ref: 'substack.Attachment' },
							},
							replies: {
								type: 'array',
								nullable: true,
								items: { type: 'object', additionalProperties: true },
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
				commentsHidden: { type: 'boolean' },
				returnedCount: { type: 'integer' },
				truncated: {
					type: 'boolean',
					description:
						'True when more than 5000 comment nodes were present and the list was cut.',
				},
			},
		},
	}),
	'substack.listPostReactors': () => ({
		vendorId: 'substack.post.reactors.list',
		method: 'GET',
		path: '/v1/substack/posts/{post}/reactors',
		fields: [['post', 'path', 'post']],
		input: {
			type: 'object',
			properties: {
				post: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'A post: its numeric id (`223208969`) or its URL (`https://www.astralcodexten.com/p/...`). Post comments need the URL form.',
				},
			},
			required: ['post'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				postId: { type: 'integer', nullable: true },
				reactors: { type: 'array', items: { $ref: 'substack.Reactor' } },
				truncated: {
					type: 'boolean',
					description:
						"True when the list reached Substack's cap of 100 reactors, or when more than 5000 rows were present and the list was cut.",
				},
			},
		},
	}),
	'substack.listPostRestackers': () => ({
		vendorId: 'substack.post.restackers.list',
		method: 'GET',
		path: '/v1/substack/posts/{post}/restackers',
		fields: [['post', 'path', 'post']],
		input: {
			type: 'object',
			properties: {
				post: {
					type: 'string',
					minLength: 1,
					maxLength: 2000,
					description:
						'A post: its numeric id (`223208969`) or its URL (`https://www.astralcodexten.com/p/...`). Post comments need the URL form.',
				},
			},
			required: ['post'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				postId: { type: 'integer', nullable: true },
				restackers: { type: 'array', items: { $ref: 'substack.Reactor' } },
				truncated: {
					type: 'boolean',
					description:
						"True when the list is at or above Substack's restacker cap of 96, or when more than 5000 rows were present and the list was cut.",
				},
			},
		},
	}),
	'substack.listProfileNotes': () => ({
		vendorId: 'substack.profile.notes.list',
		method: 'GET',
		path: '/v1/substack/profiles/{handle}/notes',
		fields: [
			['handle', 'path', 'handle'],
			['type', 'query', 'type'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^@?[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'A profile handle, e.g. `dieworkwear` or `@dieworkwear`.',
				},
				type: {
					type: 'string',
					enum: ['notes', 'replies', 'all'],
					description:
						"`notes` for the person's own notes, `replies` for their replies, `all` for both. Default: `all`.",
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profileId: { type: 'integer', nullable: true },
				items: {
					type: 'array',
					items: {
						$ref: 'substack.Item',
						description:
							'One item of a Notes, explore or top-search feed. Notes, posts and a profile block share one envelope.',
					},
				},
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listProfilePosts': () => ({
		vendorId: 'substack.profile.posts.list',
		method: 'GET',
		path: '/v1/substack/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^@?[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'A profile handle, e.g. `dieworkwear` or `@dieworkwear`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Posts to return, 1 to 50. No further posts are available past this limit, so use 50 to get all that are available. Default: `12`.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profileId: { type: 'integer', nullable: true },
				posts: { type: 'array', items: { $ref: 'substack.Post' } },
				publications: {
					type: 'array',
					items: { $ref: 'substack.Publication' },
				},
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listProfileSubscriptions': () => ({
		vendorId: 'substack.profile.subscriptions.list',
		method: 'GET',
		path: '/v1/substack/profiles/{handle}/subscriptions',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					pattern: '^@?[A-Za-z0-9][A-Za-z0-9._-]*$',
					description:
						'A profile handle, e.g. `dieworkwear` or `@dieworkwear`.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				profileId: { type: 'integer', nullable: true },
				subscriptions: {
					type: 'array',
					items: { $ref: 'substack.Subscription' },
				},
				total: { type: 'integer', nullable: true },
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listPublicationPostBodies': () => ({
		vendorId: 'substack.publication.posts.bodies.list',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/posts/bodies',
		fields: [
			['publication', 'path', 'publication'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description: 'Posts to return, 1 to 50. Default: `20`.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publicationId: { type: 'integer', nullable: true },
				posts: { type: 'array', items: { $ref: 'substack.Post' } },
				page: { $ref: 'substack.Page' },
			},
		},
	}),
	'substack.listPublicationPostIndex': () => ({
		vendorId: 'substack.publication.posts.index.list',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/posts/index',
		fields: [['publication', 'path', 'publication']],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publicationId: { type: 'integer', nullable: true },
				hasSitemap: { type: 'boolean' },
				posts: { type: 'array', items: { $ref: 'substack.Post2' } },
				pages: {
					type: 'array',
					description:
						'Sitemap URLs that are not posts, such as `/archive` and `/about`.',
					items: { $ref: 'substack.Post2' },
				},
			},
		},
	}),
	'substack.listPublicationPosts': () => ({
		vendorId: 'substack.publication.posts.list',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/posts',
		fields: [
			['publication', 'path', 'publication'],
			['sort', 'query', 'sort'],
			['query', 'query', 'query'],
			['section', 'query', 'section'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
				sort: {
					type: 'string',
					enum: ['new', 'top', 'pinned'],
					description: 'Order. `oldest` is not supported. Default: `new`.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Only posts whose text matches this string.',
				},
				section: {
					type: 'integer',
					minimum: 0,
					exclusiveMinimum: true,
					description:
						"Only posts in this section id (from the publication's sections).",
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Page number, 0 to 100,000; leave it at 0 and follow `page.nextCursor`. A page above 0 is refused with a 400 because the archive pages by cursor. Default: `0`.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description:
						"Opaque cursor from the previous page's `page.nextCursor`. Omit it for the first page.",
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 23,
					description: 'Rows to return, 1 to 23. Default: `23`.',
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publicationId: { type: 'integer', nullable: true },
				posts: { type: 'array', items: { $ref: 'substack.Post' } },
				page: {
					type: 'object',
					properties: {
						offset: { type: 'integer' },
						limit: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextOffset: {
							type: 'integer',
							nullable: true,
							description:
								'Always null. Deeper offsets are no longer served; follow `nextCursor`.',
						},
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'substack.listPublicationRecommendations': () => ({
		vendorId: 'substack.publication.recommendations.list',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/recommendations',
		fields: [
			['publication', 'path', 'publication'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 99,
					description: 'Recommendations to return, 1 to 99. Default: `50`.',
				},
			},
			required: ['publication'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publicationId: { type: 'integer', nullable: true },
				recommendations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							recommendedPublicationId: { type: 'integer', nullable: true },
							recommendingPublicationId: { type: 'integer', nullable: true },
							createdAt: {
								type: 'string',
								nullable: true,
								description:
									'ISO 8601 timestamp, or null when Substack does not publish one.',
							},
							blurb: { type: 'string', nullable: true },
							publication: { $ref: 'substack.Publication', nullable: true },
						},
					},
				},
				top: {
					type: 'array',
					nullable: true,
					description:
						"Substack's ordered recommendation list; null when it was temporarily unavailable.",
					items: {
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['publication', 'list'] },
							publication: { $ref: 'substack.Publication', nullable: true },
							list: {
								type: 'object',
								nullable: true,
								additionalProperties: true,
							},
						},
					},
				},
			},
		},
	}),
	'substack.searchPodcasts': () => ({
		vendorId: 'substack.search.podcasts',
		method: 'GET',
		path: '/v1/substack/search/podcasts',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search podcast shows for.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				shows: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							title: { type: 'string', nullable: true },
							byline: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							artUrl: { type: 'string', nullable: true },
							paidEpisodeArtUrl: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							publication: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									name: { type: 'string', nullable: true },
									subdomain: { type: 'string', nullable: true },
								},
							},
							section: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'integer', nullable: true },
									slug: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: { $ref: 'substack.Page' },
				emptyIsUnverified: {
					type: 'boolean',
					description:
						'True when the list is empty but it could not be confirmed that the query has no matches.',
				},
			},
		},
	}),
	'substack.searchProfiles': () => ({
		vendorId: 'substack.search.profiles',
		method: 'GET',
		path: '/v1/substack/search/profiles',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search profiles for.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Page number, 0 to 100,000; twenty profiles a page. Only pages 0 to 3 have results, so a page past 3 returns an empty list with `hasMore: false`. Default: `0`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				profiles: {
					type: 'array',
					description:
						'Matching profiles. Their `subscriptions` array is empty here; use `profile.subscriptions.list` for the paged list.',
					items: { $ref: 'substack.Profile' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'substack.searchPublicationPosts': () => ({
		vendorId: 'substack.publication.posts.search',
		method: 'GET',
		path: '/v1/substack/publications/{publication}/posts/search',
		fields: [
			['publication', 'path', 'publication'],
			['query', 'query', 'query'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				publication: {
					type: 'string',
					minLength: 1,
					maxLength: 400,
					description:
						'A publication: its numeric id (`89120`), its Substack subdomain (`astralcodexten`), its host (`www.astralcodexten.com`) or its URL. A numeric id is refused with a 400 on the routes that need a subdomain, host or URL.',
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search for inside the publication.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 20,
					description:
						'Page number, 0 to 20; ten results a page. Default: `0`.',
				},
			},
			required: ['publication', 'query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				restrictedReason: {
					type: 'string',
					nullable: true,
					enum: ['invite_only', 'flagged', 'paid', null],
				},
				publicationId: { type: 'integer', nullable: true },
				query: { type: 'string' },
				results: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							post: { $ref: 'substack.Post' },
							highlights: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										segments: {
											type: 'array',
											items: {
												type: 'object',
												properties: {
													text: { type: 'string' },
													isHighlighted: { type: 'boolean', nullable: true },
												},
											},
										},
									},
								},
							},
						},
					},
				},
				publications: {
					type: 'array',
					items: { $ref: 'substack.Publication' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'substack.searchPublications': () => ({
		vendorId: 'substack.search.publications',
		method: 'GET',
		path: '/v1/substack/search/publications',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search publications for.',
				},
				page: {
					type: 'integer',
					nullable: true,
					minimum: 0,
					maximum: 100000,
					description:
						'Page number, 0 to 100,000; twenty publications a page. Only pages 0 to 3 have results, so a page past 3 returns an empty list with `hasMore: false`. Default: `0`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				publications: {
					type: 'array',
					items: { $ref: 'substack.Publication' },
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextPage: { type: 'integer', nullable: true },
					},
				},
				emptyIsUnverified: {
					type: 'boolean',
					description:
						'True when the list is empty but it could not be confirmed that the query has no matches. Such a response is still charged, like any other `200` answer.',
				},
			},
		},
	}),
	'substack.searchTop': () => ({
		vendorId: 'substack.search.top',
		method: 'GET',
		path: '/v1/substack/search',
		fields: [
			['query', 'query', 'query'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Text to search posts, notes and profiles for.',
				},
				cursor: {
					type: 'string',
					maxLength: 4096,
					description: "Opaque cursor from the previous page's `nextCursor`.",
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				query: { type: 'string' },
				items: {
					type: 'array',
					items: {
						$ref: 'substack.Item',
						description:
							'One item of a Notes, explore or top-search feed. Notes, posts and a profile block share one envelope.',
					},
				},
				page: { $ref: 'substack.Page' },
			},
		},
	}),
};
export const substackDefinitions: Record<string, () => unknown> = {
	'substack.Attachment': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
			imageWidth: { type: 'integer', nullable: true },
			imageHeight: { type: 'integer', nullable: true },
			explicit: { type: 'boolean', nullable: true },
			link: {
				type: 'object',
				nullable: true,
				properties: {
					url: { type: 'string', nullable: true },
					host: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					image: { type: 'string', nullable: true },
					originalImage: { type: 'string', nullable: true },
				},
			},
			postId: { type: 'integer', nullable: true },
			publicationId: { type: 'integer', nullable: true },
			reason: { type: 'string', nullable: true },
		},
	}),
	'substack.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			photoUrl: { type: 'string', nullable: true },
			badge: { $ref: 'substack.Badge', nullable: true },
			badges: { type: 'object', nullable: true, additionalProperties: true },
			bestsellerTier: { type: 'integer', nullable: true },
			primaryPublication: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					name: { type: 'string', nullable: true },
					subdomain: { type: 'string', nullable: true },
					customDomain: { type: 'string', nullable: true },
					logoUrl: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'substack.Badge': () => ({
		type: 'object',
		properties: {
			type: { type: 'string', nullable: true },
			tier: { type: 'integer', nullable: true },
			handle: { type: 'string', nullable: true },
			service: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
		},
	}),
	'substack.Categorie': () => ({
		type: 'object',
		properties: {
			id: { anyOf: [{ type: 'integer' }, { type: 'string' }] },
			name: { type: 'string', nullable: true },
			canonicalName: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			active: { type: 'boolean', nullable: true },
			rank: { type: 'integer', nullable: true },
			parentTagId: {
				anyOf: [{ type: 'integer' }, { type: 'string' }, { nullable: true }],
			},
			emoji: { type: 'string', nullable: true },
			leaderboardDescription: { type: 'string', nullable: true },
			deprecated: { type: 'boolean', nullable: true },
			type: { type: 'string', nullable: true },
			leaderboardEnabled: { type: 'boolean', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			updatedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			subcategories: {
				type: 'array',
				items: { type: 'object', additionalProperties: true },
			},
		},
	}),
	'substack.Item': () => ({
		type: 'object',
		properties: {
			type: { type: 'string', nullable: true },
			id: { type: 'string', nullable: true },
			post: { $ref: 'substack.Post', nullable: true },
			note: { $ref: 'substack.Note', nullable: true },
			publication: { $ref: 'substack.Publication', nullable: true },
			profiles: {
				type: 'array',
				nullable: true,
				items: { $ref: 'substack.Profile' },
			},
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			parentComments: {
				type: 'array',
				nullable: true,
				items: { $ref: 'substack.Note' },
			},
		},
	}),
	'substack.Note': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			body: { type: 'string', nullable: true },
			bodyJson: { type: 'object', nullable: true, additionalProperties: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			editedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			author: { $ref: 'substack.Author' },
			reactionCount: { type: 'integer', nullable: true },
			reactions: { type: 'object', additionalProperties: { type: 'number' } },
			restackCount: { type: 'integer', nullable: true },
			replyCount: { type: 'integer', nullable: true },
			language: { type: 'string', nullable: true },
			isAiGenerated: { type: 'boolean', nullable: true },
			translation: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
			},
			replyPermission: { type: 'string', nullable: true },
			ancestorPath: { type: 'string', nullable: true },
			attachments: { type: 'array', items: { $ref: 'substack.Attachment' } },
		},
	}),
	'substack.Page': () => ({
		type: 'object',
		properties: {
			hasMore: { type: 'boolean' },
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when more pages exist; null on the last page.',
			},
		},
	}),
	'substack.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			publicationId: { type: 'integer', nullable: true },
			slug: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			subtitle: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			kind: { type: 'string', nullable: true },
			audience: {
				type: 'string',
				nullable: true,
				description:
					'`everyone`, `only_paid`, `only_subscribers` or another value Substack uses.',
			},
			isPaywalled: { type: 'boolean', nullable: true },
			url: { type: 'string', nullable: true },
			publishedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			updatedAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			language: { type: 'string', nullable: true },
			bodyHtml: {
				type: 'string',
				nullable: true,
				description:
					'Full body HTML for a free post; the preview only when `bodyIsPreview` is true.',
			},
			bodyIsPreview: { type: 'boolean' },
			previewText: { type: 'string', nullable: true },
			wordCount: { type: 'integer', nullable: true },
			commentCount: { type: 'integer', nullable: true },
			replyCount: { type: 'integer', nullable: true },
			reactionCount: { type: 'integer', nullable: true },
			reactions: { type: 'object', additionalProperties: { type: 'number' } },
			restackCount: { type: 'integer', nullable: true },
			commentPermission: { type: 'string', nullable: true },
			coverImageUrl: { type: 'string', nullable: true },
			coverImageIsSquare: { type: 'boolean', nullable: true },
			coverImageIsExplicit: { type: 'boolean', nullable: true },
			isGeoblocked: { type: 'boolean', nullable: true },
			blockedCountries: { type: 'array', items: { type: 'string' } },
			liveStreamId: { type: 'string', nullable: true },
			isPublished: { type: 'boolean', nullable: true },
			isPinned: { type: 'boolean', nullable: true },
			seoTitle: { type: 'string', nullable: true },
			seoDescription: { type: 'string', nullable: true },
			socialTitle: { type: 'string', nullable: true },
			previousSlug: { type: 'string', nullable: true },
			nextSlug: { type: 'string', nullable: true },
			section: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					name: { type: 'string', nullable: true },
					slug: { type: 'string', nullable: true },
				},
			},
			tags: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string', nullable: true },
						slug: { type: 'string', nullable: true },
						hidden: { type: 'boolean', nullable: true },
					},
				},
			},
			authors: { type: 'array', items: { $ref: 'substack.Author' } },
			podcast: {
				type: 'object',
				nullable: true,
				properties: {
					episodeNumber: { type: 'integer', nullable: true },
					seasonNumber: { type: 'integer', nullable: true },
					episodeType: { type: 'string', nullable: true },
				},
			},
			audio: {
				type: 'object',
				nullable: true,
				properties: {
					url: { type: 'string', nullable: true },
					durationSeconds: { type: 'number', nullable: true },
					fileSizeBytes: { type: 'integer', nullable: true },
					mediaType: { type: 'string', nullable: true },
					episodeImageUrl: { type: 'string', nullable: true },
					items: {
						type: 'array',
						items: {
							type: 'object',
							properties: {
								postId: { type: 'integer', nullable: true },
								voiceId: { type: 'string', nullable: true },
								audioUrl: { type: 'string', nullable: true },
								type: { type: 'string', nullable: true },
								status: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
			video: {
				type: 'object',
				nullable: true,
				properties: {
					durationSeconds: { type: 'number', nullable: true },
					width: { type: 'integer', nullable: true },
					height: { type: 'integer', nullable: true },
					playbackId: { type: 'string', nullable: true },
					isMux: { type: 'boolean', nullable: true },
				},
			},
		},
	}),
	'substack.Post2': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			kind: { type: 'string', enum: ['post', 'page'] },
			slug: { type: 'string', nullable: true },
			lastModified: { type: 'string', nullable: true },
			changeFrequency: { type: 'string', nullable: true },
		},
	}),
	'substack.Profile': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			slug: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			photoUrl: { type: 'string', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			isDisabled: { type: 'boolean', nullable: true },
			followerCount: { type: 'integer', nullable: true },
			subscriberCount: { type: 'integer', nullable: true },
			subscriberCountLabel: { type: 'string', nullable: true },
			roughFreeSubscribers: { type: 'string', nullable: true },
			roughFreeSubscribersInt: { type: 'integer', nullable: true },
			roughSubscribers: { type: 'string', nullable: true },
			roughSubscribersInt: { type: 'integer', nullable: true },
			badges: { type: 'object', nullable: true, additionalProperties: true },
			bestsellerTier: { type: 'integer', nullable: true },
			leaderboard: {
				type: 'object',
				nullable: true,
				properties: {
					category: { type: 'string', nullable: true },
					rank: { type: 'integer', nullable: true },
					ranking: { type: 'string', nullable: true },
					publicationId: { type: 'integer', nullable: true },
					publicationName: { type: 'string', nullable: true },
				},
			},
			links: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						value: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						type: { type: 'string', nullable: true },
						label: { type: 'string', nullable: true },
					},
				},
			},
			publicationUrl: { type: 'string', nullable: true },
			hasNotes: { type: 'boolean', nullable: true },
			hasGuestPost: { type: 'boolean', nullable: true },
			hasLikes: { type: 'boolean', nullable: true },
			hasPosts: { type: 'boolean', nullable: true },
			recommendationCount: { type: 'integer', nullable: true },
			primaryPublication: { $ref: 'substack.Publication', nullable: true },
			publications: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						role: { type: 'string', nullable: true },
						public: { type: 'boolean', nullable: true },
						isPrimary: { type: 'boolean', nullable: true },
						publication: { $ref: 'substack.Publication' },
					},
				},
			},
			subscriptions: {
				type: 'array',
				items: { $ref: 'substack.Subscription' },
			},
			subscriptionCount: { type: 'integer', nullable: true },
			subscriptionsTruncated: { type: 'boolean', nullable: true },
		},
	}),
	'substack.Publication': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			subdomain: { type: 'string', nullable: true },
			customDomain: { type: 'string', nullable: true },
			apexDomain: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			host: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			language: { type: 'string', nullable: true },
			kind: { type: 'string', nullable: true },
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			firstPostAt: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			hasPosts: { type: 'boolean', nullable: true },
			isExplicit: { type: 'boolean', nullable: true },
			isInviteOnly: { type: 'boolean', nullable: true },
			isFlagged: { type: 'boolean', nullable: true },
			noIndex: { type: 'boolean', nullable: true },
			isOnSubstack: { type: 'boolean', nullable: true },
			commentsEnabled: { type: 'boolean', nullable: true },
			notesEnabled: { type: 'boolean', nullable: true },
			defaultCommentSort: { type: 'string', nullable: true },
			annualDisabled: { type: 'boolean', nullable: true },
			monthlyDisabled: { type: 'boolean', nullable: true },
			paymentsState: { type: 'string', nullable: true },
			freeTrialEnabled: { type: 'boolean', nullable: true },
			pausedUntil: {
				type: 'string',
				nullable: true,
				description:
					'ISO 8601 timestamp, or null when Substack does not publish one.',
			},
			emailBannerUrl: { type: 'string', nullable: true },
			copyright: { type: 'string', nullable: true },
			logoUrl: { type: 'string', nullable: true },
			wideLogoUrl: { type: 'string', nullable: true },
			coverImageUrl: { type: 'string', nullable: true },
			foundingPlanName: { type: 'string', nullable: true },
			hasRecommendations: { type: 'boolean', nullable: true },
			benefits: {
				type: 'object',
				properties: {
					free: { type: 'array', items: { type: 'string' } },
					paid: { type: 'array', items: { type: 'string' } },
					founding: { type: 'array', items: { type: 'string' } },
				},
			},
			author: { $ref: 'substack.Author' },
			audience: {
				type: 'object',
				description:
					'Approximate audience figures the publication prints. These are bands, not counts.',
				properties: {
					paidLabel: { type: 'string', nullable: true },
					paidOrderOfMagnitude: { type: 'integer', nullable: true },
					totalLabel: { type: 'string', nullable: true },
					totalOrderOfMagnitude: { type: 'integer', nullable: true },
					freeLabel: { type: 'string', nullable: true },
					freeShort: { type: 'string', nullable: true },
					chatMembersLabel: { type: 'string', nullable: true },
				},
			},
			contributors: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string', nullable: true },
						handle: { type: 'string', nullable: true },
						role: { type: 'string', nullable: true },
						owner: { type: 'boolean', nullable: true },
						photoUrl: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						badge: { $ref: 'substack.Badge', nullable: true },
						bestsellerTier: { type: 'integer', nullable: true },
					},
				},
			},
			sections: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						slug: { type: 'string', nullable: true },
						isPodcast: { type: 'boolean', nullable: true },
						isLive: { type: 'boolean', nullable: true },
						isDefaultOn: { type: 'boolean', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						coverImageUrl: { type: 'string', nullable: true },
						hideFromNavbar: { type: 'boolean', nullable: true },
						hidePostsFromPubListings: {
							type: 'boolean',
							nullable: true,
							description:
								"Whether the section's posts are hidden from publication lists.",
						},
					},
				},
			},
			links: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'integer', nullable: true },
						url: { type: 'string' },
						platform: {
							type: 'string',
							nullable: true,
							description:
								'`apple_podcasts`, `spotify`, `youtube` or another label Substack uses.',
						},
						sectionId: { type: 'integer', nullable: true },
					},
				},
			},
			plans: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						id: { type: 'string', nullable: true },
						nickname: { type: 'string', nullable: true },
						amount: { type: 'integer', nullable: true },
						currency: { type: 'string', nullable: true },
						interval: { type: 'string', nullable: true },
						intervalCount: { type: 'integer', nullable: true },
						active: { type: 'boolean', nullable: true },
						founding: { type: 'boolean' },
					},
				},
			},
			podcast: {
				type: 'object',
				properties: {
					exists: { type: 'boolean', nullable: true },
					hasFreeEpisodes: { type: 'boolean', nullable: true },
					hasPaidEpisodes: { type: 'boolean', nullable: true },
					artUrl: { type: 'string', nullable: true },
					byline: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					feedUrl: { type: 'string', nullable: true },
					title: { type: 'string', nullable: true },
					paidEpisodeArtUrl: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'substack.Reactor': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			photoUrl: { type: 'string', nullable: true },
			bestsellerTier: { type: 'integer', nullable: true },
			badges: { type: 'object', nullable: true, additionalProperties: true },
			primaryPublication: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer' },
					name: { type: 'string', nullable: true },
					subdomain: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'substack.Subscription': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			visibility: { type: 'string', nullable: true },
			membershipState: { type: 'string', nullable: true },
			type: { type: 'string', nullable: true },
			isFounding: { type: 'boolean', nullable: true },
			publication: { $ref: 'substack.Publication' },
		},
	}),
};
