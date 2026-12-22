// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const devToOperations: Record<string, () => unknown> = {
	'devTo.getArticle': () => ({
		vendorId: 'dev_to.article.get',
		method: 'GET',
		path: '/v1/dev-to/article',
		fields: [
			['id', 'query', 'id'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric post id.',
				},
				url: {
					type: 'string',
					maxLength: 500,
					description:
						'Dev.to article URL, e.g. `https://dev.to/devteam/top-7-featured-dev-posts-of-the-week-cio`.',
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
						'`not_found` when the post does not exist, was deleted, or is unpublished.',
				},
				article: {
					type: 'object',
					nullable: true,
					description:
						'The post when `lookupStatus` is `found`; otherwise null. Includes posts that Dev.to does not list publicly.',
					properties: {
						id: { type: 'integer' },
						url: { type: 'string' },
						slug: { type: 'string' },
						title: { type: 'string' },
						description: { type: 'string', nullable: true },
						tags: { type: 'array', items: { type: 'string' } },
						language: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						republishedAt: {
							type: 'string',
							nullable: true,
							description:
								'The later time the post was published again, or null when it matches `publishedAt`.',
						},
						createdAt: {
							type: 'string',
							nullable: true,
							description:
								'When the draft was first created (ISO-8601). Can be earlier than `publishedAt`.',
						},
						editedAt: { type: 'string', nullable: true },
						crosspostedAt: { type: 'string', nullable: true },
						lastCommentAt: { type: 'string', nullable: true },
						readingTimeMinutes: { type: 'integer', nullable: true },
						reactionsCount: { type: 'integer' },
						commentsCount: { type: 'integer' },
						coverImage: { type: 'string', nullable: true },
						socialImage: { type: 'string', nullable: true },
						canonicalUrl: {
							type: 'string',
							nullable: true,
							description:
								"Canonical URL. Points to the author's own site for cross-posts.",
						},
						seriesId: { type: 'integer', nullable: true },
						communityId: { type: 'integer', nullable: true },
						aiDisclosure: {
							type: 'string',
							nullable: true,
							description:
								"The author's AI disclosure: `not_disclosed`, `no_ai`, `some_ai` or `fully_autonomous`.",
						},
						flareTag: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string' },
								backgroundColor: { type: 'string', nullable: true },
								textColor: { type: 'string', nullable: true },
							},
						},
						author: { $ref: 'devTo.Author' },
						organization: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string', nullable: true },
								username: { type: 'string' },
								avatarUrl: { type: 'string', nullable: true },
							},
						},
						bodyHtml: { type: 'string' },
						bodyMarkdown: {
							type: 'string',
							nullable: true,
							description:
								'Post body as Markdown, including any front matter the author wrote.',
						},
					},
				},
			},
		},
	}),
	'devTo.getArticleDetails': () => ({
		vendorId: 'dev_to.article.details.get',
		method: 'GET',
		path: '/v1/dev-to/article/details',
		fields: [
			['id', 'query', 'id'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric post id.',
				},
				url: {
					type: 'string',
					maxLength: 500,
					description:
						'Dev.to article URL, e.g. `https://dev.to/devteam/top-7-featured-dev-posts-of-the-week-cio`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				listedOnSite: {
					type: 'boolean',
					nullable: true,
					description:
						'False when the post exists but Dev.to does not list it publicly, true when it is public, null when not found. The post data is still returned by the post and comment endpoints.',
				},
				details: {
					type: 'object',
					nullable: true,
					properties: {
						articleId: { type: 'integer', nullable: true },
						url: { type: 'string' },
						isPublished: { type: 'boolean', nullable: true },
						isScheduled: { type: 'boolean', nullable: true },
						coAuthorIds: { type: 'array', items: { type: 'integer' } },
						series: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer', nullable: true },
								title: { type: 'string' },
								url: { type: 'string', nullable: true },
								partsCount: { type: 'integer', nullable: true },
								parts: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											position: { type: 'integer' },
											title: { type: 'string' },
											url: { type: 'string' },
										},
									},
								},
							},
						},
						commentsOnPage: {
							type: 'array',
							description:
								'Comments shown under the post, with the numeric ids and reaction counts the comment lists do not carry.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									numericId: { type: 'integer' },
									reactionsCount: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'devTo.getComment': () => ({
		vendorId: 'dev_to.comment.get',
		method: 'GET',
		path: '/v1/dev-to/comment',
		fields: [['id', 'query', 'id']],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'string', pattern: '^[a-z0-9]{1,12}$' },
						{ type: 'integer' },
					],
					description:
						'Comment id, the short code in comment URLs (`https://dev.to/ben/comment/3jnm7`). A comment URL is also accepted.',
				},
			},
			required: ['id'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				comment: {
					type: 'object',
					nullable: true,
					properties: {
						id: {
							type: 'string',
							description:
								'Comment id, the short code used in comment URLs (`https://dev.to/{username}/comment/{id}`).',
						},
						parentId: {
							type: 'string',
							nullable: true,
							description:
								'Always null for a single comment lookup: the response does not say which comment this one replies to. Use `/v1/dev-to/article/comments` for its position in the full thread.',
						},
						depth: {
							type: 'integer',
							nullable: true,
							description:
								'Always null for a single comment lookup: the response does not say how deep this comment sits in the full thread. Use `/v1/dev-to/article/comments` for its position in the full thread.',
						},
						createdAt: { type: 'string', nullable: true },
						bodyHtml: { type: 'string' },
						aiDisclosure: { type: 'string', nullable: true },
						author: { $ref: 'devTo.Author', nullable: true },
					},
				},
				replies: {
					type: 'array',
					description:
						'Replies under the comment, in reading order. `depth` counts from the requested comment, so a direct reply has depth 1; `parentId` is the comment it answers.',
					items: { $ref: 'devTo.Replie' },
				},
			},
		},
	}),
	'devTo.getOrganization': () => ({
		vendorId: 'dev_to.organization.get',
		method: 'GET',
		path: '/v1/dev-to/organization',
		fields: [['username', 'query', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[a-z0-9_][a-z0-9_-]{0,39}$',
					description:
						'Dev.to organization username, e.g. `devteam`. An organization page URL is also accepted.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				organization: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						username: { type: 'string' },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						tagline: { type: 'string', nullable: true },
						techStack: { type: 'string', nullable: true },
						story: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						websiteUrl: { type: 'string', nullable: true },
						twitterUsername: { type: 'string', nullable: true },
						githubUsername: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						joinedAt: { type: 'string', nullable: true },
						postsPublished: {
							type: 'integer',
							nullable: true,
							description:
								'Posts published under the organization. Null when the count is not available.',
						},
						memberCount: { type: 'integer', nullable: true },
						isVerified: {
							type: 'boolean',
							nullable: true,
							description:
								'Whether Dev.to marks the organization as verified. Null when this is not available.',
						},
						contactEmail: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'devTo.getPodcastEpisode': () => ({
		vendorId: 'dev_to.podcast.episode.get',
		method: 'GET',
		path: '/v1/dev-to/podcast/episode',
		fields: [['path', 'query', 'path']],
		input: {
			type: 'object',
			properties: {
				path: {
					type: 'string',
					maxLength: 500,
					description:
						'Episode path, e.g. `/codenewbie/s27e8-learning-ai-matt-eland`. The episode URL is also accepted.',
				},
			},
			required: ['path'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				episode: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						title: { type: 'string' },
						url: { type: 'string' },
						imageUrl: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
						audioUrl: { type: 'string', nullable: true },
						descriptionHtml: { type: 'string', nullable: true },
						podcast: {
							type: 'object',
							properties: {
								slug: { type: 'string' },
								title: { type: 'string', nullable: true },
								imageUrl: { type: 'string', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'devTo.getTag': () => ({
		vendorId: 'dev_to.tag.get',
		method: 'GET',
		path: '/v1/dev-to/tag',
		fields: [['name', 'query', 'name']],
		input: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					pattern: '^[a-z0-9_-]{1,64}$',
					description: 'Tag name, e.g. `javascript`.',
				},
			},
			required: ['name'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				tag: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						summary: { type: 'string', nullable: true },
						backgroundColor: { type: 'string', nullable: true },
						textColor: { type: 'string', nullable: true },
						logoUrl: { type: 'string', nullable: true },
						guidelinesHtml: {
							type: 'string',
							nullable: true,
							description:
								"The tag's submission guidelines as HTML, or null when it has none.",
						},
						aboutHtml: { type: 'string', nullable: true },
						lastPage: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'devTo.getTrend': () => ({
		vendorId: 'dev_to.trend.get',
		method: 'GET',
		path: '/v1/dev-to/trend',
		fields: [
			['id', 'query', 'id'],
			['slug', 'query', 'slug'],
			['include', 'query', 'include'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric trend id.',
				},
				slug: {
					type: 'string',
					pattern: '^[a-z0-9][a-z0-9-]{0,199}$',
					description:
						'Trend slug to look up, e.g. `ghost-in-the-machine-ai-legacy-code`.',
				},
				include: {
					type: 'string',
					enum: ['articles'],
					description:
						"`articles` adds a page of the trend's posts (`page` and `limit` apply to them).",
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				trend: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer' },
						name: { type: 'string' },
						slug: { type: 'string' },
						description: { type: 'string', nullable: true },
						keyQuestions: { type: 'array', items: { type: 'string' } },
						score: { type: 'number', nullable: true },
						articlesCount: { type: 'integer', nullable: true },
						coverImage: { type: 'string', nullable: true },
						firstObservedAt: { type: 'string', nullable: true },
						lastObservedAt: { type: 'string', nullable: true },
						topArticles: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer' },
									title: { type: 'string' },
									slug: { type: 'string' },
									score: { type: 'number', nullable: true },
									publishedAt: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				articles: {
					type: 'array',
					nullable: true,
					description:
						"A page of the trend's posts when `include=articles` was sent; otherwise null.",
					items: { $ref: 'devTo.Article' },
				},
				page: { $ref: 'devTo.Page', nullable: true },
			},
		},
	}),
	'devTo.getUser': () => ({
		vendorId: 'dev_to.user.get',
		method: 'GET',
		path: '/v1/dev-to/user',
		fields: [
			['username', 'query', 'username'],
			['id', 'query', 'id'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[a-z0-9_][a-z0-9_-]{0,39}$',
					description:
						'Dev.to username, e.g. `ben`. A profile URL such as https://dev.to/ben is also accepted.',
				},
				id: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric user id.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				user: {
					$ref: 'devTo.User',
					nullable: true,
					description:
						'The user when found; otherwise null. Includes users whose profile Dev.to does not list publicly.',
				},
			},
		},
	}),
	'devTo.getUserProfile': () => ({
		vendorId: 'dev_to.user.profile.get',
		method: 'GET',
		path: '/v1/dev-to/user/profile',
		fields: [['username', 'query', 'username']],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[a-z0-9_][a-z0-9_-]{0,39}$',
					description:
						'Dev.to username, e.g. `ben`. A profile URL such as https://dev.to/ben is also accepted.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				listedOnSite: {
					type: 'boolean',
					nullable: true,
					description:
						'False when the user exists but Dev.to does not list the profile publicly. Only the basic fields are filled then. Null when not found.',
				},
				profile: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						username: { type: 'string' },
						name: { type: 'string', nullable: true },
						bio: { type: 'string', nullable: true },
						location: { type: 'string', nullable: true },
						avatarUrl: { type: 'string', nullable: true },
						joinedAt: { type: 'string', nullable: true },
						pronouns: { type: 'string', nullable: true },
						work: { type: 'string', nullable: true },
						education: { type: 'string', nullable: true },
						skills: { type: 'string', nullable: true },
						currentlyLearning: { type: 'string', nullable: true },
						currentlyHackingOn: { type: 'string', nullable: true },
						availableFor: { type: 'string', nullable: true },
						postsPublished: { type: 'integer', nullable: true },
						commentsWritten: { type: 'integer', nullable: true },
						tagsFollowed: { type: 'integer', nullable: true },
						isSubscriber: { type: 'boolean' },
						isCommunityCurator: { type: 'boolean' },
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string' },
									url: { type: 'string' },
								},
							},
						},
						organizations: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									username: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
						},
						githubRepositories: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									url: { type: 'string' },
									description: { type: 'string', nullable: true },
									language: { type: 'string', nullable: true },
									stars: { type: 'integer', nullable: true },
								},
							},
						},
						badges: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									title: { type: 'string' },
									timesAwarded: { type: 'integer' },
									description: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
						pinnedPosts: {
							type: 'array',
							description:
								'Posts the user pinned to the top of the profile, in the order shown. Empty when none are pinned.',
							items: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									title: { type: 'string' },
									url: { type: 'string' },
									publishedAt: { type: 'string', nullable: true },
									tags: { type: 'array', items: { type: 'string' } },
									reactionsCount: { type: 'integer', nullable: true },
									commentsCount: { type: 'integer', nullable: true },
									readingTimeMinutes: { type: 'integer', nullable: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'devTo.listArticleComments': () => ({
		vendorId: 'dev_to.article.comments.list',
		method: 'GET',
		path: '/v1/dev-to/article/comments',
		fields: [
			['articleId', 'query', 'articleId'],
			['podcastEpisodeId', 'query', 'podcastEpisodeId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				articleId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric post id.',
				},
				podcastEpisodeId: {
					anyOf: [
						{ type: 'integer', minimum: 1, maximum: 9007199254740991 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description: 'Numeric podcast episode id.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page of top-level comments (1-1000). Replies come with their comment. Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Top-level comments per page (1-1000). Default: 30. Replies are not counted.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				comments: {
					type: 'array',
					description:
						'Comments in reading order: each top-level comment followed by its replies. Use `parentId` and `depth` to rebuild the tree. Empty both for a post with no comments and for an id that does not exist; for a post, look it up to tell them apart.',
					items: { $ref: 'devTo.Replie' },
				},
				topLevelCount: { type: 'integer' },
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listArticles': () => ({
		vendorId: 'dev_to.articles.list',
		method: 'GET',
		path: '/v1/dev-to/articles',
		fields: [
			['sort', 'query', 'sort'],
			['tag', 'query', 'tag'],
			['username', 'query', 'username'],
			['top', 'query', 'top'],
			['state', 'query', 'state'],
			['seriesId', 'query', 'seriesId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				sort: {
					type: 'string',
					enum: ['popular', 'latest'],
					description:
						'`popular` (default) ranks the feed by recent engagement; `latest` is strictly newest first. Only for the unfiltered feed.',
				},
				tag: {
					type: 'string',
					pattern: '^[a-z0-9_-]{1,64}$',
					description:
						'Posts with this one tag, e.g. `javascript`. Can be combined with `top`.',
				},
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[a-z0-9_][a-z0-9_-]{0,39}$',
					description:
						'Posts by this user or organization, newest first. Cannot be combined with other filters.',
				},
				top: {
					type: 'integer',
					minimum: 1,
					maximum: 3650,
					description:
						'Most-reacted posts of the last N days. Can be combined with `tag`.',
				},
				state: {
					type: 'string',
					enum: ['fresh', 'rising'],
					description:
						'`fresh` is posts with no reactions yet; `rising` is posts gaining reactions quickly. Cannot be combined with other filters.',
				},
				seriesId: {
					anyOf: [
						{ type: 'integer', minimum: 1 },
						{ type: 'string', pattern: '^\\d+$' },
					],
					description:
						'Parts of this series, oldest first (the `seriesId` of a post). Cannot be combined with other filters.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. Live feeds move as posts are published, so a later page can repeat rows from an earlier one; dedupe by `id`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				articles: { type: 'array', items: { $ref: 'devTo.Article' } },
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listCommunities': () => ({
		vendorId: 'dev_to.communities.list',
		method: 'GET',
		path: '/v1/dev-to/communities',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				communities: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							name: { type: 'string' },
							domain: { type: 'string' },
							description: { type: 'string', nullable: true },
							isRoot: { type: 'boolean', nullable: true },
							logoUrl: { type: 'string', nullable: true },
							coverImageUrl: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'devTo.listEvents': () => ({
		vendorId: 'dev_to.events.list',
		method: 'GET',
		path: '/v1/dev-to/events',
		fields: [['type', 'query', 'type']],
		input: {
			type: 'object',
			properties: {
				type: {
					type: 'string',
					enum: ['challenge', 'live_stream', 'takeover', 'other'],
					description:
						'Only events of this type. Omit for events of every type.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				events: {
					type: 'array',
					description:
						"Events, past and upcoming, as Dev.to lists them (all in one response). When Dev.to's event list is unavailable, only upcoming and live events, from its events page: then creation, update and broadcast-end times are null and tags hold at…",
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							type: {
								type: 'string',
								description:
									'Event type: `challenge`, `live_stream`, `takeover` or `other`.',
							},
							slug: { type: 'string', nullable: true },
							variationSlug: { type: 'string', nullable: true },
							startsAt: { type: 'string', nullable: true },
							endsAt: { type: 'string', nullable: true },
							broadcastEndedAt: { type: 'string', nullable: true },
							streamUrl: { type: 'string', nullable: true },
							chatUrl: { type: 'string', nullable: true },
							details: { type: 'string', nullable: true },
							coverImage: { type: 'string', nullable: true },
							backgroundColor: { type: 'string', nullable: true },
							tags: { type: 'array', items: { type: 'string' } },
							createdAt: { type: 'string', nullable: true },
							updatedAt: { type: 'string', nullable: true },
						},
					},
				},
				total: { type: 'integer' },
			},
		},
	}),
	'devTo.listFeed': () => ({
		vendorId: 'dev_to.feed.home.list',
		method: 'GET',
		path: '/v1/dev-to/feed',
		fields: [
			['window', 'query', 'window'],
			['page', 'query', 'page'],
		],
		input: {
			type: 'object',
			properties: {
				window: {
					type: 'string',
					enum: ['home', 'latest', 'week', 'month', 'year', 'infinity'],
					description:
						'Which feed: `home` (the front page, default), `latest`, or the most popular of the past `week`, `month`, `year` or `infinity` (all time).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 2000,
					description:
						'Page number (1-2000). Default: 1. Live feeds move as posts are published, so a later page can repeat rows from an earlier one; dedupe by `id`.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				window: { type: 'string' },
				cards: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							url: { type: 'string' },
							slug: { type: 'string' },
							title: { type: 'string' },
							tags: { type: 'array', items: { type: 'string' } },
							publishedAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							readingTimeMinutes: { type: 'integer', nullable: true },
							reactionsCount: { type: 'integer' },
							commentsCount: { type: 'integer' },
							coverImage: { type: 'string', nullable: true },
							videoUrl: { type: 'string', nullable: true },
							communityId: { type: 'integer', nullable: true },
							aiDisclosure: { type: 'string', nullable: true },
							isPinned: { type: 'boolean' },
							experienceLevel: {
								type: 'number',
								nullable: true,
								description:
									'Reading level readers voted, 1 (beginner) to 10 (advanced), or null.',
							},
							experienceLevelVotes: { type: 'integer', nullable: true },
							contextNote: { type: 'string', nullable: true },
							flareTag: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string' },
									backgroundColor: { type: 'string', nullable: true },
									textColor: { type: 'string', nullable: true },
								},
							},
							author: {
								type: 'object',
								properties: {
									id: { type: 'integer', nullable: true },
									username: { type: 'string' },
									name: { type: 'string', nullable: true },
									avatarUrl: { type: 'string', nullable: true },
									isSubscriber: { type: 'boolean' },
									isCommunityCurator: { type: 'boolean' },
								},
							},
							organization: {
								type: 'object',
								nullable: true,
								properties: {
									name: { type: 'string', nullable: true },
									username: { type: 'string' },
									avatarUrl: { type: 'string', nullable: true },
									id: { type: 'integer', nullable: true },
								},
							},
							topComments: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										commentId: { type: 'integer' },
										id: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
										createdAt: { type: 'string', nullable: true },
										bodyHtml: { type: 'string' },
										author: {
											type: 'object',
											properties: {
												id: { type: 'integer', nullable: true },
												username: { type: 'string' },
												name: { type: 'string', nullable: true },
												avatarUrl: { type: 'string', nullable: true },
											},
										},
									},
								},
							},
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listOrganizationMembers': () => ({
		vendorId: 'dev_to.organization.members.list',
		method: 'GET',
		path: '/v1/dev-to/organization/members',
		fields: [
			['username', 'query', 'username'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				username: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					pattern: '^[a-z0-9_][a-z0-9_-]{0,39}$',
					description:
						'Dev.to organization username, e.g. `devteam`. An organization page URL is also accepted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: ['username'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the organization does not exist; the list is then empty.',
				},
				members: { type: 'array', items: { $ref: 'devTo.User' } },
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listOrganizations': () => ({
		vendorId: 'dev_to.organizations.list',
		method: 'GET',
		path: '/v1/dev-to/organizations',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				organizations: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							username: { type: 'string' },
							name: { type: 'string', nullable: true },
							description: { type: 'string', nullable: true },
							tagline: { type: 'string', nullable: true },
							websiteUrl: { type: 'string', nullable: true },
							avatarUrl: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listPodcastEpisodes': () => ({
		vendorId: 'dev_to.podcast.episodes.list',
		method: 'GET',
		path: '/v1/dev-to/podcast/episodes',
		fields: [
			['podcast', 'query', 'podcast'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				podcast: {
					type: 'string',
					pattern: '^[a-z0-9_.-]{1,100}$',
					description: 'Podcast slug, e.g. `codenewbie`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: ['podcast'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'`not_found` when the podcast does not exist; the list is then empty.',
				},
				episodes: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							path: { type: 'string' },
							url: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							podcast: {
								type: 'object',
								properties: {
									slug: { type: 'string' },
									title: { type: 'string', nullable: true },
									imageUrl: { type: 'string', nullable: true },
								},
							},
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listTags': () => ({
		vendorId: 'dev_to.tags.list',
		method: 'GET',
		path: '/v1/dev-to/tags',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				tags: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							summary: { type: 'string', nullable: true },
							backgroundColor: { type: 'string', nullable: true },
							textColor: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listTrends': () => ({
		vendorId: 'dev_to.trends.list',
		method: 'GET',
		path: '/v1/dev-to/trends',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				trends: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							name: { type: 'string' },
							slug: { type: 'string' },
							description: { type: 'string', nullable: true },
							keyQuestions: { type: 'array', items: { type: 'string' } },
							score: { type: 'number', nullable: true },
							articlesCount: { type: 'integer', nullable: true },
							coverImage: { type: 'string', nullable: true },
							firstObservedAt: { type: 'string', nullable: true },
							lastObservedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.listVideos': () => ({
		vendorId: 'dev_to.videos.list',
		method: 'GET',
		path: '/v1/dev-to/videos',
		fields: [
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. Live feeds move as posts are published, so a later page can repeat rows from an earlier one; dedupe by `id`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string' },
							path: { type: 'string' },
							url: { type: 'string' },
							videoUrl: {
								type: 'string',
								nullable: true,
								description:
									"The video's own URL (usually YouTube), when the post lists one.",
							},
							embedUrl: { type: 'string', nullable: true },
							authorId: { type: 'integer', nullable: true },
							authorName: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
	'devTo.searchArticles': () => ({
		vendorId: 'dev_to.articles.search',
		method: 'GET',
		path: '/v1/dev-to/articles/search',
		fields: [
			['query', 'query', 'query'],
			['top', 'query', 'top'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 300,
					description: 'Search text. Matches post titles, tags and bodies.',
				},
				top: {
					type: 'integer',
					minimum: 1,
					maximum: 3650,
					description: 'Only posts from the last N days.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Page number (1-1000). Default: 1. Live feeds move as posts are published, so a later page can repeat rows from an earlier one; dedupe by `id`.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 1000,
					description:
						'Rows per page (1-1000). Default: 30. A page is the same price at any size.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				query: { type: 'string' },
				articles: { type: 'array', items: { $ref: 'devTo.Article' } },
				page: {
					$ref: 'devTo.Page',
					description:
						'Pagination state for the current page. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
				},
			},
		},
	}),
};
export const devToDefinitions: Record<string, () => unknown> = {
	'devTo.Article': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			url: { type: 'string' },
			slug: { type: 'string' },
			title: { type: 'string' },
			description: { type: 'string', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			language: { type: 'string', nullable: true },
			publishedAt: { type: 'string', nullable: true },
			republishedAt: {
				type: 'string',
				nullable: true,
				description:
					'The later time the post was published again, or null when it matches `publishedAt`.',
			},
			createdAt: {
				type: 'string',
				nullable: true,
				description:
					'When the draft was first created (ISO-8601). Can be earlier than `publishedAt`.',
			},
			editedAt: { type: 'string', nullable: true },
			crosspostedAt: { type: 'string', nullable: true },
			lastCommentAt: { type: 'string', nullable: true },
			readingTimeMinutes: { type: 'integer', nullable: true },
			reactionsCount: { type: 'integer' },
			commentsCount: { type: 'integer' },
			coverImage: { type: 'string', nullable: true },
			socialImage: { type: 'string', nullable: true },
			canonicalUrl: {
				type: 'string',
				nullable: true,
				description:
					"Canonical URL. Points to the author's own site for cross-posts.",
			},
			seriesId: { type: 'integer', nullable: true },
			communityId: { type: 'integer', nullable: true },
			aiDisclosure: {
				type: 'string',
				nullable: true,
				description:
					"The author's AI disclosure: `not_disclosed`, `no_ai`, `some_ai` or `fully_autonomous`.",
			},
			flareTag: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string' },
					backgroundColor: { type: 'string', nullable: true },
					textColor: { type: 'string', nullable: true },
				},
			},
			author: { $ref: 'devTo.Author' },
			organization: {
				type: 'object',
				nullable: true,
				properties: {
					name: { type: 'string', nullable: true },
					username: { type: 'string' },
					avatarUrl: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'devTo.Author': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			username: { type: 'string' },
			name: { type: 'string', nullable: true },
			avatarUrl: { type: 'string', nullable: true },
			websiteUrl: { type: 'string', nullable: true },
			twitterUsername: { type: 'string', nullable: true },
			githubUsername: { type: 'string', nullable: true },
		},
	}),
	'devTo.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			hasMore: {
				type: 'boolean',
				description:
					'Whether another page is available. A full page may be followed by an empty page when the list ends exactly at a page boundary.',
			},
			nextPage: {
				type: 'integer',
				nullable: true,
				description:
					'Next page number when more pages exist; null on the last page.',
			},
		},
	}),
	'devTo.Replie': () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'Comment id, the short code used in comment URLs (`https://dev.to/{username}/comment/{id}`).',
			},
			parentId: { type: 'string', nullable: true },
			depth: { type: 'integer' },
			createdAt: { type: 'string', nullable: true },
			bodyHtml: { type: 'string' },
			aiDisclosure: { type: 'string', nullable: true },
			author: { $ref: 'devTo.Author', nullable: true },
		},
	}),
	'devTo.User': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			username: { type: 'string' },
			name: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			location: { type: 'string', nullable: true },
			websiteUrl: { type: 'string', nullable: true },
			twitterUsername: { type: 'string', nullable: true },
			githubUsername: { type: 'string', nullable: true },
			joinedOn: {
				type: 'string',
				nullable: true,
				description:
					'Date the user joined (YYYY-MM-DD). The exact time is on the profile endpoint.',
			},
			avatarUrl: { type: 'string', nullable: true },
		},
	}),
};
