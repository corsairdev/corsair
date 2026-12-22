// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const redditOperations: Record<string, () => unknown> = {
	'reddit.getPost': () => ({
		vendorId: 'reddit.post.get',
		method: 'GET',
		path: '/v1/reddit/posts',
		fields: [['url', 'query', 'url']],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Reddit post.',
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
						fullId: { type: 'string', nullable: true },
						title: { type: 'string' },
						text: { type: 'string', nullable: true },
						url: { type: 'string' },
						permalink: { type: 'string', nullable: true },
						subreddit: { type: 'string', nullable: true },
						subredditNamePrefixed: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						subredditSubscribers: { type: 'integer', nullable: true },
						score: { type: 'integer', nullable: true },
						upvoteRatio: { type: 'number', nullable: true },
						commentCount: { type: 'integer', nullable: true },
						awardCount: { type: 'integer', nullable: true },
						createdAt: { type: 'string', nullable: true },
						isVideo: { type: 'boolean' },
						archived: { type: 'boolean' },
						locked: { type: 'boolean' },
						over18: { type: 'boolean' },
						spoiler: { type: 'boolean' },
					},
				},
			},
		},
	}),
	'reddit.getPostTranscript': () => ({
		vendorId: 'reddit.post.transcript.get',
		method: 'GET',
		path: '/v1/reddit/posts/transcript',
		fields: [
			['url', 'query', 'url'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Reddit post or hosted video.',
				},
				language: {
					type: 'string',
					minLength: 2,
					maxLength: 2,
					description:
						'Optional ISO 639-1 language code (two letters) to prefer when multiple caption tracks exist.',
				},
			},
			required: ['url'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'lookup_failed'],
				},
				post: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						url: { type: 'string' },
						videoId: { type: 'string', nullable: true },
					},
				},
				transcript: {
					type: 'object',
					nullable: true,
					description:
						'Transcript content when captions are available. Null when the post resolved but captions are not exposed.',
					properties: {
						plainText: { type: 'string' },
						language: {
							type: 'string',
							description:
								'ISO 639-1 language code for the caption track when reported by the lookup.',
						},
						segments: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									text: { type: 'string' },
									startMs: { type: 'integer' },
									endMs: { type: 'integer' },
								},
							},
						},
					},
				},
			},
		},
	}),
	'reddit.getSubreddit': () => ({
		vendorId: 'reddit.subreddit.get',
		method: 'GET',
		path: '/v1/reddit/subreddits',
		fields: [
			['subreddit', 'query', 'subreddit'],
			['url', 'query', 'url'],
		],
		input: {
			type: 'object',
			properties: {
				subreddit: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description:
						"Subreddit name, optional `r/` prefix, or Reddit subreddit URL. Must match Reddit's exact casing.",
				},
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Optional subreddit URL for the request.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: { type: 'string', enum: ['found', 'not_found'] },
				subreddit: {
					type: 'object',
					nullable: true,
					properties: {
						platform: { type: 'string', enum: ['reddit'] },
						name: { type: 'string' },
						subredditId: { type: 'string' },
						url: { type: 'string' },
						description: { type: 'string', nullable: true },
						rules: { type: 'string', nullable: true },
						iconUrl: { type: 'string', nullable: true },
						bannerUrl: { type: 'string', nullable: true },
						advertiserCategory: { type: 'string', nullable: true },
						submitText: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
					},
				},
				metrics: {
					type: 'object',
					nullable: true,
					properties: {
						subscribers: { type: 'integer', nullable: true },
						weeklyActiveUsers: { type: 'integer', nullable: true },
						weeklyContributions: { type: 'integer', nullable: true },
					},
				},
			},
		},
	}),
	'reddit.listPostComments': () => ({
		vendorId: 'reddit.post.comments.list',
		method: 'GET',
		path: '/v1/reddit/posts/comments',
		fields: [
			['url', 'query', 'url'],
			['cursor', 'query', 'cursor'],
			['trim', 'query', 'trim'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					minLength: 1,
					maxLength: 4096,
					description: 'Link to the Reddit post.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque cursor from a previous response to fetch another page of comments or replies.',
				},
				trim: {
					type: 'boolean',
					description:
						'When true, requests a lighter response shape when available.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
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
						title: { type: 'string' },
						text: { type: 'string', nullable: true },
						url: { type: 'string' },
						permalink: { type: 'string', nullable: true },
						subreddit: { type: 'string', nullable: true },
						subredditNamePrefixed: { type: 'string', nullable: true },
						author: { type: 'string', nullable: true },
						score: { type: 'integer', nullable: true },
						upvoteRatio: { type: 'number', nullable: true },
						commentCount: { type: 'integer', nullable: true },
						createdAt: { type: 'string', nullable: true },
						over18: { type: 'boolean' },
						locked: { type: 'boolean' },
						stickied: { type: 'boolean' },
					},
				},
				page: {
					type: 'object',
					properties: {
						nextCursor: { type: 'string', nullable: true },
						hasMore: { type: 'boolean' },
					},
				},
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							permalink: { type: 'string', nullable: true },
							parentId: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							text: { type: 'string' },
							renderedHtml: { type: 'string', nullable: true },
							score: { type: 'integer', nullable: true },
							upvotes: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							depth: { type: 'integer' },
							isSubmitter: { type: 'boolean' },
							stickied: { type: 'boolean' },
							locked: { type: 'boolean' },
							distinguished: { type: 'string', nullable: true },
							replies: {
								type: 'object',
								properties: {
									items: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												id: { type: 'string' },
												url: { type: 'string', nullable: true },
												permalink: { type: 'string', nullable: true },
												parentId: { type: 'string', nullable: true },
												author: { type: 'string', nullable: true },
												text: { type: 'string' },
												renderedHtml: { type: 'string', nullable: true },
												score: { type: 'integer', nullable: true },
												upvotes: { type: 'integer', nullable: true },
												createdAt: { type: 'string', nullable: true },
												depth: { type: 'integer' },
												isSubmitter: { type: 'boolean' },
												stickied: { type: 'boolean' },
												locked: { type: 'boolean' },
												distinguished: { type: 'string', nullable: true },
												replies: {
													type: 'object',
													properties: {
														items: { type: 'array', items: { nullable: true } },
														page: {
															type: 'object',
															properties: {
																nextCursor: { type: 'string', nullable: true },
																hasMore: { type: 'boolean' },
															},
														},
													},
												},
											},
										},
									},
									page: {
										type: 'object',
										properties: {
											nextCursor: { type: 'string', nullable: true },
											hasMore: { type: 'boolean' },
										},
									},
								},
							},
							labels: {
								$ref: 'reddit.Label',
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
	'reddit.listSubredditPosts': () => ({
		vendorId: 'reddit.subreddit.posts.list',
		method: 'GET',
		path: '/v1/reddit/subreddits/{subreddit}/posts',
		fields: [
			['subreddit', 'path', 'subreddit'],
			['sort', 'query', 'sort'],
			['timeframe', 'query', 'timeframe'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				subreddit: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description:
						"Subreddit name, optional `r/` prefix, or Reddit subreddit URL. Must match Reddit's exact casing. Lists posts for this subreddit.",
				},
				sort: {
					type: 'string',
					enum: ['best', 'hot', 'new', 'top', 'rising'],
					description: 'Optional sort order for the returned posts.',
				},
				timeframe: {
					type: 'string',
					enum: ['all', 'day', 'week', 'month', 'year'],
					description:
						'Optional timeframe, used only when `sort` is `top`. Other sorts ignore it.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description: 'Opaque pagination cursor from a previous response.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list: pass `true` to get them. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. The answer waits up to 2.5 seconds for labels; a row not labelled by then has `labels: null`. Default: `false`.',
				},
			},
			required: ['subreddit'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				posts: {
					type: 'array',
					description:
						'Posts returned for the requested subreddit. This array may be empty when the subreddit resolves but no posts are returned.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							fullId: { type: 'string', nullable: true },
							subreddit: { type: 'string', nullable: true },
							title: { type: 'string' },
							text: { type: 'string', nullable: true },
							author: {
								type: 'object',
								properties: {
									username: { type: 'string', nullable: true },
									id: { type: 'string', nullable: true },
								},
							},
							url: { type: 'string', nullable: true },
							permalinkUrl: { type: 'string', nullable: true },
							publishedAt: { type: 'string', nullable: true },
							metrics: {
								type: 'object',
								properties: {
									score: { type: 'integer', nullable: true },
									upvotes: { type: 'integer', nullable: true },
									upvoteRatio: { type: 'number', nullable: true },
									commentCount: { type: 'integer', nullable: true },
									crosspostCount: { type: 'integer', nullable: true },
									subredditSubscribers: { type: 'integer', nullable: true },
								},
							},
							flags: {
								type: 'object',
								properties: {
									isVideo: { type: 'boolean' },
									isPinned: { type: 'boolean' },
									isLocked: { type: 'boolean' },
									isSpoiler: { type: 'boolean' },
									isOver18: { type: 'boolean' },
									isOriginalContent: { type: 'boolean' },
								},
							},
							flair: {
								type: 'string',
								nullable: true,
								description:
									'Post flair text set by the subreddit (for example `Question` or `Discussion`) when available.',
							},
							postType: {
								type: 'string',
								nullable: true,
								description:
									"Reddit's content hint for the post (for example `text`, `image`, `gallery`, `link` or `hosted:video`) when available.",
							},
							domain: {
								type: 'string',
								nullable: true,
								description:
									'Domain the post links to (for example `i.redd.it`, or `self.<subreddit>` for text posts) when available.',
							},
							labels: {
								$ref: 'reddit.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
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
	'reddit.search': () => ({
		vendorId: 'reddit.search.list',
		method: 'GET',
		path: '/v1/reddit/search',
		fields: [
			['query', 'query', 'query'],
			['type', 'query', 'type'],
			['sortBy', 'query', 'sortBy'],
			['timeframe', 'query', 'timeframe'],
			['cursor', 'query', 'cursor'],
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
					description: 'Search query text for public Reddit posts or comments.',
				},
				type: {
					type: 'string',
					enum: ['posts', 'comments'],
					description:
						'What to search: `posts` (the default) or `comments`. Comment search answers in `comments`, sorts by `relevance`, `new` or `top`, and ignores `timeframe`.',
				},
				sortBy: {
					type: 'string',
					enum: ['relevance', 'new', 'top', 'comment-count'],
					description:
						'Optional sort order for search results. `comment-count` puts the most-commented posts first.',
				},
				timeframe: {
					type: 'string',
					enum: ['all', 'day', 'week', 'month', 'year'],
					description:
						'Optional time range filter for post search. Comment search ignores it.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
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
							name: { type: 'string', nullable: true },
							title: { type: 'string', nullable: true },
							author: { type: 'string', nullable: true },
							subreddit: { type: 'string', nullable: true },
							subredditPrefixedName: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							permalink: { type: 'string', nullable: true },
							bodyText: { type: 'string', nullable: true },
							score: { type: 'integer', nullable: true },
							upvotes: { type: 'integer', nullable: true },
							upvoteRatio: { type: 'number', nullable: true },
							commentCount: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							isVideo: { type: 'boolean' },
							subredditSubscriberCount: { type: 'integer', nullable: true },
							labels: {
								$ref: 'reddit.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				comments: {
					type: 'array',
					description:
						'Comments returned for this page. Present only for `type=comments`.',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							url: { type: 'string', nullable: true },
							permalink: { type: 'string', nullable: true },
							parentId: {
								type: 'string',
								nullable: true,
								description:
									'Identifier of the comment this replies to, or of the post for a top-level comment.',
							},
							author: { type: 'string', nullable: true },
							text: { type: 'string' },
							score: { type: 'integer', nullable: true },
							createdAt: { type: 'string', nullable: true },
							subreddit: { type: 'string', nullable: true },
							post: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									title: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
									score: { type: 'integer', nullable: true },
									commentCount: { type: 'integer', nullable: true },
									createdAt: { type: 'string', nullable: true },
								},
							},
							labels: {
								$ref: 'reddit.Label',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
							},
						},
					},
				},
				totalResults: { type: 'integer' },
				page: { $ref: 'reddit.Page' },
			},
		},
	}),
	'reddit.searchSubreddit': () => ({
		vendorId: 'reddit.subreddit.search.list',
		method: 'GET',
		path: '/v1/reddit/subreddits/search',
		fields: [
			['subreddit', 'query', 'subreddit'],
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['timeframe', 'query', 'timeframe'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				subreddit: {
					type: 'string',
					minLength: 1,
					maxLength: 256,
					description:
						"Subreddit name, optional `r/` prefix, or Reddit subreddit URL. Must match Reddit's exact casing. Searches posts within this subreddit.",
				},
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description: 'Search text to match against public subreddit posts.',
				},
				sort: {
					type: 'string',
					enum: ['relevance', 'hot', 'top', 'new', 'comments'],
					description: 'Sort order for search results. Default: `relevance`.',
				},
				timeframe: {
					type: 'string',
					enum: ['all', 'year', 'month', 'week', 'day', 'hour'],
					description: 'Time range filter for search results. Default: `all`.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					description:
						'Opaque pagination cursor returned by a previous response.',
				},
			},
			required: ['subreddit'],
		},
		output: {
			type: 'object',
			properties: {
				subreddit: { type: 'string' },
				query: { type: 'string', nullable: true },
				sort: {
					type: 'string',
					enum: ['relevance', 'hot', 'top', 'new', 'comments'],
				},
				timeframe: {
					type: 'string',
					enum: ['all', 'year', 'month', 'week', 'day', 'hour'],
				},
				posts: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							postId: { type: 'string' },
							title: { type: 'string' },
							url: { type: 'string' },
							permalink: { type: 'string' },
							nsfw: { type: 'boolean' },
							spoiler: { type: 'boolean' },
							crosspost: { type: 'boolean' },
							author: {
								type: 'object',
								nullable: true,
								properties: {
									username: { type: 'string', nullable: true },
									id: { type: 'string', nullable: true },
								},
							},
							text: {
								type: 'string',
								nullable: true,
								description:
									"Null: this route doesn't return post bodies. For bodies, use `reddit.search` with subreddit:<name> in the query, or `reddit.getPost`.",
							},
							subreddit: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string', nullable: true },
									name: { type: 'string', nullable: true },
									nsfw: { type: 'boolean', nullable: true },
									quarantined: { type: 'boolean', nullable: true },
									iconUrl: { type: 'string', nullable: true },
									bannerUrl: { type: 'string', nullable: true },
									description: { type: 'string', nullable: true },
									weeklyVisitors: { type: 'integer', nullable: true },
									weeklyContributions: { type: 'integer', nullable: true },
								},
							},
							metrics: {
								type: 'object',
								properties: {
									votes: { type: 'integer', nullable: true },
									comments: { type: 'integer', nullable: true },
									upvoteRatio: { type: 'number', nullable: true },
								},
							},
							createdAt: { type: 'string', nullable: true },
							thumbnailUrl: {
								type: 'string',
								nullable: true,
								description:
									'Thumbnail image URL when the source provides one. Subreddit search no longer returns thumbnails, so this is usually `null`.',
							},
							thumbnailBlurred: { type: 'boolean', nullable: true },
							position: { type: 'integer', nullable: true },
							relativePosition: { type: 'integer', nullable: true },
						},
					},
				},
				totalResults: { type: 'integer' },
				page: { $ref: 'reddit.Page' },
			},
		},
	}),
};
export const redditDefinitions: Record<string, () => unknown> = {
	'reddit.Label': () => ({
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
	'reddit.Page': () => ({
		type: 'object',
		properties: {
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Cursor to pass in the next request when another page exists.',
			},
			hasMore: { type: 'boolean' },
		},
	}),
};
