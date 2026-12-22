// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const threadsOperations: Record<string, () => unknown> = {
	'threads.getPost': () => ({
		vendorId: 'threads.post.get',
		method: 'GET',
		path: '/v1/threads/posts',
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
					description: 'Link to the Threads post.',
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
				post: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						shortcode: { type: 'string' },
						url: { type: 'string' },
						caption: { type: 'string', nullable: true },
						createdAt: { type: 'string' },
						isReply: { type: 'boolean' },
						replyControl: { type: 'string', nullable: true },
						unavailableReason: { type: 'string', nullable: true },
						isPaidPartnership: {
							type: 'boolean',
							description:
								'Whether the post is labelled as a paid partnership when known.',
						},
						isEdited: { type: 'boolean' },
						replyTo: { $ref: 'threads.ReplyTo' },
						linkPreview: { $ref: 'threads.LinkPreview' },
						topicTag: {
							type: 'object',
							properties: {
								id: { type: 'string', nullable: true },
								name: { type: 'string' },
							},
						},
						poll: { $ref: 'threads.Poll' },
					},
				},
				author: { $ref: 'threads.Author', nullable: true },
				metrics: { $ref: 'threads.Metric', nullable: true },
				media: { $ref: 'threads.Media', nullable: true },
				threadItems: {
					type: 'array',
					description:
						"The author's own continuation posts in this thread (self-replies), in order. Empty when there are none.",
					items: {
						type: 'object',
						description:
							"A continuation post by the same author in the post's thread.",
						properties: {
							id: { type: 'string' },
							shortcode: { type: 'string' },
							url: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: { type: 'string' },
							author: { $ref: 'threads.Author', nullable: true },
							metrics: { $ref: 'threads.Metric', nullable: true },
							media: {
								$ref: 'threads.Media',
								nullable: true,
								description:
									'Media attached to this continuation post. Empty when `trim=true`.',
							},
							isPaidPartnership: {
								type: 'boolean',
								description:
									'Whether the post is labelled as a paid partnership when known.',
							},
							isEdited: { type: 'boolean' },
							replyTo: { $ref: 'threads.ReplyTo' },
							linkPreview: { $ref: 'threads.LinkPreview' },
							topicTag: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
								},
							},
							poll: { $ref: 'threads.Poll' },
						},
					},
				},
				replies: { type: 'array', items: { $ref: 'threads.Replie' } },
				relatedPosts: { type: 'array', items: { $ref: 'threads.Replie' } },
			},
		},
	}),
	'threads.getProfile': () => ({
		vendorId: 'threads.profile.get',
		method: 'GET',
		path: '/v1/threads/profiles/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description:
						'Threads handle to look up, with or without a leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'private', 'not_found'],
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['threads'] },
						handle: { type: 'string' },
						displayName: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						verified: { type: 'boolean' },
						profileUrl: { type: 'string' },
						privateAccount: { type: 'boolean' },
						platformUserId: { type: 'string' },
						threadsOnlyUser: { type: 'boolean' },
						bioLinks: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									verified: { type: 'boolean' },
									id: { type: 'string' },
								},
							},
						},
						avatarVersions: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									url: { type: 'string' },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: { followers: { type: 'integer', nullable: true } },
				},
			},
		},
	}),
	'threads.getProfilePosts': () => ({
		vendorId: 'threads.profile.posts.list',
		method: 'GET',
		path: '/v1/threads/profiles/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['trim', 'query', 'trim'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					description: 'Threads handle whose posts should be listed.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, returns a smaller response with fewer post fields when available.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							shortcode: { type: 'string' },
							url: { type: 'string' },
							caption: { type: 'string', nullable: true },
							createdAt: { type: 'string' },
							author: {
								type: 'object',
								properties: {
									platform: { type: 'string', enum: ['threads'] },
									handle: { type: 'string' },
									platformUserId: { type: 'string' },
									avatarUrl: { type: 'string', nullable: true },
									verified: { type: 'boolean' },
									privateAccount: { type: 'boolean' },
								},
							},
							metrics: {
								type: 'object',
								properties: {
									likes: { type: 'integer' },
									replies: { type: 'integer' },
									reposts: { type: 'integer' },
									reshares: { type: 'integer' },
									quotes: { type: 'integer' },
								},
							},
							media: {
								type: 'object',
								properties: {
									images: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												width: { type: 'integer' },
												height: { type: 'integer' },
											},
										},
									},
									videos: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												url: { type: 'string' },
												width: { type: 'integer' },
												height: { type: 'integer' },
												type: { type: 'string' },
											},
										},
									},
									carousel: {
										type: 'array',
										items: {
											type: 'object',
											description:
												'One carousel item when a Threads post contains multiple media.',
											properties: {
												images: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															url: { type: 'string' },
															width: { type: 'integer' },
															height: { type: 'integer' },
														},
													},
												},
												videos: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															url: { type: 'string' },
															width: { type: 'integer' },
															height: { type: 'integer' },
															type: { type: 'string' },
														},
													},
												},
											},
										},
									},
								},
							},
							pinned: { type: 'boolean' },
							reply: { type: 'boolean' },
							isPaidPartnership: {
								type: 'boolean',
								description:
									'Whether the post is labelled as a paid partnership when known.',
							},
							isEdited: { type: 'boolean' },
							replyTo: { $ref: 'threads.ReplyTo' },
							linkPreview: { $ref: 'threads.LinkPreview' },
							topicTag: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
								},
							},
							poll: { $ref: 'threads.Poll' },
							labels: {
								$ref: 'threads.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
			},
		},
	}),
	'threads.search': () => ({
		vendorId: 'threads.search.list',
		method: 'GET',
		path: '/v1/threads/search',
		fields: [
			['query', 'query', 'query'],
			['startDate', 'query', 'startDate'],
			['endDate', 'query', 'endDate'],
			['trim', 'query', 'trim'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for public Threads posts.',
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
				trim: {
					type: 'boolean',
					description:
						'Whether to request a smaller response shape when available.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							platform: { type: 'string', enum: ['threads'] },
							url: { type: 'string', nullable: true },
							code: { type: 'string', nullable: true },
							text: { type: 'string' },
							createdAt: { type: 'string', nullable: true },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									handle: { type: 'string', nullable: true },
									displayName: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									verified: { type: 'boolean' },
									privateAccount: { type: 'boolean', nullable: true },
									profileUrl: { type: 'string', nullable: true },
								},
							},
							metrics: {
								type: 'object',
								properties: {
									likes: { type: 'integer', nullable: true },
									reposts: { type: 'integer', nullable: true },
									quotes: { type: 'integer', nullable: true },
									replies: { type: 'integer', nullable: true },
								},
							},
							media: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										type: {
											type: 'string',
											enum: ['image', 'video', 'unknown'],
										},
										url: { type: 'string' },
										width: { type: 'integer', nullable: true },
										height: { type: 'integer', nullable: true },
									},
								},
							},
							isReply: { type: 'boolean' },
							isPaidPartnership: {
								type: 'boolean',
								description:
									'Whether the post is labelled as a paid partnership when known.',
							},
							isEdited: { type: 'boolean' },
							replyTo: { $ref: 'threads.ReplyTo' },
							linkPreview: { $ref: 'threads.LinkPreview' },
							topicTag: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string' },
								},
							},
							poll: { $ref: 'threads.Poll' },
							labels: {
								$ref: 'threads.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				totalResults: { type: 'integer' },
			},
		},
	}),
	'threads.searchUsers': () => ({
		vendorId: 'threads.users.search',
		method: 'GET',
		path: '/v1/threads/users/search',
		fields: [['query', 'query', 'query']],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search query text for Threads users.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				users: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							platform: { type: 'string', enum: ['threads'] },
							handle: { type: 'string' },
							displayName: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
							verified: { type: 'boolean' },
							profileUrl: { type: 'string' },
							platformUserId: { type: 'string' },
							activeOnThreads: { type: 'boolean' },
							onboardedToThreads: { type: 'boolean' },
						},
					},
				},
				totalUsers: { type: 'integer' },
			},
		},
	}),
};
export const threadsDefinitions: Record<string, () => unknown> = {
	'threads.Author': () => ({
		type: 'object',
		properties: {
			platform: { type: 'string', enum: ['threads'] },
			platformUserId: { type: 'string' },
			handle: { type: 'string' },
			displayName: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			verified: { type: 'boolean' },
			privateAccount: { type: 'boolean' },
		},
	}),
	'threads.Label': () => ({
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
	'threads.LinkPreview': () => ({
		type: 'object',
		properties: {
			url: { type: 'string' },
			title: { type: 'string', nullable: true },
			displayUrl: { type: 'string', nullable: true },
			imageUrl: { type: 'string', nullable: true },
		},
	}),
	'threads.Media': () => ({
		type: 'object',
		properties: {
			mediaType: {
				type: 'string',
				enum: ['text', 'image', 'video', 'carousel', 'unknown'],
			},
			images: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
			videos: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: { type: 'string' },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
					},
				},
			},
			dimensions: {
				type: 'object',
				properties: { width: { type: 'integer' }, height: { type: 'integer' } },
			},
			accessibilityCaption: { type: 'string', nullable: true },
		},
	}),
	'threads.Metric': () => ({
		type: 'object',
		properties: {
			likes: { type: 'integer', nullable: true },
			views: { type: 'integer', nullable: true },
			replies: { type: 'integer', nullable: true },
			reposts: { type: 'integer', nullable: true },
			quotes: { type: 'integer', nullable: true },
			reshares: { type: 'integer', nullable: true },
		},
	}),
	'threads.Poll': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			finished: { type: 'boolean', nullable: true },
			options: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						text: { type: 'string' },
						votes: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'threads.Replie': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			shortcode: { type: 'string' },
			url: { type: 'string' },
			caption: { type: 'string', nullable: true },
			createdAt: { type: 'string' },
			author: { $ref: 'threads.Author', nullable: true },
			metrics: { $ref: 'threads.Metric', nullable: true },
			media: { $ref: 'threads.Media', nullable: true },
			isPaidPartnership: {
				type: 'boolean',
				description:
					'Whether the post is labelled as a paid partnership when known.',
			},
			isEdited: { type: 'boolean' },
			replyTo: { $ref: 'threads.ReplyTo' },
			linkPreview: { $ref: 'threads.LinkPreview' },
			topicTag: {
				type: 'object',
				properties: {
					id: { type: 'string', nullable: true },
					name: { type: 'string' },
				},
			},
			poll: { $ref: 'threads.Poll' },
		},
	}),
	'threads.ReplyTo': () => ({
		type: 'object',
		properties: {
			postId: { type: 'string', nullable: true },
			handle: {
				type: 'string',
				nullable: true,
				description:
					'Username, without a leading @, of the author being replied to when available.',
			},
			platformUserId: { type: 'string', nullable: true },
		},
	}),
};
